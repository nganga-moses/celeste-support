---
title: Conversations in Tyko
description: Start, find, and stop conversations, attach files, and choose a model and how hard Tyko thinks.
sidebar:
  order: 2
---

Each conversation belongs to a project folder. Ask Tyko to fix a bug, add a feature, explain code, or run your tests, and it works in that folder.

## Start a conversation

Choose **New Conversation**, or press **⌘N** (**Windows+N** on Windows, **Super+N** on Linux). Type your request and press **Enter**. Use **Shift+Enter** for a new line.

To send another message while Tyko is still working, just send it. It's shown as **Queued · sends next** and goes as soon as Tyko finishes. Choose **×** to take it back.

## Stop Tyko

Choose the red **■** button in the message box. Tyko stops straight away, and keeps what it wrote so far, marked *Stopped by user*. Changes it already made stay listed for you to [keep or undo](/tyko/review-changes/).

## Attach files

Choose **+** in the message box, then **Files** or **Photos & files…**, or pick from **Recent workspace files**. From an open file, choose **+ Chat** to attach it to the conversation.

## Find an earlier conversation

Conversations are listed under each project folder in the sidebar. Choose **Search** to filter them by name. Choose **×** on a conversation to delete it.

## Choose a model and reasoning effort

- **Model:** choose the model name below the message box. To add or remove models, choose **Local model settings…**. See [Which model fits my computer?](/models/choose-a-model/)
- **Reasoning effort:** choose **Auto**, **Low**, **Medium**, **High**, or **Max**. Higher effort means Tyko thinks longer before acting, which helps with hard problems but takes more time. **Auto** lets Tyko decide.

## Long conversations

Tyko automatically shortens long command output so long conversations keep fitting in the model's memory, and can recover the full output when it needs it. The bottom bar shows roughly how full the conversation is, for example **42% ctx**. When it gets high, start a new conversation for the next task.

To turn off automatic shortening, go to **Settings → Context & Memory**.

## Related

- [Review Tyko's changes](/tyko/review-changes/)
- [Project memory](/tyko/project-memory/)
