---
title: Open a project in Tyko
description: Add a folder to Tyko, switch between projects, and open a project from the command line.
sidebar:
  order: 1
---

Tyko works on folders you add, called workspaces. Tyko only sees the folders you add, never the rest of your computer.

## Add a folder

1. Choose **Add Workspace Folder**, or press **⌘O** (**Windows+O** on Windows, **Super+O** on Linux).
2. Pick your project folder.

The folder appears in the sidebar, and your conversations about it are listed underneath.

You can also add folders from **Settings → Git & Workspaces** with **Add Workspace…**.

## Switch between projects

Click a folder in the sidebar, or choose the folder name above the message box and pick another one. If the folder is a Git repository, the branch is shown next to it.

## Open a project from the command line

```bash
tyko .
tyko ~/code/my-app
```

Tyko opens with that folder as the active workspace.

## Reopen your projects at startup

Tyko reopens the folders you had added when it starts. To turn this off, go to **Settings → General** and switch off **Workspace Restoration**.

## Remove a folder

In **Settings → Git & Workspaces**, choose **Remove** next to the folder. This only removes it from Tyko. Your files aren't touched.

## Related

- [Conversations in Tyko](/tyko/conversations/)
- [Commands, the sandbox, and network access](/tyko/sandbox-and-network/)
