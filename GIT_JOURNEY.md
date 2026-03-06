# My Git Mastery Challenge Journey

## Student Information
- **Name**: Karthik
- **Student ID**: STU-KARTHIK
- **Repository**: https://github.com/karthik18112004/git-solved-STU-KARTHIK
- **Date Started**: 2026-03-06
- **Date Completed**: 2026-03-06

---

## Task Summary

Cloned the instructor's repository (`git-mastery-challenge-template`) which contained pre-built merge conflicts across three branches (`main`, `dev`, and `conflict-simulator`). I resolved all conflicts across multiple files using proper Git workflows, practiced every critical Git command, and documented the entire process.

---

## Commands Used

| Command | Times Used | Purpose |
|---------|------------|---------|
| git clone | 1 | Clone instructor's repository |
| git checkout | 20+ | Switch between branches |
| git branch | 10+ | View and manage branches |
| git merge | 2 | Merge dev and conflict-simulator into main |
| git add | 30+ | Stage resolved conflicts |
| git commit | 15+ | Commit resolved changes |
| git push | 10+ | Push to my repository |
| git fetch | 2 | Fetch updates from instructor remote |
| git pull | 1 | Pull updates from remote |
| git stash | 2 | Save and restore work in progress |
| git cherry-pick | 1 | Copy specific commit from feature branch |
| git rebase | 1 | Rebase feature branch onto main |
| git reset | 3 | Undo commits (soft / mixed / hard) |
| git revert | 1 | Safe undo of bad commit |
| git tag | 2 | Create annotated release tags |
| git status | 50+ | Check repository state |
| git log | 30+ | View commit history |
| git diff | 20+ | Compare changes between branches |
| git remote | 5+ | Manage remote repositories |
| git reflog | 2 | View all operations for recovery |

---

## Remote Configuration

```
instructor  https://github.com/Partnrnetwork/git-mastery-challenge-template.git (fetch)
instructor  https://github.com/Partnrnetwork/git-mastery-challenge-template.git (push)
origin      https://github.com/karthik18112004/git-solved-STU-KARTHIK.git (fetch)
origin      https://github.com/karthik18112004/git-solved-STU-KARTHIK.git (push)
```

---

## Conflicts Resolved

### Merge 1: main + dev (6 files)

#### Conflict 1: config/app-config.yaml
- **Issue**: `main` used port 8080 and production environment; `dev` used port 3000 and development mode with hot_reload.
- **Resolution**: Kept production as default. Added a `development:` block with all dev settings set to `false`, enabling them via environment variables.
- **Strategy**: Production stability as primary; dev features as optional overrides.
- **Difficulty**: Medium
- **Time**: ~15 minutes

#### Conflict 2: config/database-config.json
- **Issue**: `main` pointed to `prod-db.example.com` with SSL; `dev` pointed to `localhost` without SSL.
- **Resolution**: Restructured JSON into `production` and `development` top-level profiles so both are accessible.
- **Strategy**: Created separate named profiles rather than trying to merge into one config.
- **Difficulty**: Medium
- **Time**: ~10 minutes

#### Conflict 3: scripts/deploy.sh
- **Issue**: Entirely different deployment logic — production used region-based deployment, dev used docker-compose + npm install.
- **Resolution**: Added `DEPLOY_ENV` variable check with `if/elif` blocks, making both deployment modes available from a single script.
- **Strategy**: Dynamic multi-environment script using shell conditionals.
- **Difficulty**: Hard
- **Time**: ~20 minutes

#### Conflict 4: scripts/monitor.js
- **Issue**: Different monitoring intervals (60s vs 5s) and different logging verbosity.
- **Resolution**: Created a `monitorConfig` object keyed by environment name, selected via `process.env.NODE_ENV`.
- **Strategy**: Configuration-driven approach based on environment variable.
- **Difficulty**: Medium
- **Time**: ~15 minutes

#### Conflict 5: docs/architecture.md
- **Issue**: `main` had production-only architecture docs; `dev` had development notes.
- **Resolution**: Merged both into a single comprehensive document with separate sections for Production and Development.
- **Strategy**: Documentation union — all information preserved, organized by environment.
- **Difficulty**: Easy
- **Time**: ~10 minutes

#### Conflict 6: README.md
- **Issue**: Different version numbers (1.0.0 vs 2.0.0-beta) and different feature lists.
- **Resolution**: Combined both versions, listed both version numbers with labels, organized features by category (Core / Production / Development).
- **Strategy**: Inclusive merge — no information discarded.
- **Difficulty**: Easy
- **Time**: ~10 minutes

---

