import { spawn } from 'node:child_process'
// Load .env for the API child if present (Node --env-file-if-exists handles absence)
const api = spawn('node', ['--env-file-if-exists=.env', 'server/index.mjs'], { stdio: 'inherit' })
const web = spawn('npx', ['vite', '--host', 'localhost'], { stdio: 'inherit', shell: false })
const stop = () => { api.kill(); web.kill(); process.exit(0) }
process.on('SIGINT', stop); process.on('SIGTERM', stop)
api.on('exit', stop); web.on('exit', stop)
console.log('UI: http://localhost:5173  ·  API: http://localhost:8787')
