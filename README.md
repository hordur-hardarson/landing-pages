# landing-pages

Static pages hosted at <https://lp.heimkoma.app>.

| Folder | Page | Live |
|---|---|---|
| `s1h1gb/` | Húsafell guest handbook — English (primary) | <https://lp.heimkoma.app/s1h1gb/> |
| s1h1gb/is/ | Húsafell guest handbook — Icelandic | <https://lp.heimkoma.app/s1h1gb/is/> |
| `s1h2gb/` | Akureyri guest handbook — English (primary) | <https://lp.heimkoma.app/s1h2gb/> |
| s1h2gb/is/ | Akureyri guest handbook — Icelandic | <https://lp.heimkoma.app/s1h2gb/is/> |
| `thrif/` | Cleaning checklist and inspection | <https://lp.heimkoma.app/thrif/> |
| `gym/` | Bilingual workout guide | <https://lp.heimkoma.app/gym/> |
| `luxury-villa/` | Shared ownership for international buyers | <https://lp.heimkoma.app/luxury-villa/> |
| `brottfor/` | [Owner departure checklist](docs/brottfor.md) | <https://lp.heimkoma.app/brottfor/> |

## Publishing

[Deploy internal pages](.github/workflows/deploy.yml) runs on pushes to `main` except Markdown-only changes. A manual dispatch can publish the selected ref, so never use it for a preview. A pull request alone does not publish to the live server.

The workflow applies `.github/handbook-amenities.patch`, discovers **every non-hidden top-level directory with an index.html**, versions service workers, then rsyncs each directory with deletion enabled. It excludes DEPLOY.txt, .DS_Store and README.md. Everything else inside a page directory can become public. Keep tests, integration code and internal material outside these directories. No additional directory list or per-page deploy key is needed.

Check the workflow and the actual page after publication. Revert a bad content change on main to republish the previous content. Removing an entire folder stops updates to it and does not delete its server copy. Arrange separate removal if retiring a page.

## International enquiries and retired URLs

The standalone English landing page is `luxury-villa/`. The general enquiry uses the same contact form as the English home page. The page makes no tracking requests. Test with mocked requests only. Run `node tests/luxury-villa.cjs` with Chrome, playwright-core and axe-core against the server on port 8931.

After publishing the live pages, the workflow synchronizes only the routing rules from `.github/retired/` into the two retired directories, deleting the previous copies. The former `own_in_iceland/` URL redirects permanently to the English page, retaining campaign parameters. The `passport/` concept is offline (410). Never put working files or archives in these folders. Before restoring either page, remove its corresponding retirement checks and publish step in the same change.

## Owner departure

The owner checklist defaults to Icelandic. Direct links, review status, deployment checks and the email draft are in [the handoff](docs/brottfor.md). It works without authentication or a backend. The optional confirmation integration is disabled until the internal team approves and connects it.

## The guest handbooks

**These are offline-capable apps.** Each has a `sw.js` service worker that caches the page so
guests can read it without signal. HTML navigation checks the network first. Cached assets also need to update for returning visitors. The deployment stamps the current commit into the cache name on every publish, so
updates reach returning guests while offline use keeps working.

Nothing to do by hand — but **if you add an image you want available offline, add it to the
`ASSETS` list in that page's `sw.js` as well**. Images not listed still display normally when
there is signal.

`DEPLOY.txt` in each handbook describes the old manual upload process and no longer applies.
It is kept in the repository for reference but excluded from publishing, and removed from the
server, because it was publicly readable.

### Húsafell languages and consent

English remains at s1h1gb/ and the Icelandic edition is at s1h1gb/is/.
Both editions use the same language controls, shared checkout progress,
translated install prompts, and offline support as the Akureyri handbook.
Operational details, Wi-Fi credentials, links and existing QR images are kept
in sync. Icelandic photo annotations are HTML over the original images, so
equipment, controls, arrows and QR codes remain unchanged.

The s1h1gb/consent/ folder reuses the same approved Complianz setup described
below. Its configuration was checked against heimkoma.app on 2026-10-02.
Consent choices are shared between handbook pages on lp.heimkoma.app.
Analytics remains disabled; no tracking tags are installed.

### Akureyri languages and consent

English stays at the original s1h2gb/ address; Icelandic is at s1h2gb/is/.
Both pages have labelled flag links that preserve the current chapter. Their
checkout checklist uses the same saved progress. Both languages, manifests,
photos and consent assets are included in the offline cache.

Keep operational details, checklist IDs, contacts and Wi-Fi QR payloads aligned
when editing the two HTML files. The Icelandic overview labels are positioned
HTML over the original photo; the switch photo frames the control below its
English annotation, with the full instructions in the translated text above.

The s1h2gb/consent/ folder reuses Heimkoma's existing Complianz adapter and current
WordPress banner configuration (7.5.5, policy 36, banner 16, checked 2026-10-02).
Only the asset paths and display language are adapted. Cookie names, categories,
policy, expiry and host-only scope are preserved. Choices therefore carry between
these two pages; host-only WordPress choices cannot cross to lp.heimkoma.app.
The handbook has enableAnalytics set to false and installs no tracking tags.
Keep the vendor files and both translated banner templates aligned with the
approved WordPress setup when its policy or configuration changes.

## The cleaning checklist page

`thrif/` is a form the cleaning team fills in on a phone. Unlike the handbooks it has **no
service worker** — it should always be the current version, never a cached one, so the
deployment does not stamp a cache name into it.

The form posts to WordPress on heimkoma.app. No third-party form service is involved.

- **Submitting requires an access code.** The page is public; posting to it is not. Ask Rubel
  for the current code, and give it to the cleaning team directly rather than putting it on
  the page.
- Each submission is emailed to `thrif@heimkoma.app` **and** stored in WordPress, under
  **Þrifskýrslur** in wp-admin, so nothing depends on an inbox.
- Photos are re-encoded on the server and given generated filenames. Accepted formats are
  JPEG, PNG and WebP; a phone producing something else will have its photo rejected while the
  rest of the report still saves.

If you change the form, keep every field's `name` attribute as it is — those names are what
the server reads. Adding a field is fine; renaming one silently drops its value.

The existing staff form still depends on WordPress. Preserve its field names and access controls until the replacement has been verified. Track retirement in [issue #3](https://github.com/hordur-hardarson/landing-pages/issues/3). New owner services must work independently of WordPress.

## Credentials and deployment signal

Do not commit credentials. The workflow uses the restricted repository secret `LP_DEPLOY_KEY` and pins the host key. It publishes static page directories only. GitHub Pages and CNAME are not evidence that lp.heimkoma.app was updated. Check **Deploy internal pages** and the live URL.
