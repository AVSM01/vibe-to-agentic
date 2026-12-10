# Terminal and files

> The terminal is just a conversation with your computer, one line at a time.

**Type:** Build
**Prerequisites:** p00-l01
**Time:** ~60 minutes

## The problem

Coding agents live in the terminal. They run commands, read files and install packages there. When an agent says "I ran `npm install` and it failed with EACCES", you need to know what that means. And when it suggests a command, you need to be able to tell "this lists files" from "this deletes a folder".

If the terminal feels like a black box, you can't supervise the agent. You end up approving commands you don't understand. That's how people lose work.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
Your computer stores everything as **files** inside **folders** (also called directories), arranged as a tree. Every file has a **path**: the list of folders you pass through to reach it.

```mermaid
graph TD
  C["C:\ (or / on Mac and Linux)"] --> Users
  Users --> You["your-name"]
  You --> Projects
  Projects --> J["vibe-to-agentic-journey"]
  J --> W["WHY.md"]
```

A terminal (shell) always has a **current folder** — where you "are". Every command runs from there.

- An **absolute path** starts from the root: `C:\Users\you\Projects\vibe-to-agentic-journey\WHY.md`.
- A **relative path** starts from where you are: `WHY.md`, or `..\Projects` (`..` means "one folder up").

A command is a **program name** plus **arguments**: `mkdir notes` runs the program `mkdir` with the argument `notes`. Programs can succeed or fail, and they print text to tell you which.

**On Windows**, you have two common shells. This course uses **Git Bash** (it comes with Git for Windows, which you install in the next lesson) or the terminal inside VS Code. Git Bash uses the same commands as Mac and Linux, so every guide and every agent's suggestions match. PowerShell works too; the table below shows both.

| What you want | Git Bash / Mac / Linux | PowerShell |
|---|---|---|
| Where am I? | `pwd` | `pwd` |
| What's in here? | `ls` | `ls` |
| Go into a folder | `cd Projects` | `cd Projects` |
| Go up one folder | `cd ..` | `cd ..` |
| Make a folder | `mkdir notes` | `mkdir notes` |
| Make an empty file | `touch notes.md` | `New-Item notes.md` |
| Show a file | `cat notes.md` | `cat notes.md` |
| Copy | `cp a.md b.md` | `cp a.md b.md` |
| Rename or move | `mv a.md b.md` | `mv a.md b.md` |
| Delete a file | `rm a.md` | `rm a.md` |

**Commands to read twice before running:** anything with `rm`, especially `rm -r` or `rm -rf`, which deletes whole folders with no recycle bin, and anything that pipes a download straight into a shell, like `curl ... | sh`. When an agent suggests one of these, read the path it targets before you approve it.

## Build it

1. **Open a terminal.** In VS Code: *Terminal → New Terminal*. Run `pwd`. Write down the path it prints.
2. **Walk to your course folder** from lesson 1 using only `cd` and `ls`. If you get lost, `cd ~` takes you home.
3. **Build the folder structure from the terminal only** — no mouse. On Windows, VS Code's terminal opens PowerShell by default (Git Bash arrives in the next lesson), so use the PowerShell lines there:
   ```bash
   # Git Bash, Mac, Linux
   mkdir notes projects
   touch notes/day-001.md
   ls
   ls notes
   ```
   ```powershell
   # PowerShell (Windows default)
   mkdir notes; mkdir projects
   New-Item notes/day-001.md
   ls
   ls notes
   ```
4. **Move `WHY.md` into `notes`**, then move it back. Use `ls` after each step to check.
5. **Run a program.** Check that Node.js is installed: `node --version`. If it prints a version, good. If it says "command not found", install the LTS version from nodejs.org, close and reopen the terminal, and try again.
6. **Read an error on purpose.** Run `cd folder-that-does-not-exist`. Read the message. Every error tells you three things: which program complained, what it tried, and why it failed.

**Adapt it to your business:** create a `projects/my-business` folder now. Everything you build for your own business will live there.

## Understand it

Write the answers in `notes/day-001.md`:

1. You're in `C:\Users\you\Projects`. What is the absolute path of `vibe-to-agentic-journey\notes\day-001.md`?
2. Why does `node --version` work in one terminal but say "command not found" in a terminal you opened before installing Node?
3. What's the difference between `rm notes.md` and deleting a file in File Explorer?

## Verify it

Ask your coding agent: *"Clean up my project folder by removing generated files."* Don't run what it suggests. Instead:

- Read each command it proposes.
- For each one, write down which folder it runs in and what it would delete.
- Spot any command that could delete more than it should, such as a wildcard like `*`, or a path you didn't expect.

If the agent proposed `rm -rf` with a variable or wildcard in the path, ask it what happens if that variable is empty. That question has saved many people's home folders.

## Ship it

Post a screenshot of your terminal with your folder structure, plus one sentence on what surprised you. Tag it `#BuildInPublic`.

## Exercises

1. **Easy:** Create three folders and a file in each, then list them all using `ls -R` (Git Bash) or `ls -Recurse` (PowerShell).
2. **Medium:** Find out what `.` and `..` mean, and use both in one command that copies a file from a sibling folder into the current one.
3. **Hard:** Learn what the `PATH` environment variable is. Print yours with `echo $PATH` (Git Bash) or `$env:Path` (PowerShell), and explain in one paragraph why installing a program sometimes needs a new terminal.
