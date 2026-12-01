# Privacy and cookies

This page explains what the simulator stores on your device and what, if anything, is sent to third parties.
It applies to the public build at <https://jossseluuu.github.io/openScope/> and to any copy built from this
repository.

## What the game stores on your device

The game saves your settings (options, last airport, tutorial state and similar) in your browser's
**local storage**. This data never leaves your device and is not a cookie. You can delete it at any time by
clearing the site data in your browser.

## Analytics (optional, only with your consent)

The game can use **Google Analytics 4** to learn which airports and features are used, so development time goes
where it matters. It is off by default:

- It only exists in a build when the person who deploys it sets a GA4 measurement ID (`GA_MEASUREMENT_ID`). A build
  without it never loads any Google script and never shows the cookie banner.
- When it exists, the game asks first with a banner. **Nothing is loaded until you press "Accept".** If you press
  "Reject", or close the page without answering, no Google script is loaded and no analytics cookie is set.
- Your choice is remembered in local storage (`openscope.cookieConsent`), so the banner does not ask again.

If you accept, Google Analytics sets its own cookies (`_ga` and `_ga_<ID>`, which last up to 2 years) and receives
usage events such as the airport loaded, the options changed or the links opened (the full list is in
[analytics events](../desarrollo/eventos.md)). Google Analytics 4 does not log or store IP addresses. The game
does not send your name, email or any text you type in the command bar.

### Changing your mind

Use **Cookie settings** in the game's menu bar at any time to accept or reject again. If you withdraw your
consent, the game stops loading Google Analytics from the next page load; you can also delete the `_ga` cookies
from your browser.

## Hosting

The public build is hosted on GitHub Pages. GitHub may keep technical logs (such as IP addresses) of the requests
it serves; see the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Contact

For any privacy question, open a private report through the repository's
[security advisories](https://github.com/jossseluuu/openScope/security/advisories/new) page, or an issue if the
question is not sensitive.
