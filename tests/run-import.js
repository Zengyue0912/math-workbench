// Isolated round-trip. Never send test imports to a user's running server.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'math-import-'));
function cleanup() { fs.rmSync(dir, { recursive: true, force: true }); }
process.once('exit', cleanup);
for (const name of ['server.js','lib','data/sops','data/problems','tests','js','data/classic-problems.js']) {
  fs.cpSync(path.join(root, name), path.join(dir, name), {recursive:true});
}
process.env.ENABLE_ADMIN = '1';
const server = require(path.join(dir, 'server.js'));
server.listen(0,'127.0.0.1', () => {
  const child = spawn(process.execPath, ['tests/import.test.js'], {
    cwd: dir, stdio: 'inherit', env: {...process.env, BASE:'http://127.0.0.1:' + server.address().port}
  });
  child.on('exit', code => {process.exitCode = code ?? 1; server.close();});
  child.on('error', err => {console.error(err);process.exitCode = 1;server.close();});
});
