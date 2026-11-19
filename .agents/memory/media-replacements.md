---
name: Replacing studio films
description: Prevent shared-storage and playback-cache issues when replacing a film
---

Publish replacement film assets under a new filename, and update the app to reference that version rather than overwriting an existing asset.

**Why:** Development and published apps share media storage, and the streaming server caches file sizes in memory. Overwriting a film can affect an older published app or cause byte-range responses to use the previous file size.

**How to apply:** Keep the previous asset intact, allow the new filename in the media route, and update the frontend URL together.
