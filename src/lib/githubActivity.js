// Public GitHub activity for the portfolio's activity board. Shared by the page (live refresh) and
// scripts/fetch-github-activity.mjs (the snapshot saved with each build), so both produce the same shape.
//
// GitHub's own contribution calendar leaves out much of this account's work, so this counts public
// commits instead: every non-fork repo pushed in the last year, commits by this author since then.
// Without a token GitHub allows 60 requests an hour per visitor; one run uses about 15.
export const GITHUB_USERNAME = 'KertCainAbajo'
const API = 'https://api.github.com'

export async function fetchActivity({ token } = {}) {
  const headers = { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  const get = async (path) => {
    const response = await fetch(`${API}${path}`, { headers })
    if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`)
    return { body: await response.json(), next: /rel="next"/.test(response.headers.get('Link') || '') }
  }
  const since = new Date(Date.now() - 365 * 86400000)
  const { body: repos } = await get(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`)
  const active = repos.filter((repo) => !repo.fork && new Date(repo.pushed_at) >= since)
  const perRepo = await Promise.all(active.map(async (repo) => {
    const commits = []
    for (let page = 1; page <= 3; page += 1) {
      const { body, next } = await get(`/repos/${GITHUB_USERNAME}/${repo.name}/commits?author=${GITHUB_USERNAME}&since=${since.toISOString()}&per_page=100&page=${page}`)
      commits.push(...body.map((c) => ({ repo: repo.name, date: c.commit.author.date, message: c.commit.message.split('\n')[0] })))
      if (!next) break
    }
    return commits
  }))
  return {
    avatar: repos[0]?.owner?.avatar_url || '',
    publicRepos: repos.filter((repo) => !repo.fork).length,
    languages: repos.filter((repo) => !repo.fork && repo.language).map((repo) => repo.language),
    commits: perRepo.flat(),
    fetchedAt: Date.now(),
  }
}
