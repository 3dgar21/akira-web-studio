# Akira Web Studio

This is the editable website source for Akira Web Studio, with the new transparent circuit-husky emblem and cyan/green brand palette.

## Run locally

1. Extract the ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Open index.html in your browser, or start a local server from this folder:

   python3 -m http.server 8000

   Visit http://localhost:8000.

No npm packages or build step are required.

## Edit the website

- index.html — page content, navigation, services, projects, solutions, FAQs, contact.
- styles.css — design, layout, fonts, responsive breakpoints, and the cyan/green branding.
- script.js — mobile navigation, package selection, and the inquiry email flow.
- assets/akira-husky.png — transparent PNG logo.
- assets/hero.webp — website concept illustration.

The site is static and uses relative asset paths. Keep index.html and the other files at the root of the deployed folder.

## Deploy

**GitHub and Vercel:** Create a GitHub repository, upload the contents of this folder, and commit them. Import the repository into Vercel. Choose a static site / Other framework configuration, with no build command and the folder containing index.html as the output. Deploy. Subsequent Git pushes can trigger deployments automatically.

**GitHub Pages:** Upload the contents to a GitHub repository. Under Settings > Pages, configure deployment from the main branch and root folder. Use the generated URL or configure a custom domain.

## Custom domain

Add akirawebstudio.com in the chosen hosting provider's domain settings, then follow that provider's displayed DNS instructions at the domain registrar. Do not remove any MX or existing email authentication records (SPF, DKIM, DMARC). DNS changes may take time to propagate. A custom domain must be registered and accessible to its owner.

## Before public launch

- Verify the contact email and business information.
- Replace illustrative project layouts with approved screenshots if available.
- Confirm portfolio permission before exposing client names and work to the public.
- The quote form opens the visitor's email app with a prefilled message. It is not a server-submitted email form. A hosted form backend can be integrated later.

The source is plain HTML, CSS, and JavaScript so you can modify it yourself or use any static hosting platform.
