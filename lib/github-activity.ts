import { githubUsername } from "./github-contributions";

type Repository = { full_name: string; fork: boolean; owner: { login: string } };
type LanguageBytes = Record<string, number>;
/** A commit for the home panel. Private ones carry no repository name or link (see getRecentCommits). */
export type RecentCommit = {
  sha: string;
  message: string;
  date: string;
  isPrivate: boolean;
  /** Public commits only. */
  repository: string | null;
  /** Public commits only (a private commit's page would 404 for visitors). */
  url: string | null;
};
export type LanguageShare = { name: string; percent: number };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Optional server-only token (never NEXT_PUBLIC_, so it never reaches the browser). With it the
 * commit list also covers private repositories; without it, public commits only.
 * See .env.local.example for the permissions it needs.
 */
const githubToken = () => process.env.GITHUB_TOKEN?.trim() || null;

/** Whether the commit list covers private repositories (a token is set), for the panel's intro. */
export const includesPrivateRepos = () => githubToken() !== null;

async function githubFetch(path: string, revalidate: number, token: string | null = null): Promise<unknown> {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "Aaeyron-Portfolio",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    next: { revalidate },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub request failed: ${response.status}`);
  return response.json();
}

/** How many items the home GitHub panel shows. */
export const RECENT_COMMITS = 4;
export const TOP_LANGUAGES = 4;

const isSha = (value: unknown): value is string => typeof value === "string" && /^[a-f0-9]{40}$/i.test(value);
const isRepoName = (value: unknown): value is string => typeof value === "string" && /^[\w.-]+\/[\w.-]+$/.test(value);
const firstLine = (message: string) => message.split(/\r?\n/)[0].trim() || "Untitled commit";
const newestFirst = (a: RecentCommit, b: RecentCommit) => Date.parse(b.date) - Date.parse(a.date);

/** How many recently pushed repositories to look through for the latest commits (token mode). */
const RECENT_REPOS = 8;

/**
 * Latest commits across public and private repositories, using the token: the most recently
 * pushed repositories I can access, then my commits in each, merged newest first. Private
 * commits keep their message and date but drop the repository name and link.
 */
async function getCommitsWithToken(token: string): Promise<RecentCommit[] | null> {
  const repos = await githubFetch(
    `/user/repos?visibility=all&affiliation=owner,collaborator,organization_member&sort=pushed&per_page=${RECENT_REPOS}`,
    3600,
    token,
  );
  if (!Array.isArray(repos)) return null;
  const valid = repos.filter((repo): repo is { full_name: string; private: boolean } =>
    isRecord(repo) && isRepoName(repo.full_name) && typeof repo.private === "boolean");
  const author = encodeURIComponent(githubUsername);
  const lists = await Promise.all(valid.map(async (repo) => {
    // An empty repository answers 409; skip it rather than failing the whole list.
    const items = await githubFetch(`/repos/${repo.full_name}/commits?author=${author}&per_page=${RECENT_COMMITS}`, 3600, token).catch(() => []);
    if (!Array.isArray(items)) return [];
    const commits: RecentCommit[] = [];
    for (const item of items) {
      if (!isRecord(item) || !isSha(item.sha) || !isRecord(item.commit) || typeof item.commit.message !== "string" ||
        !isRecord(item.commit.committer) || typeof item.commit.committer.date !== "string" ||
        !Number.isFinite(Date.parse(item.commit.committer.date))) continue;
      commits.push({
        sha: item.sha,
        message: firstLine(item.commit.message),
        date: new Date(item.commit.committer.date).toISOString(),
        isPrivate: repo.private,
        repository: repo.private ? null : repo.full_name,
        url: repo.private ? null : `https://github.com/${repo.full_name}/commit/${item.sha}`,
      });
    }
    return commits;
  }));
  const seen = new Set<string>();
  return lists.flat().sort(newestFirst).filter((c) => !seen.has(c.sha) && !!seen.add(c.sha)).slice(0, RECENT_COMMITS);
}

/**
 * Recent commits for the home panel. With GITHUB_TOKEN: public and private repositories
 * (private ones labelled, without name or link). Without it: authored public commits from
 * search (push events do not reliably include commit details).
 */
