---
name: faber-cloudinary
description: Enforce storing all image types in Cloudinary (never local disk or DB blobs), verify masked Cloudinary env configuration, scan local media assets, and always ask the user first before deciding storage for non-image assets. Use when the user types /faber-cloudinary.
---

# Faber Cloudinary

## What this does
Makes sure pictures are stored in Cloudinary, safely and in a small size.

## How to ask
```
/faber-cloudinary add profile picture upload
/faber-cloudinary find images stored locally
```

## Words used here
| Word | Meaning |
|---|---|
| Public id | Cloudinary's name for a file |
| Signed upload | Your server approves each upload |
| Transformation | Resizing or compressing through the URL |

## Hard rules
1. All uploaded images go to Cloudinary, never local disk or database blobs.
2. Ask before choosing storage for video, audio, PDF, documents or archives.
3. `CLOUDINARY_API_SECRET` and `CLOUDINARY_URL` stay on the server.
4. Never delete local or remote files without approval.

## Tools
These MCP tools belong to the `faber-cloudinary` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `cloudinary_check_config` | Checks Cloudinary keys, masked |
| `cloudinary_scan_local_images` | Separates images from other assets |
| `cloudinary_upload_policy` | Folder, transformation and security rules |

## Steps
1. Check config and scan assets.
2. Show which files would move. Static app files (favicon, logo used by the build) may stay in the repo; ask.
3. Implement signed server uploads with ownership checks.
4. Store the public id and URL; deliver with `f_auto,q_auto` and sized transformations.
5. Delete replaced images. Verify with a test upload and a rejected file.

## Upload security
Allow-list types and size, verify content on the server, rate limit. Reject user-uploaded SVG by default (it can carry scripts). Unsigned presets only if the user accepts the abuse risk and the preset is tightly limited.

## Guide and examples
### Upload flow
1. Browser asks your server for permission.
2. Server checks sign in and returns a short-lived signature.
3. Browser uploads to Cloudinary.
4. Server verifies the result and saves `publicId` and URL.

### Env variables
```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```
### Delivery sizes
| Use | Transformation |
|---|---|
| Avatar | `c_fill,w_128,h_128,f_auto,q_auto` |
| Card | `c_fill,w_600,f_auto,q_auto` |
| Full view | `c_limit,w_1600,f_auto,q_auto` |

### Folders
`<app>/<feature>/<ownerId>/`

## Done when
- [ ] Wrong type and oversized files are rejected
- [ ] Secret is not in browser code
- [ ] Old image is deleted on replace
- [ ] Images have alt text

## Example report (format only, never copy the results)
```
Added: avatar upload (JPG, PNG, WebP, 5 MB)
Tested: valid and rejected file
Ask you: where should PDF files go?
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Invalid signature | Signed parameters differ from uploaded ones |
| Image not loading | Check cloud name, public id and security headers |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
