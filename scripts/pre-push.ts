const input = await Bun.stdin.text()
const pushesMain = input.split('\n').some((line) => line.split(' ')[2] === 'refs/heads/main')
if (!pushesMain) process.exit(0)

const vet = Bun.spawnSync(['bun', 'run', 'vet'], {
  stdout: 'inherit',
  stderr: 'inherit',
})
process.exit(vet.exitCode ?? 1)
