# 🤝 Contributing to PasarGuardSDK

Thank you for considering contributing to **PasarGuardSDK**! 🎉 We welcome all contributions, whether it's fixing bugs, adding new features, improving documentation, or suggesting ideas.

## 🛠 How to Contribute

### 📌 Reporting Issues

If you find a bug or have a feature request, please open an [issue](https://github.com/mehdikhody/pasarguard-sdk/issues) and provide:

- A clear description of the problem.
- Steps to reproduce (if applicable).
- Expected vs. actual behavior.

### 🔀 Submitting a Pull Request (PR)

To submit changes, follow these steps:

1. **Fork** the repository.
2. **Create a new branch** (`feat/your-feature` or `fix/your-bug`).
3. **Make your changes** and ensure they follow the project's coding style.
4. **Build the project** to ensure there are no errors.
5. **Commit with a meaningful message** (see below).
6. **Push to your fork** and open a PR against the `main` branch.

### 📝 Commit Message Guidelines

We follow a structured format for commit messages:

```
type: short description

Optional longer description
```

**Examples:**

- `feat: add WebSocket support for logs`
- `fix: resolve token refresh issue`
- `docs: update README with installation guide`

### 🔍 Code Guidelines

- Use **TypeScript** and ensure type safety.
- Follow **ESLint and Prettier** rules.
- Keep code **modular and readable**.

## 🛠 Setting Up Development Environment

1. Clone the repository:
   ```sh
   git clone https://github.com/mehdikhody/pasarguard-sdk.git
   cd pasarguard-sdk
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Build the project to verify everything is working:
   ```sh
   npm run build
   ```
4. Run the end-to-end tests (needs Docker):
   ```sh
   npm run test:e2e
   ```
   This builds the SDK, starts a throwaway PasarGuard panel from `tests/e2e/docker-compose.yml` on `http://127.0.0.1:8011`, creates its owner admin on first run, and runs `tests/e2e/*.test.js` against `dist/`. The panel has no nodes, so live log streaming is not covered. Override the panel with `E2E_PANEL_URL`, `E2E_PANEL_USERNAME` and `E2E_PANEL_PASSWORD`. Stop it with `docker compose -f tests/e2e/docker-compose.yml down -v`.

## ✅ Code Review & Merging

Before merging, ensure that:

- The code follows the project's style guide.
- The PR has been reviewed by at least one maintainer.

## 💬 Community & Discussion

If you have any questions or ideas, feel free to:

- Start a discussion in [GitHub Discussions](https://github.com/mehdikhody/pasarguard-sdk/discussions).

🚀 **Thank you for contributing!** 🚀
