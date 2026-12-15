# Move "Margin and Model" to Claude Code

Exported from your claude.ai project on 2026-12-15 with Claude Project Downloader, an independent browser extension (not made by Anthropic).

## Steps

1. Unzip this archive into an empty folder, if you haven't already. If it came in parts ("… (part 1 of 3).zip"), unzip every part into that same folder.
2. Open that folder (the one with CLAUDE.md in it) in Claude Code on your computer: pick it as the folder in the Claude desktop app or your code editor, or run `claude` inside it in a terminal. Claude Code on the web can't see files on your computer.
3. Paste the prompt below and press Enter.

Claude Code reads CLAUDE.md, the project's instructions, at the start of every session in this folder.

## Prompt

```
I'm moving my claude.ai project "Margin and Model" into Claude Code. Its export is already unzipped in the current folder: CLAUDE.md, docs/ (9 files) and chats/ (18 chats).

Please set it up:

1. Confirm CLAUDE.md is in the current folder, next to docs/ and chats/. If it isn't, ask me where I unzipped the export.
2. Read CLAUDE.md. It holds the project's instructions: follow them from now on.
3. Skim docs/ (the knowledge files) and chats/ (past conversations, reference only). If there are many chats, read the ten or so that look most relevant by name and skim the rest. Then write a short CONTEXT.md next to CLAUDE.md, at most 80 lines, with three sections: Decisions, Open questions, Conventions (naming, style, formats, tools). After each point, name the file it came from. Don't edit, move or delete anything in docs/ or chats/, and don't copy the chats into CLAUDE.md.
4. Finish with a short report: where the project now lives, how many files and chats it has, what CONTEXT.md covers. Then ask me what I'd like to work on.
```

## What's in this folder

- `CLAUDE.md`: the project's instructions, with a short header.
- `docs/`: the project's knowledge files.
- `chats/`: the project's chats as Markdown, for reference.
- `CONTEXT.md`: written by Claude Code when you run the prompt: decisions, open questions and conventions.
