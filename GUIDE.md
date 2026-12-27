# JOJO Digital (Simple Version) — Student Guide

This folder (`jojo-simple`) is a clean, plain HTML, CSS, and JavaScript version of the JOJO Digital website. There are no frameworks, no GSAP, and no build tools.

---

## 1. What Each File Does

- **`index.html`** — Holds all the page structure and visible text (Navigation, Hero, Services, Work, How It Works, FAQ, Contact form, and Footer).
- **`style.css`** — Controls all colours, fonts, spacing, mobile/desktop grid layouts, button hover effects, and the scroll fade-in animation.
- **`script.js`** — Handles 5 simple tasks:
  1. Opening and closing the mobile menu.
  2. Clicking **Enquire** on a service card to select that service in the form.
  3. Checking the form fields and opening WhatsApp with the message filled in.
  4. Hiding the floating WhatsApp button when the enquiry form is on screen.
  5. Fading sections in as you scroll down.
- **`images/`** — Holds `hero-sky.jpg`, `cavern-bg.jpg`, and `og-preview.jpg`.

---

## 2. How to Change Things

### Change Text (Headings, FAQ, About)
1. Open `index.html`.
2. Find the section comment (for example, `<!-- 5. FAQ Section -->`).
3. Edit the text inside `<h1>`, `<h2>`, `<p>`, `<summary>`, or `<details>` and save.

### Change Colours or Fonts
1. Open `style.css`.
2. Look at the `:root` block at the very top (lines 4–16).
3. Change any hex colour (for example `--btn-hover: #2c6a73;`) or font name, and it updates the whole site automatically.

### Change Images
1. Put your new image file inside the `images/` folder (for example `images/my-photo.jpg`).
2. To change the Hero or Services background image, open `style.css` and replace `images/hero-sky.jpg` or `images/cavern-bg.jpg` in section `4. Hero & Services`.
3. To change a Work card image, open `index.html` and change the `src="images/..."` inside `<!-- 3. Work Section -->`.

### Add or Change Services
1. Open `index.html` and find `<!-- 2. Services Section -->`.
2. Copy one `<article class="card"> ... </article>` block, change the `<h3>` title, `<p>` text, and `data-service="Your Service Name"`.
3. Also add a matching `<option value="Your Service Name">Your Service Name</option>` inside `<select id="service">` in `<!-- 6. Contact & Enquiry Form Section -->`.

### Change the Phone Number or Email
1. **Phone / WhatsApp (`918248128329`):**
   - In `index.html`: update `https://wa.me/918248128329` and `tel:+918248128329` in the Contact section and `#wa-float`.
   - In `script.js`: update `https://wa.me/918248128329?text=` inside section `3. Enquiry Form Validation & WhatsApp Open`.
2. **Email (`srikumarm161@gmail.com`):**
   - In `index.html`: update `mailto:srikumarm161@gmail.com` and the visible email text in the Contact section.

---

## 3. How to Run Locally

Open a terminal in `c:\SK_STARK\PROGRAM'S\jojo-simple` and run:

```powershell
python -m http.server 8766
```

Then open `http://localhost:8766` in your browser.
