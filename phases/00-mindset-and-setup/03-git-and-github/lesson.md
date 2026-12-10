# Git and GitHub

> Every commit is a save point you can return to when an agent breaks something.

**Type:** Build
**Prerequisites:** p00-l02
**Time:** ~75 minutes

## The problem

An agent edits twelve files to add a feature. The feature works, but the login page is now broken. Which edit did it? Without version control, you scroll through files trying to remember what they looked like an hour ago. With it, you ask Git "what changed?" and get an exact list, line by line — and you can undo any of it.

Agents make many changes fast. Git is the safety net that lets you say yes to them without fear.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Git** is a program on your computer that records snapshots of a project folder. **GitHub** is a website that stores a copy of those snapshots online, so you can share them, back them up and collaborate.

Four ideas cover most of what you'll do:

- **Repository (repo):** a project folder that Git tracks. Git keeps its records in a hidden `.git` folder inside it.
- **Commit:** a snapshot of chosen changes, with a message explaining why. Commits form a history you can read and return to.
- **Branch:** a separate line of work. You try something on a branch; if it works you merge it in, and if not you throw the branch away. `main` is the usual name for the main line.
- **Remote:** a copy of the repo somewhere else, usually GitHub. `push` sends your commits there; `pull` brings others' commits back.

```mermaid
gitGraph
  commit id: "add WHY.md"
  commit id: "add notes"
  branch try-new-layout
  commit id: "agent: new layout"
  commit id: "fix spacing"
  checkout main
  merge try-new-layout
  commit id: "add day 2 notes"
```

Changes move through three places:

1. **Working folder:** files as they are on disk right now.
2. **Staging area:** changes you've picked for the next commit (`git add`).
3. **History:** committed snapshots (`git commit`).

`git status` tells you what's in each place. `git diff` shows exactly what changed. These two commands are how you review an agent's work.

## Build it

1. **Install Git.** On Windows, install *Git for Windows* from git-scm.com. Keep the default options; this also gives you Git Bash. Check with `git --version`.
2. **Tell Git who you are** (once per computer):
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   git config --global init.defaultBranch main
   ```
3. **Turn your course folder into a repo:**
   ```bash
   cd ~/Projects/vibe-to-agentic-journey
   git init
   git status
   ```
4. **Make your first commit:**
   ```bash
   git add WHY.md notes
   git commit -m "Start the journey: why I'm learning"
   git log --oneline
   ```
5. **Practise reviewing a change.** Edit `WHY.md` and add a line. Run `git status`, then `git diff`. Read the diff: lines starting with `+` were added and lines starting with `-` were removed. Commit it.
6. **Try a branch:**
   ```bash
   git switch -c experiment
   # edit a file, commit it
   git switch main
   git merge experiment
   ```
7. **Put it on GitHub.** Create a free GitHub account. Install the GitHub CLI (`gh`) from cli.github.com, run `gh auth login`, then:
   ```bash
   gh repo create vibe-to-agentic-journey --public --source . --push
   ```
   Open the URL it prints. Your journey is now public.

**Adapt it to your business:** run `git init` inside `projects/my-business` too, or keep it in the same repo as a folder — either works. One repo is simpler while you're learning.

## Understand it

Answer in `notes/day-002.md`:

1. What's the difference between Git and GitHub?
2. You ran `git add` but not `git commit`. Is the change saved in history? What would `git status` show?
3. Why is "small commits with clear messages" useful when an agent did the work?

## Verify it

Let an agent make a change, then review it like a senior engineer:

1. Ask your agent to "improve the wording of WHY.md".
2. Before accepting anything, run `git diff`. Read every changed line.
3. Did it change anything you didn't ask for, like your meaning, your numbers or your business description? Agents often "improve" things nearby.
4. Keep only what you want. `git restore WHY.md` throws away all unstaged changes to that file; `git add -p` lets you pick changes one piece at a time.

Write one sentence on what the agent changed that you didn't ask for.

## Ship it

- Push your repo: `git push`.
- Post the link to your public repo with one line about what you're learning. A public repo is proof of work from Day 1.

## Exercises

1. **Easy:** Make three commits with messages that explain *why*, not just *what*. Compare "update file" with "add my business idea so later lessons can use it".
2. **Medium:** Create a branch, make a change, then delete the branch without merging (`git branch -D name`). Explain when you'd do this with agent work.
3. **Hard:** Make a bad commit on purpose, then undo it two ways: `git revert` (adds a new commit) and `git reset` (moves history). Explain why `revert` is the safe choice once you've pushed.
