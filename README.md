# Black Pebble Haiku

The "coming soon" site for [blackpebblehaiku.org](https://blackpebblehaiku.org). It is built with [Astro](https://astro.build) and produces plain static files, so no database or application server is needed.

## Requirements

- Node.js 22.22.1 or newer (some dependencies ask for it)
- npm

## Run it on your computer

```bash
git clone https://github.com/wlongmire/blackpebblehaiku.git
cd blackpebblehaiku
npm ci
npm run dev
```

Open <http://localhost:4321/>. The page reloads as you edit. Press `Ctrl+C` to stop the server.

To use a different port:

```bash
npm run dev -- --port 4340
```

## Check the finished site before publishing

```bash
npm run build
npm run preview
```

`build` writes the site to `dist/`. `preview` serves that folder at <http://localhost:4321/> so you can check it. It is meant for testing, not for hosting the live site.

## Put it on a web server

1. Run `npm ci` and then `npm run build`.
2. Copy the contents of `dist/` to the server's web folder.
3. Serve `index.html` for folders and `404.html` for missing pages.

For example, with nginx (set `root` to wherever you copied the files, and add your usual HTTPS settings):

```nginx
server {
    listen 80;
    server_name blackpebblehaiku.org www.blackpebblehaiku.org;
    root /var/www/blackpebblehaiku;
    index index.html;
    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

On a host that builds from GitHub (such as Vercel or Netlify), use `npm run build` as the build command and `dist` as the output folder.

After an update, pull the new code, repeat steps 1 and 2, and reload the page.

## Changing the content

See [EDITING.md](EDITING.md) for which file changes what.
