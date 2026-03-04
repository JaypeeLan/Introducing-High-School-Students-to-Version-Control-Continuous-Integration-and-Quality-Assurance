# QA Report

## 1) Unit Tests Written

Test file:

- `tests/gradebook.test.js`

Features covered:

- Average score calculation
- Input validation for invalid score arrays
- Letter-grade assignment across boundary ranges
- Student report object generation
- Validation for invalid student names
- Class-level summary statistics from multiple student reports

Current test status:

- Total tests: 13
- Passed: 13
- Failed: 0

## 2) Linting and Code Style Checks

Lint command:

- `npm run lint`

Lint checks performed:

- No tab characters
- No trailing whitespace
- Max line length <= 100
- JavaScript syntax validation (`node --check`)

Current lint status:

- Files checked: 5 JavaScript files
- Errors: 0
- Warnings: 0

## 3) Code Review Summary (Pull Requests)

Review process used:

- All feature work is done on `feature/*` branches
- Pull requests opened against `main`
- At least one classmate review requested before merge

Sample review checklist:

- Is the logic correct?
- Are tests present and passing?
- Is code style consistent?
- Are edge cases handled?

Summary of updates after review:

- Improved variable naming for readability
- Added test case for invalid score range
- Added class summary feature with tests in a separate feature branch
