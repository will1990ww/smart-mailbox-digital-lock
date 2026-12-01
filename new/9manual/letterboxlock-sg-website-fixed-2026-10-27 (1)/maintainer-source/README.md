# Maintainer source (not needed to deploy)

These files show exactly how `dist/` was produced from the original bundle, for a developer's reference.

- `build.py` applies every fix to the original `dist.zip` bundle, with counted replacements, and rebuilds the sitemap and the 14 Chinese pages. Paths at the top of the file point to the folders used during the build; adjust them before reusing it.
- `src/` holds the shared script source that generates `assets/js/site.js` and `site.zh.js`.
- `zh_translations/` holds the validated Chinese text for the 14 new pages (one JSON file per page).
- `translate_zh.py` is the translation and validation script.
- `test_site.py` is the browser regression suite (46 checks). Run it against a local server: `python3 test_site.py http://127.0.0.1:8000`
- `build_report.json` and `test_results.json` are the outputs of the final build and test run.
