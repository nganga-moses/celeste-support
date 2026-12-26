---
title: Celeste Embodied overview
description: The onboard reasoning and safety layer for robots, running entirely on the robot's own computer.
sidebar:
  order: 1
---

:::note[Coming soon]
Celeste Embodied is in development with design partners. [Request early access](https://www.harmoniclabs.io/early-access?product=embodied) to get the SDK and integration guide.
:::

Celeste Embodied is the brain above your robot's controllers. It understands the scene, plans what to do next, checks every step against your robot's limits and the people around it, and hands goals to the controllers you already have. It runs on the robot, with no network connection.

## Where it fits

```text
Camera, depth, and operator instructions
              │
      Celeste Embodied        ← understands, plans, checks safety
              │  goals and safety holds
   Your controllers           ← ROS 2, MoveIt 2, NVIDIA Isaac, custom, or a learned policy
              │
          The robot
```

You keep your motor control. Celeste Embodied decides *what* should happen. Your stack decides *how* to move.

## What it can do

- **Find where things are**: grasp points, buttons, valves, clear spots to set things down, and zones to avoid, in metric 3D.
- **Plan for its own body**: walking, posture, one or two arms, handovers, and contact force, checked against the robot's reach and joint limits.
- **Read gauges** from the full-resolution image and compare them with your site's limits.
- **Notice when a task goes wrong** and replan from the last confirmed step.
- **Coordinate mixed teams** of different robots with safe handoff zones.
- **Take direction in plain language** by voice or text, and explain what it's doing.

## Models

| Model | For | Download | Memory |
| --- | --- | --- | --- |
| Celeste Embodied 1 | Autonomous robots on NVIDIA Jetson Orin NX 16 GB, AGX Orin, Thor, and Linux industrial PCs with RTX or L4 GPUs | ~2.55 GB | ~2.75 GB |
| Celeste Mica Embodied | Drones and light edge devices on 8 GB modules such as Orin Nano | ~1 GB | ~1.6 GB |

## Next steps

- [Integration](/embodied/integration/)
- [Safety](/embodied/safety/)
- [Robot and site packs](/embodied/robot-and-site-packs/)
