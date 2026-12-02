// Saves a snapshot of the public GitHub activity to public/github-activity.json, so the activity board
// shows real numbers instantly without each visitor spending GitHub's request allowance.
// Runs before every build (npm "prebuild"). If GitHub can't be reached, the previous snapshot is kept and
// the build carries on. Set GITHUB_TOKEN to raise GitHub's limit (no special permissions are needed).
import { writeFile } from 'node:fs/promises'
import { fetchActivity } from '../src/lib/githubActivity.js'

const out = new URL('../public/github-activity.json', import.meta.url)
try {
  const activity = await fetchActivity({ token: process.env.GITHUB_TOKEN })
  await writeFile(out, JSON.stringify(activity))
  console.log(`GitHub activity: saved ${activity.commits.length} commits`)
} catch (error) {
  console.warn(`GitHub activity: kept the previous snapshot (${error.message})`)
}
