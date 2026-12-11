# Northstar Heating & Air: HVAC homepage

A one-page HVAC business website built with plain HTML, CSS and JavaScript. There is no build step: open `index.html` in a browser and it works.

## What's in this folder

```
hvac-website/
├── index.html        The homepage (all content, SEO tags and schema)
├── css/style.css     All colors, fonts and layout
├── js/main.js        Mobile menu, FAQ accordion, footer year
├── images/           Placeholder illustrations and the favicon
├── robots.txt        Tells search engines they may crawl the site
├── sitemap.xml       List of pages for Google Search Console
└── README.md         This guide
```

## Before it goes live: replace the placeholders

Everything below is sample content. Use your editor's Find and Replace (Ctrl+H or Cmd+Option+F in VS Code) across all files.

| Placeholder | Replace with | Where |
|---|---|---|
| `Northstar Heating & Air` | Real business name | index.html (many places) |
| `Springfield` and `TX` | Real city and state | index.html |
| `(123) 456-7890` | Real phone, as people read it | index.html |
| `+11234567890` and `+1-123-456-7890` | Real phone in `tel:` links and schema | index.html |
| `info@example.com` | Real email | index.html |
| `123 Main Street` and `00000` | Real street address and ZIP | index.html (footer and schema) |
| `https://www.example.com` | Real domain | index.html, robots.txt, sitemap.xml |
| Riverside, Oak Park, Lakewood, Fairview, Maple Grove, Hillcrest, Cedar Hills | Real nearby areas | index.html (area list, FAQ and schema) |
| `"latitude": 0.0, "longitude": 0.0` | Real map coordinates | index.html schema |
| `sameAs` links | Real Facebook page and Google Business Profile link | index.html schema |
| Social icon `href="#"` | Real profile links | index.html footer |
| Stat bar (4.9, 2,500+) | Real rating and job count, or remove | index.html |
| Sample reviews | Real customer reviews, then delete the "Sample reviews" note | index.html |
| Prices in the FAQ | The business's real price range | index.html (FAQ and FAQ schema) |

### Swap the images

The files in `images/` are drawn placeholders. Real photos of the team and real jobs build more trust and help local SEO.

1. Save your photo in `images/` (for example `hero.jpg`). Resize it to about 1600px wide and compress it (squoosh.app is free).
2. In `css/style.css`, change `../images/hero.svg` to `../images/hero.jpg`.
3. For the intro photo, change `images/about.svg` in `index.html` and update its `alt` text to describe the real photo.

### SEO notes

- One H1 names the business, the service and the city.
- The title and meta description are in the `<head>`. Keep the title under about 60 characters once you add the real name.
- Two schema blocks sit in the `<head>`: `HVACBusiness` (name, address, phone, hours, services) and `FAQPage`. If you edit an FAQ on the page, edit the same text in the FAQ schema.
- Keep the footer name, address and phone exactly the same as the Google Business Profile.
- No `aggregateRating` is in the schema on purpose. Only add one when it shows real reviews that appear on the page.
- Test the schema at search.google.com/test/rich-results after you go live.

### Connect the quote form

The Get a Free Quote form in the hero needs a form service, because GitHub Pages only shows pages and can't receive messages. Until it's connected, the form shows "This form is not connected yet" instead of sending.

1. Make a free account at formspree.io (the free plan covers a small number of messages a month).
2. Click **New Form**, name it, and set the email address where quote requests should go.
3. Formspree shows an endpoint like `https://formspree.io/f/abcdwxyz`. Copy the last part (`abcdwxyz`).
4. In `index.html`, find `YOUR_FORM_ID` and replace it with that code.
5. Upload or push the change, then send a test request from the live site. Formspree asks you to confirm the first one by email.

Each request arrives in that inbox with the name, business name, email, phone and note.

### Services are anchor links for now

Each service card and footer link jumps to a section on the same page, like `#ac-repair`. When you build real service pages later, change each `href="#ac-repair"` to the page's address, like `href="/ac-repair/"`, and add those pages to `sitemap.xml`.

---

# How to put this website on GitHub

GitHub stores your files online and keeps a history of every change. You need a free account at github.com first.

## Option A: the easy way (in your browser, no software)

1. Sign in at github.com.
2. Click the **+** at the top right, then **New repository**.
3. Type a **Repository name**, like `hvac-website`.
4. Choose **Public** or **Private**. Pick Public if you want the free GitHub Pages preview on a free account.
5. Leave "Add a README file" **unticked**, because this folder already has one.
6. Click **Create repository**.
7. On the next page, click the link **uploading an existing file**.
8. Unzip `hvac-website.zip` on your computer. Open the `hvac-website` folder, select **everything inside it** (index.html, css, js, images and the rest), and drag it all into the browser window.
   - Drag the files that are inside the folder, not the folder itself, so `index.html` ends up at the top level of the repo.
   - Folders keep their structure when you drag them in Chrome, Edge or Firefox.
9. Under **Commit changes**, type a short note like `First upload of homepage`.
10. Click **Commit changes**. Your files are now on GitHub.

To update a file later: open it on GitHub, click the pencil icon, edit, then click **Commit changes**. Or use **Add file > Upload files** again to replace files.

## Option B: the command line way (with git)

Use this once you're comfortable, because it makes future updates faster.

1. Install Git from git-scm.com. Check it worked by opening a terminal (Terminal on Mac, Git Bash on Windows) and typing:
   ```
   git --version
   ```
2. Tell Git who you are. You only do this once per computer:
   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
3. On github.com, create an empty repository (steps 1 to 6 from Option A). Copy its address from the page, like `https://github.com/YOUR-USERNAME/hvac-website.git`.
4. In the terminal, go into the website folder:
   ```
   cd path/to/hvac-website
   ```
5. Turn the folder into a Git project, save a first snapshot and send it to GitHub:
   ```
   git init
   git add .
   git commit -m "First upload of homepage"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/hvac-website.git
   git push -u origin main
   ```
   - `git init` starts tracking the folder.
   - `git add .` picks every file for the next snapshot.
   - `git commit -m "..."` saves the snapshot with a note.
   - `git branch -M main` names your main branch `main`.
   - `git remote add origin ...` links the folder to your GitHub repo.
   - `git push -u origin main` uploads it.
6. The first push asks you to sign in. A browser window usually opens for this. If it asks for a password in the terminal, GitHub wants a personal access token instead of your password (GitHub > Settings > Developer settings > Personal access tokens).

After that, every update is three commands:
```
git add .
git commit -m "Describe what you changed"
git push
```

## Free live preview with GitHub Pages

1. In your repository, click **Settings**.
2. In the left menu, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
5. Wait a minute or two, then refresh the page. GitHub shows your live address, like `https://YOUR-USERNAME.github.io/hvac-website/`.

A few things to know:

- GitHub Pages is free for public repositories. Private repositories need a paid GitHub plan for Pages.
- Every push to `main` updates the live site within a minute or two.
- You can connect the client's real domain later under **Settings > Pages > Custom domain**.
- Since this preview lives at a github.io address, you may want to add `<meta name="robots" content="noindex">` while it's only a preview, so Google doesn't index the sample content. Remove it when the real site launches on the real domain.
