---
title: Commands, the sandbox, and network access
description: How Tyko runs commands safely, when it asks first, and what to do when it asks for network or host access.
sidebar:
  order: 4
---

Tyko runs builds, tests, and other commands inside a sandbox scoped to your workspace. By default, commands can't reach the internet or write to files outside your project.

## Choose when Tyko asks before running a command

Open **Settings → General** and set **Command Approval Policy**:

| Setting | What happens |
| --- | --- |
| **Mutating Only** (default) | Tyko asks before commands that change things, and runs read-only commands such as listing files or running tests without asking. |
| **Always Ask** | Tyko asks before every command. |
| **Auto-Approve** | Tyko runs commands in the sandbox without asking. |

When Tyko asks, you'll see a **Confirm shell command** card with the exact command. Choose **Run Command** or **Cancel**.

File edits don't need approval up front. Every change shows up for you to keep or undo. See [Review Tyko's changes](/tyko/review-changes/).

## When Tyko asks for network or host access

Some commands need to leave the sandbox, such as installing a package or calling a service. Tyko always stops and shows a **Host / Network Access Requested** card with the exact command, whatever your approval setting. You choose:

- **Allow Once** runs this command one time.
- **Always Allow** for this session lets commands that start the same way run without asking again until you close the conversation.
- **Deny** skips it. Tyko looks for another way or tells you what it needs.

## Kaos is different

Kaos works in a sealed, offline workspace and never runs commands outside it. When Kaos needs to act on the outside world, such as sending an email, it does that through a [connector](/connectors/connect-an-app/), and [it asks you first](/connectors/approvals/).
