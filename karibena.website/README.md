# KARIBEÑA — Website Documentation

A cultural newsroom website for the African Diasporic, Caribbean, and Afro-Latino community.

---

## File Structure

```
karibena/
├── index.html              ← Homepage
├── about.html              ← About page
├── archive.html            ← Archive grid page
├── grants.html             ← Grants & Funding page
├── story-template.html     ← Reusable article template
├── stories.html            ← (copy story-template.html structure)
├── events.html             ← (copy about.html structure)
├── communities.html        ← (copy about.html structure)
├── css/
│   ├── main.css            ← Global styles, colors, header, footer
│   ├── about.css           ← About page styles
│   ├── archive.css         ← Archive page styles
│   ├── grants.css          ← Grants page styles
│   └── story.css           ← Story article styles
├── js/
│   ├── main.js             ← Navigation, scroll effects, newsletter
│   └── archive.js          ← Archive filter functionality
├── images/
│   └── (put your images here)
└── README.md               ← This file
```

---

## How to Add a New Story Page

1. **Duplicate** `story-template.html`
2. **Rename** the file, e.g. `stories/reading-dominican-story.html`
3. **Edit** the following in the new file:

```html
<!-- Page title (for browser tab and SEO) -->
<title>Story Title — KARIBEÑA</title>

<!-- Category badge -->
<span class="story-cat cat-pennsylvania">Pennsylvania</span>

<!-- Main headline -->
<h1 class="story-title">Your Story Title Here</h1>

<!-- Subtitle / deck -->
<p class="story-subtitle">A one or two sentence subtitle.</p>

<!-- Author, date, read time -->
<span class="story-author">By <strong>Author Name</strong></span>
<span class="story-date">Month Day, Year</span>
<span class="story-readtime">X min read</span>

<!-- Hero image: replace the placeholder div -->
<div class="story-hero-placeholder"> → <img src="../images/your-image.jpg" alt="description">

<!-- Body text: edit paragraphs in .story-body -->
<!-- Add h2 headings, pull quotes, and inline images as needed -->
```

4. **Update the Related Stories** section at the bottom with links to 3 other stories.

5. **Link from the homepage** in the `stories-strip` section or from `stories.html`.

---

## How to Change Colors

Open `css/main.css` and edit the CSS variables at the top:

```css
:root {
  --black:       #0e0d0b;   /* Dark backgrounds */
  --cream:       #f0ead8;   /* Light backgrounds */
  --orange:      #c94a1a;   /* Accent color */
  --green-deep:  #3a4a2c;   /* Green accent */
  --coral:       #c97b6a;   /* Soft red accent */
}
```

---

## How to Replace Placeholder Images

Every image placeholder is a `<div>` with a comment above it. To replace:

**Single image:**
```html
<!-- Before -->
<div class="hero-img-placeholder"></div>

<!-- After -->
<img src="images/hero-photo.jpg" alt="Describe the image here">
```

**Story card image:**
```html
<!-- Before -->
<div class="card-img-placeholder img-tone-1"></div>

<!-- After -->
<img src="images/story-cover.jpg" alt="Story description">
```

---

## How to Add an Archive Entry

Open `archive.html` and duplicate one `.archive-item` block:

```html
<div class="archive-item" data-type="photos">
  <div class="ai-img-wrap">
    <img src="images/archive/your-image.jpg" alt="description">
    <span class="ai-type-badge">Photos</span>
  </div>
  <div class="ai-body">
    <div class="ai-meta">
      <span class="ai-community">Community Name</span>
      <span class="ai-date">c. 1985</span>
    </div>
    <h3>Archive Item Title</h3>
    <p>Short description of what this archive item is.</p>
  </div>
</div>
```

**Available `data-type` values for filtering:**
- `photos` · `flyers` · `oral` · `menus` · `clubs` · `music` · `botanica` · `family` · `events`

---

## How to Add a Grant Target

Open `grants.html` and duplicate one `.grant-card` block:

```html
<div class="grant-card">
  <div class="gc-org">Foundation Name</div>
  <div class="gc-program">Program Name</div>
  <div class="gc-tags">
    <span>Tag 1</span>
    <span>Tag 2</span>
  </div>
  <p class="gc-notes">Brief description of the grant and alignment.</p>
  <!-- Status options: status-target | status-research | status-active -->
  <div class="gc-status status-target">Target</div>
</div>
```

---

## How to Add a Navigation Page

1. Copy any existing page (e.g., `about.html`)
2. Rename to your new page name (e.g., `communities.html`)
3. Change the `<title>` tag
4. Change the active nav link: `<a href="communities.html" class="active">Communities</a>`
5. Update the header and footer nav links in `index.html` and all other pages

---

## How to Publish

### Option A: Netlify (recommended, free)
1. Create a free account at netlify.com
2. Drag-and-drop the entire `karibena/` folder onto the Netlify dashboard
3. Your site is live. Get a custom domain at Settings > Domain Management.

### Option B: GitHub Pages (free)
1. Create a GitHub account and new repository named `karibena`
2. Upload all files to the repository
3. Go to Settings > Pages > Source: Deploy from `main` branch
4. Your site will be at `yourusername.github.io/karibena`

### Option C: Vercel (free)
1. Create an account at vercel.com
2. Connect your GitHub repository, or drag-and-drop files
3. Deploy

### Option D: Replit (free tier)
1. Create a Replit account
2. Create a new HTML/CSS/JS repl
3. Upload all files, making sure `index.html` is at root
4. Click Run to preview; use Replit hosting for public URL

---

## How to Add a Newsletter Integration

In `js/main.js`, find the newsletter section and replace the placeholder:

**For Mailchimp:**
```javascript
// Replace the alert with your Mailchimp embed form action
```

**For Buttondown or ConvertKit:**
Replace the form `action` attribute in `index.html`:
```html
<form class="nl-form" action="https://buttondown.email/api/emails/embed-subscribe/YOURLIST" method="post">
```

---

## Category Color Classes

Add these to any `.story-cat` or `.card-cat` span:

| Class | Color |
|-------|-------|
| `cat-pennsylvania` | Burnt orange |
| `cat-philadelphia` | Navy blue |
| `cat-scene` | Deep green |
| `cat-archive` | Dark red |
| `cat-dominican` | Charcoal |

To add a new category, add it to `css/main.css`:
```css
.cat-haitian { background: #5a3a7a; }
```

---

*KARIBEÑA — African Diasporic Cultural Newsroom*
*© 2025 KaribeÑO Media*
