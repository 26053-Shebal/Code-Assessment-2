# WebTips-Starter-Repo-Latest

This repository is a **starter template** for WebTips projects. It contains essential configurations, branch naming enforcement, and linting/formatting tools to maintain clean and consistent code across the team.

## 🔗 Quick Links

- [📥 How to Use This Template Repository](#-how-to-use-this-template-repository)
- [🌿 Guidelines for Branch Names & Commit Messages](#-guidelines-for-branch-names--commit-messages)
  - [Branch Name Validation](#branch-name-validation)
  - [Commit Message Rules](#commit-message-rules)

- [🛠 Manual Testing & Formatting Commands](#-manual-testing--formatting-commands)
- [✅ Best Practices](#-best-practices)

## 📥 How to Use This Template Repository

1. Visit the [WebTips-Starter-Repo-Latest](https://github.com/solitontech/WebTips-Starter-Repo-Latest) on GitHub.
2. Click **"Use this template"** and create a new repository.
3. Enter a name (e.g., _Weather Website_, _To-Do Website_), set visibility to **Private**, and create it.
4. Copy the repository URL from GitHub.
5. On your local machine, it’s recommended to **clone the repository to your Desktop** by opening **Command Prompt** or **Git Bash** from the Desktop (right-click → Open in Terminal).
6. Clone the repository:

   ```bash
   git clone <repo-url>
   ```

7. Navigate into the project folder:

   ```bash
   cd <project-name>
   ```

8. Install npm packages:

   ```bash
   npm install
   ```

9. Run an audit check for vulnerabilities:

   ```bash
   npm audit
   ```

10. If any **High** or **Medium** vulnerabilities appear, inform your mentor before proceeding.
11. Always run `npm install` and `npm audit` after cloning a repository that uses this template.
12. Create a VS Code workspace settings file to force ESLint to use the legacy config format.

**Path:**

.vscode/settings.json

**Content:**

```json
{
  "eslint.useFlatConfig": false
}
```

13. Create a new branch and start your work.

## 🌿 Guidelines for Branch Names & Commit Messages

### Branch Name Validation

A Git hook enforces branch naming rules to ensure consistency.

**Allowed branch names:**

- `main`
- `develop`
- `webtips_(f|h|r)_your-feature`

Where:

- `f` → feature
- `h` → hotfix
- `r` → release
- `your-feature` → short description using letters, numbers, dots, underscores, or hyphens

**Examples:**

- `webtips_f_login-page`
- `webtips_h_fix-bug`
- `webtips_r_v1.0.0`

❌ Commits from branches not following the rules will be rejected.

> **Note:** You can enable lint checks on staged files by uncommenting the `npx lint-staged` line in the `.husky/pre-commit` and `.husky/pre-push` files.

---

### Commit Message Rules

- **Format:** `(commit-type): description`
  Example:

  ```bash
  feat: add animations to buttons
  ```

**Commit Types:**

- `feat` – new functionality
- `fix` – bug fix
- `refactor` – restructure code without changing behavior
- `docs` – documentation changes
- `style` – formatting changes (no logic change)
- `test` – add/update tests
- `chore` – maintenance tasks
- `perf` – performance improvement
- `ci` – CI/CD config changes
- `build` – build or tooling changes
- `revert` – undo previous commit

**Description:** Use **imperative present tense** (e.g., "add", not "added" or "adds").

## 🛠 Manual Testing & Formatting Commands

Run these commands in the project root for manual file checks and formatting:

```bash
# Format JS, HTML, and CSS files
npm run format

# Check Formatting (Prettier)
npm run check

# Lint JavaScript files
npm run lintJS

# Lint HTML files
npm run lintHTML

# Lint CSS files
npm run lintCSS
```

## ✅ Best Practices

- Always create a new branch for your work.
- Keep commits small and focused.
- Follow the naming conventions and commit message rules strictly.
- Run `npm audit` before starting development.
- Format and lint your code before committing.
