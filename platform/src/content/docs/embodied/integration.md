---
title: Integration
description: How Celeste Embodied connects to your robot software through ROS 2, a C SDK, or a local HTTP API.
sidebar:
  order: 2
---

Celeste Embodied runs as a service on the robot's computer. Your software talks to it locally. Nothing about the hot path touches a network.

## Three ways to connect

| | Best for |
| --- | --- |
| **ROS 2 package** | Robots already built on ROS 2. Requests and results are topics, and readiness is a service. |
| **C SDK** | Custom controllers, safety PLC bridges, and real-time loops |
| **Local HTTP API** | Everything else. The same request and response style as the Celeste API, reachable only from the robot itself. |

## What you can ask for

| Capability | Returns |
| --- | --- |
| Affordances | Points to grasp, press, turn, or place, and areas to avoid |
| 3D boxes | Objects located in metric 3D |
| Plan | A step-by-step plan checked against your robot's body and limits |
| Safety gate | Whether it's safe to proceed, slow down, or stop |
| Progress | Whether the task is on track, and what went wrong if not |
| Instrument reading | Gauge and display values, checked against your site's thresholds |
| Collaboration | Work split across several robots, with handoff zones |

Every result is structured JSON with a fixed schema, so your controller never parses free text.

## The actuation lease

Every instruction Celeste Embodied issues is valid for **250 ms** and carries the age of the camera frame behind it. Your controller checks the lease before acting on it. If the lease runs out because a camera froze, the model stalled, or the computer overheated, the controller falls back to a safe hold. See [Safety](/embodied/safety/).

## Talking to it

Operators can brief the robot by voice or text through the same service. Speech is recognized on the robot.

The full SDK reference, ROS 2 topic list, and deployment guide are shared with early-access partners.
