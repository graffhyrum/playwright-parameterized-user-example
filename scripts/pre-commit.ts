const fmt = Bun.spawnSync(['bun', 'fmt', '--no-script', '--check', '--staged'], {
  stdout: 'inherit',
  stderr: 'inherit',
})
if ((fmt.exitCode ?? 1) !== 0) process.exit(fmt.exitCode ?? 1)

const lint = Bun.spawnSync(['bun', 'lint', '--no-script', '--staged'], {
  stdout: 'inherit',
  stderr: 'inherit',
})
process.exit(lint.exitCode ?? 1)
