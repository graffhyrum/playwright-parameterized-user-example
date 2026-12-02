const packages = ['demo-app', 'e2e', 'dashboard', 'utils'] as const

type Step = {
  readonly label: string
  readonly command: readonly string[]
  readonly cwd?: string
}

const steps: readonly Step[] = [
  { label: 'fmt', command: ['bun', 'fmt', '--no-script', '--check'] },
  { label: 'audit', command: ['bun', 'audit'] },
  ...packages.map((dir): Step => ({
    label: `typecheck ${dir}`,
    command: ['bun', 'check'],
    cwd: dir,
  })),
  {
    label: 'typecheck scripts',
    command: ['bun', 'check', 'scripts/vet.ts', 'scripts/pre-commit.ts', 'scripts/pre-push.ts'],
  },
  { label: 'lint', command: ['bun', 'lint', '--no-script'] },
  { label: 'e2e', command: ['bun', 'run', 'runDemo'] },
]

for (const step of steps) runStep(step)
process.exit(0)

function runStep(step: Step): void {
  const result = Bun.spawnSync([...step.command], {
    cwd: step.cwd,
    stdout: 'pipe',
    stderr: 'pipe',
  })
  if ((result.exitCode ?? 1) === 0) return
  process.stderr.write(`vet: step "${step.label}" failed (exit ${result.exitCode})\n`)
  const out = result.stdout.toString()
  const err = result.stderr.toString()
  if (out.length > 0) process.stdout.write(out)
  if (err.length > 0) process.stderr.write(err)
  process.exit(result.exitCode ?? 1)
}
