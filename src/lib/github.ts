export const GITHUB_USER = "DiegoMiuraDev";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`;

export type GithubRepo = {
  name: string;
  description: string;
  language: string | null;
  url: string;
};

export type GithubCell = {
  id: string;
  level: number;
};

export type GithubActivity = {
  total: number;
  cells: GithubCell[];
  repos: GithubRepo[];
};

type GithubRepoJson = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  fork: boolean;
};

type ContributionJson = {
  total?: Record<string, number>;
  contributions?: { date: string; count: number; level: number }[];
};

const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=12`;
const GRAPH_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`;

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} → ${response.status}`);
  }
  return response.json() as Promise<T>;
}

function cellsFromContributions(raw: ContributionJson): {
  total: number;
  cells: GithubCell[];
} {
  const days = [...(raw.contributions ?? [])].sort((a, b) =>
    a.date.localeCompare(b.date),
  );
  const total =
    raw.total?.lastYear ?? days.reduce((sum, day) => sum + day.count, 0);

  return {
    total,
    cells: days.map((day) => ({
      id: day.date,
      level: Math.min(4, Math.max(0, day.level)),
    })),
  };
}

function pickRepos(list: GithubRepoJson[]): GithubRepo[] {
  return list
    .filter((repo) => !repo.fork && repo.name !== GITHUB_USER)
    .slice(0, 6)
    .map((repo) => ({
      name: repo.name,
      description: repo.description?.trim() ?? "",
      language: repo.language,
      url: repo.html_url,
    }));
}

export async function loadGithubActivity(): Promise<GithubActivity> {
  const [reposResult, graphResult] = await Promise.allSettled([
    getJson<GithubRepoJson[]>(REPOS_URL),
    getJson<ContributionJson>(GRAPH_URL),
  ]);

  const repos =
    reposResult.status === "fulfilled" ? pickRepos(reposResult.value) : [];
  const graph =
    graphResult.status === "fulfilled"
      ? cellsFromContributions(graphResult.value)
      : { total: 0, cells: [] };

  if (!repos.length && !graph.cells.length) {
    throw new Error("GitHub activity unavailable");
  }

  return { repos, total: graph.total, cells: graph.cells };
}
