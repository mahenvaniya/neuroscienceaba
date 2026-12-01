# Neuroscience ABA website

A responsive, multi-page static website built from the supplied Neuroscience ABA preview. It is designed to deploy to `https://neuroscienceaba.com/` and includes a dedicated `/book/` page.

## Pages included

- `/` — Home / main landing page
- `/services/` — ABA therapy, parent training, communication goals
- `/about/` — About and owner introduction
- `/contact/` — Contact details and inquiry form
- `/book/` — Dedicated booking and intake landing page
- `/privacy/` — Starter privacy notice
- `/medical-disclaimer/` — Medical disclaimer

## Important: verify before launch

Business contact details have been updated per owner confirmation: +1 (401) 919-7694, mvaniya@instructor.post.edu, and https://calendar.google.com/calendar/u/0/r.

Open `assets/config.js` and review:

```js
window.SITE_CONFIG = {
  businessName: "Neuroscience ABA",
  location: "Plainsboro, NJ",
  phoneDisplay: "+1 (401) 919-7694",
  phoneHref: "+14019197694",
  contactEmail: "mvaniya@instructor.post.edu",
  bookingUrl: "https://calendar.google.com/calendar/u/0/r",
  canonicalUrl: "https://neuroscienceaba.com"
};
```

### How the inquiry form works

This is a static site. The inquiry form validates fields in the browser and opens the visitor's default email application with a prepared message. It does not store form data or send it automatically. The configured `contactEmail` is used to open the visitor’s default email application with a prepared message. The form does not store submissions or send them automatically.

For a production healthcare website, consider replacing the email-app workflow with a secure, access-controlled intake platform reviewed for applicable privacy and HIPAA requirements. Do not collect protected health information through the current basic form.

## Deploy to Cloudflare Pages

### Option A — Direct Upload

1. Extract the ZIP file.
2. In Cloudflare, open **Workers & Pages** → **Create** → **Pages** → **Upload assets** (wording can vary).
3. Upload the contents of the `neuroscience-aba-site` folder (the folder containing `index.html`, `assets/`, `book/`, etc.).
4. Deploy the project.
5. Open the Pages project → **Custom domains** and add `neuroscienceaba.com` and `www.neuroscienceaba.com` if both should resolve to the site.
6. Choose one canonical hostname (this project currently uses the non-www domain in canonical URLs) and configure the other hostname to redirect to it.
7. Verify `/`, `/book/`, `/services/`, `/about/`, and `/contact/` after DNS/SSL activation.

### Option B — Git integration

1. Put the extracted project files in a Git repository.
2. Create a Cloudflare Pages project connected to that repository.
3. Set the framework preset to **None** / **Static HTML**.
4. Leave the build command blank and set the build output directory to `/` (or the repository root, depending on the dashboard UI).
5. Deploy and add the custom domains.

## Local preview

You can preview the website with any static server. For example, from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Design and implementation notes

- Plain HTML, CSS, and JavaScript; no build step or package installation required.
- Mobile navigation, responsive layout, semantic sections, keyboard focus styles, and reduced-motion support.
- Uses a remote Unsplash image for the main hero. For a fully self-contained site, replace it with an image you own or are licensed to use and update the image URL in `index.html` and the Open Graph metadata.
- Google Fonts are loaded remotely; system fallbacks remain available.
- Privacy and medical disclaimer text are starter copy, not legal advice. Have the final language reviewed against actual business practices and applicable requirements.
- Review all claims, provider credentials, service availability, locations, insurance participation, and contact details for accuracy before publishing.
