<!--
  Thanks for contributing! Pull requests go to the `develop` branch (main only receives verified releases).
  Fill in what applies and delete what does not. See CONTRIBUTING.md.
-->

## 1. Summary

<!-- What changes, in one or two sentences. -->

## 2. Motivation

<!-- Which problem it solves or which need it covers. -->

Closes #

## 3. Type of change

- [ ] 🐛 Bug fix
- [ ] ✨ New feature
- [ ] 🛬 New or updated airport
- [ ] 🤖 Bots
- [ ] ♻️ Refactor with no behaviour change
- [ ] ⚡ Performance
- [ ] 📚 Documentation
- [ ] 🧪 Tests
- [ ] 🔧 CI / tools / configuration

## 4. Changes

-
-

## 5. Technical notes

<!-- Relevant decisions and alternatives considered. -->

## 6. Checks

- [ ] `npm test` passes, with new or updated tests
- [ ] No new ESLint errors on the changed lines
- [ ] Airports: `npm run validate:assets` and `npm run test:headless` pass
- [ ] Engine or bots: `npm run test:bots` (results below)
- [ ] Documentation updated in **both** languages (`docs/en` and `docs/es`); `npm run docs:check` passes
- [ ] Entry in `CHANGELOG.md`
- [ ] New rules or constants: entry in the specification sheet

## 7. Bots

- [ ] This change does **not** affect the behaviour of the aircraft or the bots
- [ ] It changes the observation (`BotApi`, `featureEncoder.js`) or the actions (`actionSpace.js`): feature version bumped and Bot B flagged for retraining

If it affects the engine or the bots, results of the 30-episode protocol (seeds 4-9 × LEMD N, LEMD S, EDDM, LEMG, KLAX):

| Metric | Before | After |
|---|---|---|
| Total score | | |
| Landings | | |
| Separation losses | | |
| Tier 0 | | |

## 8. Screenshots

<!-- If the interface changes. -->

## 9. Before requesting a review

- [ ] The pull request targets `develop`
- [ ] No temporary files, credentials or personal data are included
- [ ] I reviewed my own diff
- [ ] I agree that my contribution is released under the project's license (Apache-2.0, see NOTICE)