export async function getRecentCommits(): Promise<RecentCommit[] | null> {
  try {
    const token = githubToken();
    if (token) return await getCommitsWithToken(token);
    const query = encodeURIComponent(`author:${githubUsername}`);
    const data = await githubFetch(`/search/commits?q=${query}&sort=committer-date&order=desc&per_page=${RECENT_COMMITS}`, 3600);
    if (!isRecord(data) || data.incomplete_results !== false || !Array.isArray(data.items)) return null;
    const commits: RecentCommit[] = [];
    for (const item of data.items) {
      if (!isRecord(item) || !isSha(item.sha) ||
        !isRecord(item.repository) || !isRepoName(item.repository.full_name) || !isRecord(item.commit) ||
        typeof item.commit.message !== "string" || !isRecord(item.commit.committer) ||
        typeof item.commit.committer.date !== "string" || !Number.isFinite(Date.parse(item.commit.committer.date))) return null;
      commits.push({
        sha: item.sha,
        message: firstLine(item.commit.message),
        date: new Date(item.commit.committer.date).toISOString(),
        isPrivate: false,
        repository: item.repository.full_name,
        url: `https://github.com/${item.repository.full_name}/commit/${item.sha}`,
      });
    }
    return commits.sort(newestFirst);
  } catch {
    return null;
  }
}

/** Percentages use all code bytes: the top TOP_LANGUAGES, plus the rest grouped as "Other" (the
 * panel lists only the named languages). Rounded so all buckets total 100.0%. */
export function summarizeLanguages(repositories: LanguageBytes[]): LanguageShare[] {
  const totals = new Map<string, number>();
  for (const languages of repositories) {
    for (const [name, bytes] of Object.entries(languages)) totals.set(name, (totals.get(name) ?? 0) + bytes);
  }
  const sorted = [...totals.entries()].filter(([, bytes]) => bytes > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const total = sorted.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (!total) return [];
  const buckets = sorted.slice(0, TOP_LANGUAGES);
  if (sorted.length > TOP_LANGUAGES) buckets.push(["Other", sorted.slice(TOP_LANGUAGES).reduce((sum, [, bytes]) => sum + bytes, 0)]);
  const shares = buckets.map(([name, bytes]) => ({ name, units: Math.floor(bytes / total * 1000), exact: bytes / total * 1000 }));
  const missing = 1000 - shares.reduce((sum, share) => sum + share.units, 0);
  const remainderOrder = [...shares].sort((a, b) => (b.exact - b.units) - (a.exact - a.units));
  for (let i = 0; i < missing; i++) remainderOrder[i].units++;
  return shares.map(({ name, units }) => ({ name, percent: units / 10 }));
}

/** Fetch every public owned repository, including pagination. Never display partial percentages. */
export async function getTopLanguages(): Promise<{ languages: LanguageShare[]; repositoryCount: number } | null> {
  try {
    const repositories: Repository[] = [];
    for (let page = 1; ; page++) {
      const data = await githubFetch(`/users/${encodeURIComponent(githubUsername)}/repos?type=owner&per_page=100&sort=full_name&page=${page}`, 21600);
      if (!Array.isArray(data)) return null;
      for (const repo of data) {
        if (!isRecord(repo) || typeof repo.full_name !== "string" || !/^[\w.-]+\/[\w.-]+$/.test(repo.full_name) ||
          typeof repo.fork !== "boolean" || !isRecord(repo.owner) || typeof repo.owner.login !== "string") return null;
        if (!repo.fork && repo.owner.login.toLowerCase() === githubUsername.toLowerCase()) repositories.push(repo as Repository);
      }
      if (data.length < 100) break;
    }
    const languageData: LanguageBytes[] = [];
    // Limit concurrency to keep the API requests modest, even as the account grows.
    for (let i = 0; i < repositories.length; i += 6) {
      const batch = await Promise.all(repositories.slice(i, i + 6).map(repo => githubFetch(`/repos/${repo.full_name}/languages`, 21600)));
      for (const languages of batch) {
        if (!isRecord(languages) || !Object.values(languages).every(bytes => typeof bytes === "number" && Number.isSafeInteger(bytes) && bytes >= 0)) return null;
        languageData.push(languages as LanguageBytes);
      }
    }
    return { languages: summarizeLanguages(languageData), repositoryCount: repositories.length };
  } catch {
    return null;
  }
}
