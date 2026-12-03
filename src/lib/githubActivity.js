// Public GitHub activity for the portfolio's activity board. Shared by the page (live refresh) and
// scripts/fetch-github-activity.mjs (the snapshot saved with each build), so both produce the same shape.
//
// GitHub's own contribution calendar leaves out much of this account's work, so this counts public
// commits instead: every non-fork repo pushed in the last year, commits by this author since then.
// Without a token GitHub allows 60 requests an hour per visitor; a full run uses about 15 and a check
// for new commits uses 1 (plus 1 per repo that was pushed to).
export const GITHUB_USERNAME = 'KertCainAbajo'
const API = 'https://api.github.com'

function client(token) {
  const headers = { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  return async (path) => {
    const response = await fetch(`${API}${path}`, { headers, cache: 'no-store' })
    if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`)
    return { body: await response.json(), next: /rel="next"/.test(response.headers.get('Link') || '') }
  }
}

async function repoCommits(get, repo, since) {
  const commits = []
  for (let page = 1; page <= 3; page += 1) {
    const { body, next } = await get(`/repos/${GITHUB_USERNAME}/${repo}/commits?author=${GITHUB_USERNAME}&since=${since.toISOString()}&per_page=100&page=${page}`)
    commits.push(...body.map((c) => ({ repo, date: c.commit.author.date, message: c.commit.message.split('\n')[0] })))
    if (!next) break
  }
  return commits
}

// Fetches everything, or, given the previous result, only the repos pushed to since then: a check with
// nothing new costs one request, so the page can look for new commits every few minutes.
export async function fetchActivity({ token, previous } = {}) {
  const get = client(token)
  const startedAt = Date.now()
  const since = new Date(startedAt - 365 * 86400000)
  const { body: repos } = await get(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`)
  const active = repos.filter((repo) => !repo.fork && new Date(repo.pushed_at) >= since)
  // A minute of overlap so a push landing during the previous check isn't missed
  const changed = previous ? active.filter((repo) => new Date(repo.pushed_at).getTime() > previous.fetchedAt - 60000) : active
  const fresh = await Promise.all(changed.map((repo) => repoCommits(get, repo.name, since)))
  const changedNames = new Set(changed.map((repo) => repo.name))
  const activeNames = new Set(active.map((repo) => repo.name))
  const kept = previous ? previous.commits.filter((c) => activeNames.has(c.repo) && !changedNames.has(c.repo) && new Date(c.date) >= since) : []
  return {
    avatar: repos[0]?.owner?.avatar_url || previous?.avatar || '',
    publicRepos: repos.filter((repo) => !repo.fork).length,
    languages: repos.filter((repo) => !repo.fork && repo.language).map((repo) => repo.language),
    commits: [...kept, ...fresh.flat()],
    fetchedAt: startedAt,
  }
}
