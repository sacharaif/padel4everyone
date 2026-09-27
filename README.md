# Padel 4 Everyone — website rebuild

A from-scratch static site for padel4everyone.co.uk, replacing the old
WordPress theme. Plain HTML/CSS/JS — no build step, no dependencies to
install, drop it straight into hosting.

## What's here

```
index.html      Home
venues.html     Central Park (live) + East London (coming soon)
coaching.html   Coaching & community (leagues, socials, group bookings)
news.html       News (Playtomic partnership, Frankie Langham visit, launch)
faqs.html       Full FAQ, same categories as the old site
contact.html    Contact form + email/Instagram/address/hours
privacy.html    Placeholder — see note below
cookies.html    Placeholder — see note below
css/styles.css  All styling, one file
js/main.js      Mobile nav toggle + contact form UX only
assets/img/     Logo crops + favicons generated from your crest artwork
```

Content was pulled from the live padel4everyone.co.uk (home, contact, FAQs,
the Central Park venue page, the three news posts) plus the Playtomic and
Playskan listings for court count, address and opening hours, so the facts
should already match what's live. Worth a once-over before it goes public,
especially pricing and hours, since those can move.

## Previewing it

No server needed — just open `index.html` in a browser. Everything is
relative paths, so it also works if you drag the whole folder onto Netlify
or Vercel for a quick preview link before it goes live.

## Deploying to GitHub Pages

Same pattern as JR Sash Solutions:

1. Push this folder's contents to the repo root (or a `docs/` folder if
   you'd rather keep it separate).
2. In the repo's Settings → Pages, point Pages at that branch/folder.
3. Add a `CNAME` file containing `padel4everyone.co.uk` if you're keeping
   the existing domain, and point its DNS at GitHub Pages.

## Things that need your input before launch

- **Contact form.** No backend needed — "Email us" opens the visitor's own
  email app with their details filled in, and "WhatsApp us" does the same
  via WhatsApp. To switch on the WhatsApp button, open `js/main.js` and set
  `WHATSAPP_NUMBER` to your business number in international format with no
  `+` or spaces (e.g. `'447123456789'`) — until then it just points people
  to email instead.
- **Privacy & cookies pages.** These are structural placeholders with
  section headings only — I didn't write actual legal copy since that
  needs to match what you're really collecting (Playtomic, the contact
  form, any analytics you add) and ideally a proper review rather than
  invented boilerplate.
- **East London venue.** It's flagged "coming soon" everywhere. Once you
  have an address, court count and opening date, the venue card in
  `venues.html` and the teaser on `index.html` are the two spots to update.
- **Pricing.** The old site kept pricing inside the Playtomic app rather
  than on the page, so I've done the same rather than quote a number that
  might drift. If you'd rather show indicative pricing on-site, say the
  word and I'll add it.
- **Logo file.** I generated the header/footer crop and favicons from the
  JPEG you sent. If you get a vector or transparent-background version of
  the crest later, drop it in as `assets/img/logo.jpg` and
  `assets/img/logo-sm.jpg` (same filenames) and everything picks it up
  automatically.

## Design notes

Palette and type were pulled straight from your crest rather than a
generic sports-site look: racing green (`#123420`), brushed gold
(`#C9A227`), warm ivory — Fraunces for headings, Work Sans for everything
else. FAQ and news accordions use native `<details>/<summary>`, so they
work even with JavaScript disabled.
