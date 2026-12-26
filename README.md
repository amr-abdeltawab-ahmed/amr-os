# AmrOS

**The portfolio of Amr Abdeltawab, built as a small desktop operating system.** Open windows, drag them around, type in the terminal, and read about my work in front of a pixel-art Nile.

**[Live demo: www.amrabdeltawab.com](https://www.amrabdeltawab.com)**

My other portfolio is [Maktabi](https://office.amrabdeltawab.com), a virtual office you can walk through.

![The desktop: the AmrOS masthead over the Nile and the pyramids, with the About window open](.github/images/desktop.webp)

[Features](#features) · [Edit your content](#edit-your-content) · [Run it](#run-it) · [Deploy](#deploy) · [Keyboard](#keyboard) · [Where things live](#where-things-live) · [License](#license)

## Features

- **Real windows.** Drag, resize, maximize, and minimize them to the taskbar, with the mouse or the keyboard.
- **Ten apps.** Projects, experience on a timeline, skills laid out like a printer's type case, a CV viewer, a terminal, and more.
- **Yours to change.** Light and dark themes, four wallpapers and four accent colors, remembered between visits.
- **Made for phones too.** A home screen and a dock take the place of the desktop.
- **A simple view.** One switch away, at `/simple/`: everything on a single plain page that prints well and needs no JavaScript.
- **Accessible.** Keyboard control, visible focus, and reduced motion are supported.
- **Static.** No server, no cookies, and no requests to other sites. Only the copy hosted on Vercel counts visits and measures page speed, with Vercel Web Analytics and Speed Insights; your own build does not.

![The Projects app, with the featured projects](.github/images/projects.webp)

| At night | On a phone |
|---|---|
| <img src=".github/images/night.webp" alt="The Experience app in the dark theme, over Cairo at night" width="600"> | <img src=".github/images/phone.webp" alt="The home screen on a phone" width="220"> |

![The simple view: the same content on one plain page](.github/images/simple.webp)

**Built with** React, TypeScript, Vite, Tailwind CSS, Zustand, Motion and react-rnd, and served by Caddy.

## Edit your content

Everything personal is in **`src/content/portfolio.ts`**. No component needs to change. `src/content/types.ts` says what each field is and which are optional. Images go in `src/content/assets` and are referenced by file name only; an `https://` URL works too.

| To change | Do this |
| --- | --- |
| Name, intro, tab title, welcome message | `site` and `profile` |
| Portrait | Add the photo to `src/content/assets`, set `profile.portrait: 'me.jpg'`. Until then, About shows the Giza pyramids |
| Add a project | Add an entry to `projects` with a unique `id` |
| Cover or screenshot | Add the image to `src/content/assets`, set `cover: 'name.png'` or `screenshots: [{ src: 'shot.png', alt: '...' }]`. A project without screenshots simply has no such section |
| Jobs, studies, awards | `career`, dates as `YYYY-MM`, no `end` means current |
| Skills | `skillGroups`, `featuredSkill` |
| CV file | Replace `public/cv/Amr_Abdeltawab.pdf`, or add a file and set `resume.file` |
| CV hosted elsewhere | `file: 'https://drive.google.com/file/d/your-id/view'` |
| CV preview on screen | One image per page in `src/content/assets`, listed in `resume.pages` (update it with the CV) |
| Hide LinkedIn or GitHub | Delete `contact.linkedin` or `contact.github` |
| No CV | `resume: null` |

A local CV gets Open and Download keys, and has the shareable address `/cv/your-file.pdf`. A remote one gets a single "Open CV" key, because browsers do not download across sites.

`npm run dev` warns in the browser console about missing files, duplicate ids and bad dates.

## Run it

```bash
npm ci
npm run dev        # local development
npm run lint
npm run typecheck
npm run build      # type-checks, then writes dist/
npm run preview    # serves the production build
```

## Deploy

### Vercel

The live site runs here. Import the repository in Vercel, with build command `npm run build` and output directory `dist`.

### Oracle Cloud VPS (Docker)

One Caddy container serves the site and, given a domain, gets and renews HTTPS certificates. These steps assume an Ubuntu image.

1. Install Docker on the server, then log in again:

   ```bash
   curl -fsSL https://get.docker.com | sudo sh
   sudo usermod -aG docker $USER
   ```

2. On the 1 GB AMD shape, add swap first, because the build may run out of memory:

   ```bash
   sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
   sudo mkswap /swapfile && sudo swapon /swapfile
   echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
   ```

3. Get the project:

   ```bash
   git clone https://github.com/amr-abdeltawab-ahmed/amr-os.git
   ```

4. For HTTPS, point a DNS A record at the server, then set the domain. Skip this to serve plain HTTP by IP.

   ```bash
   cd amr-os && cp .env.example .env
   nano .env    # SITE_ADDRESS=<your-domain>
   ```

5. Start it:

   ```bash
   docker compose up -d --build
   docker compose ps    # should say healthy
   ```

6. Open TCP 80 and 443: in the Oracle console, add ingress rules (source `0.0.0.0/0`) to the subnet's security list or the instance's network security group. Docker normally opens published ports on the instance itself. If the site is still unreachable, check the instance firewall, which Oracle's Ubuntu images set up restrictively:

   ```bash
   sudo iptables -I INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT
   sudo netfilter-persistent save
   ```

To update, run `git pull`, then `docker compose up -d --build`.

### Cloudflare Pages

Build command `npm run build`, output directory `dist`. `public/_headers` sets the headers there; `Caddyfile` does the same for Docker.

## Keyboard

| Where | Keys |
| --- | --- |
| Start menu | Up, Down, Home, End move; Escape closes |
| Notifications | Escape closes |
| Window title bar (Tab to it) | Arrows move, Shift + arrows resize, Enter maximizes |
| Tabs | Left, Right |
| Terminal | Tab completes, Up and Down recall history, Ctrl + L clears |

## Where things live

```
src/
  content/      Your content and its images
  apps/         One file per application. Apps know nothing about windows.
  components/os Desktop, windows, taskbar, Start menu, notifications, phone shell
  components/ui Shared controls
  simple/       The simple view, written to HTML at build time from the same content
  data/         App list, wallpapers and accents
  store/        Zustand stores: windows, preferences, notifications
  lib/          Pure helpers
  index.css     Design tokens and the few shared component classes
index.html      The desktop page
simple/         The simple page. The folder name gives it the address /simple/
public/         Served as is: favicon, CV, headers
```

## Good to know

- `/#projects` opens straight into an app. Any app id works.
- The contact form has no server. It prepares a draft and hands it to the visitor's mail app.
- The terminal is a simulation. Nothing is executed.

## License

[MIT](LICENSE) for the code. My CV and personal texts are not included: see [src/content/LICENSE.md](src/content/LICENSE.md).
