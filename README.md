# Student Dev Practices Project

This project is a practical exercise for high school students to learn:

- Version control with Git and GitHub
- Continuous Integration (CI) with GitHub Actions
- Quality Assurance (QA) with tests, linting, and code review

The sample app is a small **Gradebook** tool that calculates averages and grades.

## Project Structure

```text
.
├── .github/workflows/ci.yml
├── scripts/
│   ├── build.js
│   └── lint.js
├── src/
│   ├── gradebook.js
│   └── index.js
├── tests/
│   └── gradebook.test.js
├── QA_REPORT.md
├── REFLECTION.md
├── SUBMISSION_CHECKLIST.md
└── VERSION_CONTROL_GUIDE.md
```

## Local Setup

```bash
npm install
npm run lint
npm test
npm run build
npm start
```

## Part 1: Version Control with Git

Follow the command sequence in [VERSION_CONTROL_GUIDE.md](VERSION_CONTROL_GUIDE.md) to:

- Initialize the repository
- Stage and commit changes
- Create and merge feature branches
- Pull updates and resolve merge conflicts
- Push work to GitHub and collaborate via pull requests

## Part 2: Continuous Integration (CI)

The CI pipeline is defined in:

- `.github/workflows/ci.yml`

It runs on every push to `main` and `feature/**` branches and on pull requests to `main`.

CI steps:

1. Install dependencies
2. Run lint checks
3. Run unit tests
4. Build the project

If any step fails, the workflow fails and GitHub marks the check as failed.

## Part 3: Quality Assurance (QA)

QA artifacts included:

- Unit tests in `tests/gradebook.test.js`
- Lint checks in `scripts/lint.js`
- QA summary in [QA_REPORT.md](QA_REPORT.md)
- Reflection in [REFLECTION.md](REFLECTION.md)
- Submission checklist in [SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md)

Peer review should be done using GitHub pull requests before merging changes into `main`.
