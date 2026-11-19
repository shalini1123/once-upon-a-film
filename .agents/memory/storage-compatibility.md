---
name: App Storage SDK compatibility
description: Compatibility constraint for Replit sidecar authentication
---

Use the 7.x Google Cloud Storage SDK with Replit's documented sidecar credential setup.

**Why:** The 9.x SDK rejected the documented empty project ID during authenticated storage operations with “Unable to detect a Project Id”; the same setup succeeded with 7.x.

**How to apply:** Do not upgrade the SDK major version without validating both public film streaming and asset uploads against the sidecar.
