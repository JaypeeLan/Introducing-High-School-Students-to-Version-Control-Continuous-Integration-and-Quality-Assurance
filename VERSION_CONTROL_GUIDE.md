# Version Control Guide (Git + GitHub)

Use this guide to demonstrate required Git workflow skills.

## 1) Initialize and Push Repository

```bash
git init
git branch -M main
git add .
git commit -m "Initial project setup with source, tests, CI, and QA docs"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 2) Work on a Feature Branch

```bash
git checkout -b feature/improve-gradeboundaries
# make your code changes
git add .
git commit -m "Improve grade boundary handling and tests"
git push -u origin feature/improve-gradeboundaries
```

Create a Pull Request on GitHub:

- Base branch: `main`
- Compare branch: `feature/improve-gradeboundaries`
- Ask classmates for review and comments

## 3) Pull, Merge, and Resolve Conflicts

```bash
git checkout main
git pull origin main
git merge feature/improve-gradeboundaries
```

If conflicts occur:

1. Open conflicted files and remove Git markers (`<<<<<<<`, `=======`, `>>>>>>>`)
2. Keep the correct final version
3. Stage and commit resolved files

```bash
git add .
git commit -m "Resolve merge conflict in gradebook logic"
git push origin main
```

## 4) Helpful Collaboration Commands

```bash
git status
git log --oneline --graph --decorate --all
git fetch origin
git pull origin main
```

## 5) What To Capture for Submission

- At least one feature branch merged into `main`
- Pull request discussion/comments
- Evidence of conflict resolution (if done during class collaboration)

## 6) Evidence in This Repository

This repository already includes a complete branch-and-merge example:

- `7ac821c`: Initial commit on `main`
- `129b012`: Feature commit on `feature/class-summary`
- `553baf3`: Merge commit from `feature/class-summary` into `main`

Use this command to view the graph:

```bash
git log --oneline --graph --decorate --all
```
