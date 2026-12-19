# Sumit Khalasi — Portfolio

A responsive, multi-page personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. It uses no framework, build step, external font, analytics, or third-party script.

> **Before publishing:** replace the profile illustration, add only verified profile/resume links and personal details, and keep project cards marked as planned until the work is actually complete.

## Files

- `index.html` — homepage and interest areas
- `about.html` — introduction and learning roadmap
- `projects.html` — six clearly marked project concepts
- `contact.html` — client-side validation demo (does not send messages)
- `404.html` — not-found page for static hosts
- `css/` — shared design system, premium visual layer, responsive layout, and motion
- `js/` — theme, navigation, reveal effects, and form validation
- `assets/images/profile.jpg` — supplied profile photo
- `assets/images/profile-placeholder.svg` — simple favicon illustration

## Windows 11: install and run

1. **Install Visual Studio Code.** Download the Windows installer from [code.visualstudio.com](https://code.visualstudio.com/), run it, and select the option to add `code` to PATH if offered.
2. **Install Google Chrome.** Download Chrome from [google.com/chrome](https://www.google.com/chrome/), then run its installer.
3. **Open the project folder.** In VS Code, choose **File → Open Folder…** and select this portfolio folder. Or open PowerShell in this folder and run:

   ```powershell
   code .
   ```

4. **Preview the website.** You can open `index.html` in Chrome directly. For a local web server, open PowerShell in this folder and run:

   ```powershell
   py -m http.server 8000
   ```

   If `py` is not installed, install Python from [python.org](https://www.python.org/downloads/windows/) or use the VS Code Live Preview extension. Visit `http://localhost:8000` in Chrome. Stop the Python server with **Ctrl+C**.

## Personalize the portfolio

1. The supplied profile photo is saved as `assets/images/profile.jpg` and used on the homepage and About page. Replace it with another photo if needed, and keep the accessible `alt` text accurate.
2. Edit the introduction and location in the HTML pages. Add education, courses, and certifications only after verifying the names and dates.
3. Edit the planned project descriptions in `projects.html` as real work progresses. Add repository/demo links only after those URLs exist, and change a project status only when accurate.
4. Add a real CV as `assets/resume/Sumit-Khalasi-CV.pdf` if desired. The homepage resume button explains that the file is missing until a verified CV is added.
5. Add profile links only when the actual GitHub, LinkedIn, or other URLs are known. Do not publish private contact details unless intended.
6. The theme toggle saves only the display preference in local storage. It never saves form values or other sensitive information.

## Test checklist

- Open every page and follow all navigation links, project concept links, and the skip-to-content link.
- Toggle dark/light themes, reload, and confirm the selected theme remains. Try with browser storage disabled as well.
- On the contact page, test empty fields, invalid email, too-short values, valid values, and the honeypot. The form only validates locally; it does not transmit or store a message.
- Resize Chrome to phone, tablet, and desktop widths. Check the mobile menu with both mouse and keyboard (Enter/Space, then Escape).
- In Chrome DevTools (**F12**), inspect Console and Network for errors, enable device emulation, and try the **Emulate CSS media feature prefers-reduced-motion** setting.
- Use Lighthouse in DevTools to review accessibility, best practices, SEO, and performance. Replace the placeholder image and re-check image dimensions and loading.

## Contact form integration

The form deliberately has no success-shaped email claim and no sending endpoint. To receive messages, connect it to a trusted form provider or implement a server endpoint with HTTPS, server-side validation, rate limiting, spam protection, and safe handling of personal data. Keep API secrets on the server; never put credentials in frontend JavaScript. Verify the provider's privacy and retention practices before use.

## Publish with GitHub Pages

1. Create a GitHub account if needed, then create a new public repository for the site.
2. In PowerShell, from this project folder, configure Git if necessary and publish:

   ```powershell
   git init
   git add .
   git commit -m "Create personal portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Replace the uppercase placeholders with your real repository details. Do not upload secrets or private documents.
3. On GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Wait for the published URL shown there.
4. Visit the deployed homepage and test all pages and assets. This site uses relative asset paths, suitable for a project subpath.

## Publish with Netlify

Sign in to Netlify, choose **Add new site → Import an existing project**, connect the repository, and deploy with no build command and the repository root as the publish directory. Alternatively, use Netlify Drop to upload the project folder. Verify the deployed pages and links.

## Search and security notes

- The pages have titles, descriptions, Open Graph basics, semantic landmarks, and a custom 404 page. Add your canonical production domain and a generated `sitemap.xml` after choosing the final URL. Then add its full URL to `robots.txt`.
- Configure a Content Security Policy and other security headers at the hosting layer after reviewing required sources. A strict CSP may need adjustments for inline SVG/icons or future integrations.
- Use HTTPS for the deployed site. No API keys, passwords, external data fetches, or analytics are included.
- Keep project claims, skill proficiency, education, credentials, and profile links factual and current.

## Recruiter-readiness checklist

- [ ] Replace the profile illustration with an appropriate photo.
- [ ] Add verified GitHub and LinkedIn links, if available.
- [ ] Add an accurate, accessible PDF resume, if available.
- [ ] Replace concepts with finished projects and working repository/demo links.
- [ ] Add only confirmed education, completed credentials, and real learning-stage statuses.
- [ ] Configure the contact form backend or clearly keep it labeled as a non-sending demo.
- [ ] Check the live site on mobile, keyboard navigation, reduced motion, and HTTPS.
