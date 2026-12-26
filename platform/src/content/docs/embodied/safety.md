---
title: Safety
description: How Celeste Embodied keeps robots safe around people, sensors that fail, and instructions it shouldn't follow.
sidebar:
  order: 3
---

Celeste Embodied is designed so that the safe outcome is the default whenever something is uncertain.

| Safeguard | What it does |
| --- | --- |
| **People in the work area** | Drops to collaborative speed or stops when someone enters, and resumes only after several frames confirm the area is clear. Designed around ISO/TS 15066 guidance. |
| **Never drives blind** | Every instruction expires after 250 ms and carries its camera frame's age. A frozen or dark camera means a safe hold. |
| **Only possible moves** | Every planned pose is checked against the robot's reach, joint and torque limits, floor, and keep-out zones in under 1 ms. |
| **Physical common sense** | Hands tools over grip first, keeps clear of hot and live surfaces, keeps liquids away from electronics, and limits force on fragile objects. |
| **Signs can't give orders** | Text on boxes, walls, and QR codes, and speech from bystanders, are kept apart from operator instructions. |
| **Few false stops** | Tuned on routine patrols so posters, shadows, and guarded machinery don't halt a line. |
| **Flight recorder** | Every decision, safety check, and pack in use is written to a tamper-evident log on the robot. |

## Your safety system stays in charge

Celeste Embodied doesn't replace certified safety hardware such as e-stops, light curtains, and safety-rated controllers. It sits above your controllers and below those systems.

:::note
Safety and evaluation results will be published at launch.
:::
