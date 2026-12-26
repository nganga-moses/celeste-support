---
title: Connect tools with MCP
description: Give Tyko access to more tools, such as your issue tracker or error monitoring, through MCP servers.
sidebar:
  order: 8
---

MCP (Model Context Protocol) is an open standard for connecting AI apps to other tools. Add an MCP server, and Tyko can use its tools in your conversations, such as reading issues or looking up errors.

## Add a ready-made server

Open **Settings → Connectors**. Under the verified presets, choose a server, such as **Notion Official MCP**, **Linear Official MCP**, or **Sentry MCP**, and sign in when asked.

## Add your own server

1. Open **Settings → Connectors** and go to **Custom MCP Servers**.
2. Choose the transport:
   - **Local stdio** runs a program on your computer. Enter the command and its arguments, for example `npx -y @example/mcp-server`.
   - **Streamable HTTP** connects to a server on the web. Enter its URL, and an access token if it needs one.
3. Enter a **Server Name** and choose **Add MCP Server**.
4. Choose **Test** to check it connects.

Access tokens are stored encrypted on your computer.

## Approving what MCP tools do

When a tool would change something outside your computer, like creating an issue, Tyko shows an **Approval Required** card first. Choose **Approve & Execute** or **Cancel**.

:::caution
Only add MCP servers you trust. A server can see what Tyko sends it, and a local server runs as a program on your computer.
:::

## Related

- [Commands, the sandbox, and network access](/tyko/sandbox-and-network/)
- [Connect an app](/connectors/connect-an-app/) covers connectors in Kaos.
