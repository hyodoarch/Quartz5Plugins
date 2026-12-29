import { readdirSync } from "node:fs"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const root = new URL("../plugins/", import.meta.url)
const available = readdirSync(root, { withFileTypes: true })
  .filter((item) => item.isDirectory()).map((item) => item.name).sort()
const requested = process.argv.slice(2)
for (const name of requested.length ? requested : available) {
  if (!available.includes(name)) throw new Error("Unknown plugin " + name)
  const cwd = fileURLToPath(new URL(name + "/", root))
  console.log("Checking", name)
  for (const args of [["ci", "--legacy-peer-deps", "--no-audit", "--no-fund"], ["run", "build"], ["test"]]) {
    const result = spawnSync("npm", args, { cwd, stdio: "inherit", shell: process.platform === "win32" })
    if (result.error) throw result.error
    if (result.status !== 0) process.exit(result.status ?? 1)
  }
}
