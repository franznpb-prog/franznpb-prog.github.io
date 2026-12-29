# Franz Nelle P. Buduan — personal website

Free personal resume site hosted on GitHub Pages at **https://franznpb-prog.github.io/**.
Home page plus one page per project, mobile-first, no build tools. Edit the files and push; the site updates in about a minute.

## Files

| File | What it is |
|---|---|
| `index.html` | Home page (opening, projects, About, Experience, Skills, Licenses, Contact) |
| `projects/<name>/index.html` | One case study per project. Remove every orange DRAFT note before publishing |
| `style.css` | Colors and layout. Gold is `--gold` at the top (Pantone 7407 C, #CBA052) |
| `assets/js/main.js` | Motion: circuit background, opening scene, scroll reveals |
| `assets/js/gsap.min.js`, `ScrollTrigger.min.js` | GSAP animation library (free), stored with the site so nothing extra is needed |
| `assets/Franz_Buduan_Resume.pdf` | The downloadable resume. Replace with a newer PDF using the same file name |
| `assets/og-image.png` | Preview image shown when the link is shared on Facebook, Messenger, LinkedIn, Viber |
| `assets/qr-code.png` | QR code that opens the site |
| `assets/favicon.svg` | Browser tab icon |
| `sitemap.xml`, `robots.txt` | Help Google find the page |

## 1. Publish on GitHub Pages (free)

1. Sign up at https://github.com (free). Your username becomes your address: `franznpb-prog.github.io`.
2. Click **+ → New repository**. Name it exactly `franznpb-prog.github.io` (your username, all lowercase). Set it to **Public**. Create it.
3. Click **Add file → Upload files**, drag in everything from this folder (including the `assets` folder and its `js` folder inside), then **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
5. Wait 1–2 minutes and open `https://franznpb-prog.github.io/`.

### Updating the site later
1. Open the repo → **Add file → Upload files**.
2. Drag in only the files you changed, keeping the same folders (for example `assets/js/main.js` goes inside `assets` → `js`). Files with the same name are replaced.
3. **Commit changes**, then watch the **Actions** tab: a green check means it's live (about 1 minute).
4. If you changed `style.css` or `main.js`, also raise the number in `index.html` (`style.css?v=3` → `?v=4`, `main.js?v=3` → `?v=4`) and upload `index.html` too, so browsers don't keep an old copy.
5. On your own browser, press **Ctrl + Shift + R** to see the new version.

### HTTPS check
**Settings → Pages** → tick **Enforce HTTPS** (it's on by default for `github.io`). Open `http://franznpb-prog.github.io/` and make sure it jumps to `https://` with a padlock.

## 2. Get found on Google (free)

The page already has: a descriptive title, meta description, social preview tags, a canonical URL, Person structured data (JSON-LD), `sitemap.xml` and `robots.txt`.

1. Open https://search.google.com/search-console and sign in with Google.
2. **Add property → URL prefix** → enter `https://franznpb-prog.github.io/`.
3. Choose **HTML tag** verification. Google shows a line like `<meta name="google-site-verification" content="abc123...">`. Paste that line inside `<head>` in `index.html` (right under the `<meta name="robots">` line), commit, wait a minute, then click **Verify**.
4. In Search Console open **Sitemaps**, type `sitemap.xml`, Submit.
5. Open **URL inspection**, paste your homepage URL, click **Request indexing**.
6. Indexing usually takes a few days to a few weeks. Searching your full name `Franz Nelle Buduan` is the fastest thing to rank for.

Things that speed it up:
- Put the site link in your LinkedIn (Contact info → Website), Facebook bio, Instagram bio, GitHub profile, and email signature. Each link from a profile Google already knows helps.
- Add your profile links to the `"sameAs": []` list in `index.html` (they tell Google these accounts are the same person).
- Add a real photo (`assets/photo.jpg`) and update the page now and then. Fresh content gets re-crawled.

## 3. Contact form

The form uses FormSubmit (free, no account). The **first** time anyone submits it, FormSubmit emails `buduanfnp@gmail.com` a confirmation link. Click it once and every later message arrives in your inbox. Send yourself a test message right after publishing.

## 4. QR code

`assets/qr-code.png` opens the site. Use it on your printed resume, ID lanyard, or business card. Print it at least 2 cm × 2 cm and test it with your phone camera before printing many.

## 5. NFC card (tap-to-open)

**What to buy:** a blank **NTAG215** or **NTAG216** NFC card (credit-card size, PVC, 13.56 MHz). NTAG213 also works, because a website link needs well under 100 bytes. Search Shopee or Lazada for `NTAG215 NFC card blank` or `NTAG216 NFC card`. Packs of 5–10 are cheapest per card. You can also search `custom printed NFC business card` if you want your name and the QR code printed on it.

Tips:
- Pick sellers with many ratings and reviews that mention "works with NFC Tools".
- Avoid cards labeled for "access control 125kHz" or "Mifare Classic 1K"; those don't open links on iPhones.
- If you'll stick it on a phone case with metal or a magnet, buy an **anti-metal** NFC sticker instead.

**How to write your link (free NFC Tools app, Android or iPhone XS and newer):**
1. Install **NFC Tools** (by wakdev) from Play Store / App Store. Turn on NFC on Android.
2. Open **Write → Add a record → URL / URI**, type `https://franznpb-prog.github.io/`, tap OK.
3. Tap **Write**, then hold the card flat against the back of your phone (top area on iPhone) until it says success.
4. Test it: lock and unlock your phone, tap the card, and the site should open.
5. Optional: **Other → Lock tag** makes it permanent so nobody can overwrite it. Only do this after testing, because it can't be undone.

## 6. Maintenance checklist

| When | What to do |
|---|---|
| New job, skill or certificate | Edit the matching section in `index.html`. If your title changes, also update `<title>`, the meta description, the `og:` tags and the JSON-LD. |
| New resume | Save it as `assets/Franz_Buduan_Resume.pdf` (same name) and upload. Remove your phone number first |
| New profile link | Add it to the links in the Contact section and to the `"sameAs"` list in the JSON-LD |
| Any change | Update `<lastmod>` in `sitemap.xml` to today's date (YYYY-MM-DD) |
| After every upload | Open the site on your phone, tap Download Resume, and check the menu |
| Every 3 months | Run https://pagespeed.web.dev/ on your site (aim for 90+ on mobile), send yourself a test message through the contact form, and check Search Console for errors |
| Once a year | Check your links still work (LinkedIn, GitHub, Blogger) and that your QR code and NFC card still open the site |