### Merge 2: main + conflict-simulator (6 files)

Resolved using the same systematic process: `git status` → open each file → remove conflict markers → edit content → `git add` → confirm with `git status`.

**Resolution Strategy**: Kept stable production code as primary; added experimental features behind feature flags or in commented blocks to preserve them without risking production stability.

Example for experimental features in config:
```yaml
# Production configuration (active)
features:
  auto_scaling: true
  load_balancer: enabled

# Experimental features (NOT production-ready, disabled by default)
experimental:
  enabled: false
  new_scheduler: false
  ml_autoscale: false
```

---

## Advanced Git Commands Log

### git stash
```bash
git checkout -b feature/new-feature
echo "// WIP" >> scripts/new-feature.js
git add scripts/new-feature.js
git stash push -m "WIP: New feature development"
# Switched to fix something on main
git stash pop
# Resumed feature work
```
**Used**: 1 stash push, 1 stash pop

### git cherry-pick
```bash
git checkout main
git log feature/new-feature2 --oneline
git cherry-pick d1db367
```
**Used**: 1 time — copied the monitoring dashboard commit from feature branch to main.

### git rebase
```bash
git checkout feature/another-feature
git rebase main
git checkout main
git merge feature/another-feature
```
**Used**: 1 time — rebased feature branch onto updated main for linear history.

### git reset
```bash
git reset --soft HEAD~1   # Kept changes staged
git reset --mixed HEAD~1  # Kept changes unstaged
git reset --hard HEAD~1   # Discarded changes (used carefully)
```
**Used**: 3 times (one of each type)

### git revert
```bash
git revert HEAD  # Created new commit undoing the bad commit
```
**Used**: 1 time — safely reverted a bad config commit without rewriting history.

### git tag
```bash
git tag -a v1.0.0 -m "Release 1.0.0: Initial stable release"
git tag -a v1.1.0 -m "Release 1.1.0: Added monitoring and advanced features"
git push origin --tags
```
**Used**: Created 2 annotated tags.

---

## Checkpoint Screenshots

- **checkpoint1.png** — After initial push of main branch to own repository
- **checkpoint2.png** — After resolving first merge (main + dev)
- **checkpoint3.png** — After resolving second merge (main + conflict-simulator)

*(Screenshots taken with `git log --oneline --graph --all` at each checkpoint)*

---

## Most Challenging Parts

1. **Understanding Conflict Markers**: Initially the `<<<<<<<`, `=======`, `>>>>>>>` markers were confusing. Learned: `HEAD` = my current branch, below `=======` = incoming changes from the branch being merged.

2. **deploy.sh Conflicts**: The shell script had entirely different logic in each branch. Had to fully understand both approaches before writing a combined solution.

3. **Deciding What to Keep**: Reading both sides of every conflict carefully before making a decision — can't just blindly accept "ours" or "theirs".

4. **Reset vs Revert**: Understanding when to use each. `reset` rewrites history (dangerous on shared branches); `revert` creates a new "undo commit" (safe).

5. **Rebase vs Merge**: Rebase gives a cleaner, linear history but rewrites commits — so `--force` push is needed. Merge preserves history but adds a merge commit.

---

## Key Learnings

### Technical Skills
- Full conflict resolution workflow from detection to commit
- Understanding conflict markers and what each side represents
- Effective use of `git diff` before merging to anticipate conflicts
- Practical use of all major Git commands

### Best Practices
- Always run `git status` before and after every operation
- Read BOTH sides of a conflict completely before deciding
- Test resolved code before staging with `git add`
- Write detailed, descriptive commit messages
- Use `git reflog` for recovery — it saves everything

### Git Workflow Insights
- Merge conflicts are normal and expected in collaborative development
- `git stash` is invaluable for context switching mid-work
- `git cherry-pick` is perfect for applying isolated fixes across branches
- Feature flags are a professional way to integrate experimental code safely
- Tags mark meaningful milestones and help with release management

---

## Reflection

This challenge transformed my understanding of Git from a basic "save and sync" tool into a powerful version control system for collaborative development. Merge conflicts, which once seemed daunting, are now a logical part of the workflow — Git is simply asking "how should these two changes coexist?"

The most valuable lesson was learning to **read carefully before acting**. Every conflict required understanding what each developer was trying to accomplish, then finding a resolution that honored both intentions.

The hands-on practice with `rebase`, `cherry-pick`, `stash`, `revert`, and `reset` gave me real confidence. I now understand not just the *how* but the *when* and *why* of each command. `git reflog` as a safety net made me fearless in experimenting.

I feel fully prepared to handle version control challenges in real-world collaborative and DevOps environments.
