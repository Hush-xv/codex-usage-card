# Runtime source snapshot

This directory contains the readable runtime files from the upstream
[v0.9.5 Beta release](https://github.com/Lorie7813/codex-usage-card/releases/tag/v0.9.5-beta.1).
The source ZIP is `CodexUsageCard-macOS-0.9.5.zip`, SHA256
`7f2a8256738e4d03359a028f18f265518593beed452c4b6279013976ec11ba8c`.
The archive hash matched GitHub's Release asset digest, and all 21 archive files
matched the archive's internal `SHA256SUMS.txt` before these files were copied.

The original JavaScript, shell entrypoints and compatibility registry are tracked
here so changes can be reviewed. `agent.cjs` differs from the published package:
it falls back to the available credit list when `availableCount` is null, empty
or invalid. Run `node runtime/check.cjs` from the repository root to check that
behavior. This fork has no published Release, and the upstream ZIP does not contain
this fix.

The package's native `macos/startup/bridge` binary is not tracked here because
its source is not public. This checkout is not a complete installer: `manage.cjs`
requires that helper. A new release needs the helper source or an independently
reviewed build of that binary, macOS installation tests, and a new package checksum.
Do not reuse the upstream ZIP checksum for modified files.

The upstream ZIP preserves pre-release documents that still call v0.9.5
unpublished. GitHub published that Release on 2026-11-04. The repository-root
`SHA256SUMS.txt` lists v0.9.4, so verify v0.9.5 against the checksum attached
to its own Release.

## CDP risk decision

This fork's maintainer accepts the current local Chrome DevTools Protocol (CDP)
design. The installer launches Codex with debugging bound to
`127.0.0.1:39222`. That endpoint has no authentication, and other local software
can connect and evaluate JavaScript in Codex windows. Loopback binding and the
agent's URL checks do not prevent local access. Users must make their own decision
before installing or forwarding the port. No change in this snapshot removes that
risk.
