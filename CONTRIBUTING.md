# Contributing to StrataFlow Web

Thank you for your interest in contributing to **StrataFlow Web**! This project is an open-source decentralized application built on the Stellar network.

---

## 🛠️ Development Setup

### 1. Prerequisites
- **Node.js**: v22.12+ (required by `@stellar/stellar-sdk` 17)
- **npm**: v10.x+
- **Git**: Modern git client configured with your developer identity
- **Freighter Wallet Extension**: Installed with Stellar Testnet enabled

### 2. Local Setup
```bash
# Clone repository
git clone https://github.com/StrataFlow-Org/strataflow-web.git
cd strataflow-web

# Install dependencies (respecting lockfile)
npm install --ignore-scripts

# Configure local environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

The application will be live at `http://localhost:3000`.

---

## 🧪 Testing & Code Quality Standards

Every submission must pass automated verification prior to pull request acceptance:

```bash
# Execute full unit and integration test suite (143 tests)
npm test

# Verify TypeScript compilation and type safety
npm run lint

# Compile production bundle
npm run build
```

---

## 🌿 Git Branch & Commit Workflow

1. Fork or branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Follow Conventional Commits:
   - `feat(scope): add new feature`
   - `fix(scope): resolve bug or security vulnerability`
   - `test(scope): add test assertions`
   - `docs(scope): update documentation`
3. Ensure no secrets, keys, or unnecessary binaries are staged.
4. Submit your pull request with a descriptive summary of your changes.

---

## 🌊 Contributing through the Stellar Wave

StrataFlow takes part in the [Drips Stellar Wave](https://www.drips.network/wave). Issues eligible for Wave points carry the [`Stellar Wave`](https://github.com/StrataFlow-Org/strataflow-web/issues?q=is%3Aissue+is%3Aopen+label%3A%22Stellar+Wave%22) label, plus a `complexity:` label (trivial / medium / high) that matches the points in the Wave app.

1. Pick an unassigned `Stellar Wave` issue and comment to request assignment. Please hold one Wave issue at a time.
2. Read the issue's acceptance criteria; ask questions on the issue before you start coding, not in the PR.
3. Open a PR that references the issue (`Closes #N`), and include test output. For UI work, include a screenshot or short recording.
4. AI-assisted code is fine, but you must have run it and be able to explain it. Untested or unreviewed generated PRs will be closed.

The cross-repo plan lives in [ROADMAP.md](https://github.com/StrataFlow-Org/strataflow-web/blob/main/ROADMAP.md).

---

## 📜 Code of Conduct

All contributors are expected to uphold the standards described in our [Code of Conduct](CODE_OF_CONDUCT.md).
