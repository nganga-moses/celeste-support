---
title: Licensing and offline operation
description: How Engine renews its license, what happens if it can't reach us, and how to run with no internet at all.
sidebar:
  order: 5
---

## How licensing works

Each Engine server holds a short-term license that it renews in the background. If it can't reach the Harmonic Labs license service, it keeps serving all traffic for up to **72 hours**. That gives you room to ride out a network change or an outage without dropping requests.

To let Engine renew, allow outbound HTTPS from the server to the Harmonic Labs license service.

## No internet at all

For clusters that can never reach the internet:

1. Download an offline license from **Settings → Account → Celeste Engine → Offline Licenses** in Kaos or Tyko.
2. Copy the model and your Knowledge Packs into the cluster's storage, mounted at `/var/lib/celeste`.
3. Mount the license file and set `CELESTE_OFFLINE_LICENSE_PATH` to its path. `CELESTE_LICENSE_KEY` is then optional.

Offline licenses are available on plans for data-center GPUs. [Talk to us](https://www.harmoniclabs.io/enterprise) to set one up.
