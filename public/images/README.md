# Images Upload Folder

Upload your images into this folder (`public/images/`) on GitHub (`Add file` -> `Upload files` -> `Commit changes`).

## Pull into Server / Antigravity Terminal

```bash
cd /var/www/charter
git pull origin main
npm run build
```

Every image added here is automatically served on the website at `/images/<filename>` (for example, `public/images/jet.jpg` -> `https://charter.cyberpunk.co.in/images/jet.jpg`).
