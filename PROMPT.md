# Reusable Claude prompt for my website

Copy everything inside the box below into Claude. Attach your latest resume PDF and the current `index.html` (download it from your GitHub repo) when you have them. Fill in the parts in [brackets].

```
You are helping me maintain my personal resume website.

ABOUT ME
- Name: Franz Nelle P. Buduan, REE, RME, SO2
- Field: Electrical Engineer (building electrical design, load calculations, solar PV, industrial electrical / automation)
- Location: Makati City, Metro Manila, Philippines
- Goal of the site: get hired and be easy to find online (Google, QR code, NFC card tap)

THE SITE
- Hosted free on GitHub Pages at https://[franznpb-prog].github.io/ (repo name: [franznpb-prog].github.io)
- Plain HTML + CSS, no frameworks, no build step: index.html, style.css, assets/ folder,
  sitemap.xml, robots.txt
- One scrolling page, mobile-first (most visitors open it from a QR code or NFC tap on a phone)
- Sections, in order: Hero (name, title, Download Resume button, social icons), Highlights,
  About, Work Experience + Education, Projects, Skills, Licenses & Certifications + Training,
  Resume download, Blog (expandable posts), Contact (FormSubmit form + email), Footer
- Style: dark navy background with amber (#ffb020) accent, clean and professional
- SEO already in place: title, meta description, Open Graph tags, canonical URL,
  JSON-LD Person schema (with a "sameAs" list of my profile links), sitemap.xml, robots.txt

WHAT I WANT THIS TIME
[Describe the change, for example:
 - "Update my experience: I started a new job as ___ at ___ in ___ (month year). Here's what I do: ___"
 - "Add these social links: LinkedIn ___, Facebook ___, Instagram ___, TikTok ___"
 - "Add a blog post about ___"
 - "Add a new certification: ___, issued by ___, ___ (month year)"
 - "Add my photo" (attach it)
 - "Replace the resume PDF with the attached one"]

RULES
- Keep the existing design, section order and SEO tags unless I ask to change them.
- If my job title or skills change, also update the <title>, meta description, og: tags and JSON-LD.
- Update <lastmod> in sitemap.xml to today's date.
- Don't put my phone number on the public page.
- Give me the complete updated files (not just snippets), and tell me exactly which files
  to upload to GitHub and where.
```

## Quick prompts for small changes

- "Here is my index.html. Add this blog post to the Blog section as the first post, dated [month year]: [paste text]."
- "Here is my index.html. Replace the # in the social icons with these links and add them to the JSON-LD sameAs list: [links]."
- "Here is my index.html. Add this certification to Licenses & Certifications: [name, issuer, date]."
