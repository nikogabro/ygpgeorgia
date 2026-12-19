# YGP Georgia website update — deployment notes

This package implements website improvement actions 2–6: homepage structure and messaging, an international-partner page, clearer opportunities and project information, bilingual SEO/resource pages, and privacy-conscious analytics/form handling.

## Before deploying

1. Upload the contents of this folder to the existing Netlify site and let the deploy finish.
2. In Netlify, confirm that these forms are detected after deployment:
   - `contact-ka`
   - `contact-en`
   - `promotional-subscriber-ka`
   - `promotional-subscriber-en`
   - `partner-enquiry-ka`
   - `partner-enquiry-en`
3. Submit a real test from each language/version, confirm the Netlify Forms submission appears in the dashboard, and verify the visitor receives the success message only when the server responds successfully.
4. The newsletter form stores subscription requests in Netlify Forms; it does not itself send email campaigns. Set up a suitable mailing-list provider or a documented, secure manual process before promising regular email delivery.
5. The GA4 integration is prepared but deliberately disabled. In `script.js`, replace the empty `GA_MEASUREMENT_ID` value with the organisation's real GA4 measurement ID only after:
   - the organisation creates/configures its GA4 property;
   - the privacy notice is reviewed and matches the actual data flows; and
   - the organisation is ready to use the optional analytics consent banner.
   Until then, no Google Analytics script is loaded and no GA events are sent.
6. Review `privacy.html` and `en/privacy.html` with the organisation's data-protection/legal adviser. Confirm the legal controller name, contact/address details, Netlify terms/configuration, any additional processors, retention periods, and process for handling data requests. The current text intentionally flags details that the organisation must confirm.
7. Confirm the 2026 dates and descriptions for BOLD, Plot Twist and the Erzurum Partnership Building Seminar against the original project records before publication.
8. Check that the public Quality Label record and partner profile links are still current.
9. Check the new hero/project photographs have appropriate consent for public website use and that any identifiable participants are happy for them to appear.
10. After deployment, submit `sitemap.xml` in Google Search Console and check the canonical domain is the intended live domain. The current URLs deliberately remain on `ygpgeorgia.netlify.app`; if you move to an organisation-owned domain, update canonical, hreflang, Open Graph, sitemap and `llms.txt` URLs together.

## Important items outside this update

- The donation/payment system was not part of actions 2–6. Do not promote donations while placeholder bank details remain in the site. A real payment provider and verified recipient details are required.
- The new partner and newsletter forms must be tested on the live Netlify deployment; local source checks cannot confirm Netlify's form detection or delivery.
- No GA4 property ID or mailing-list provider credentials were supplied, so neither external service is activated by this package.

## Technical checks performed

- All local HTML links resolve within the package.
- All local images, stylesheets and scripts referenced by HTML pages exist.
- The sitemap is valid XML and contains 20 bilingual URLs with matching `hreflang` alternates.
- `script.js` passes `node --check`.
- All content pages have one H1 heading; the legacy application page has been retained as a no-index closed-applications notice rather than an active personal-data collection form.
