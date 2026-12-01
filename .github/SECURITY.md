# Security policy

## Supported versions

Security fixes are made on the latest release and on the `develop` branch. Older releases are not patched.

| Version | Supported |
|---|---|
| 7.x (latest release) | ✅ |
| `develop` | ✅ |
| < 7.0 (openScope releases before the fork) | ❌ |

## Reporting a vulnerability

**Please do not open a public issue, discussion or pull request for a security problem.**

Report it privately through GitHub:

1. Go to the repository's **Security** tab → **Report a vulnerability**
   (<https://github.com/jossseluuu/openScope/security/advisories/new>).
2. Describe the problem, the affected version or commit, how to reproduce it and its possible impact.

What to expect:

- An acknowledgement within **7 days**.
- An assessment and, if confirmed, a plan for the fix within **30 days**. Complex cases may take longer; you will
  be kept informed.
- Credit in the release notes once the fix is published, unless you prefer to stay anonymous.

## Scope

In scope:

- The simulator served from this repository (`src/`, the build in `public/`) and its local server.
- The headless simulator, the bot tools and the scripts in `tools/` and `bots/`.
- The GitHub Actions workflows of this repository.

Out of scope:

- The original openScope project (<https://github.com/openscope/openscope>): report to its maintainers.
- Vulnerabilities in third-party dependencies that are already public: Dependabot tracks them. If one is
  exploitable through this project, please report it as above.
- Problems that need a compromised machine or browser.

## Privacy

The simulator does not collect personal data. Optional analytics (Google Analytics 4) is loaded only after the
visitor accepts cookies; see [Privacy and cookies](https://jossseluuu.github.io/openScope/docs/guia-jugador/privacidad/).
