# Sunrise Peaks website

A home page, a privacy policy and a "not found" page. No cookies, trackers or scripts.

1. Fill in `site.json`: `url` (the site's address), `email` (public contact), and later `itch`, `play` and `admobPublisherId` (`pub-…`).
2. Run `node build.mjs`. The finished site is in `dist/`. `node build.mjs --draft` builds it while details are missing.
3. Upload `dist/` to the host by drag and drop.

When `admobPublisherId` is set, the build adds `app-ads.txt`, which AdMob looks for at the root of the site.

**Keep the privacy policy true.** Update `src/privacy.html` and `policyDate` when the game starts to use data differently, for example with in-app purchases, analytics or an iPhone version.
