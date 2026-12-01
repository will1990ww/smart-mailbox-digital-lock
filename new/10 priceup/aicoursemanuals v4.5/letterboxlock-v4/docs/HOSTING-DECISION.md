# Hosting decision
| Option | Suitable? | Why |
|---|---|---|
| GitHub Pages | Not recommended | GitHub's limits page says Pages is not intended for or allowed to be used to run an online business or a site primarily directed at commercial transactions (docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). |
| Render | Removed | Needed a server and database for features this static site does not use. |
| **Cloudflare Workers static assets (chosen)** | Yes | Free plan; static requests free and unlimited; GitHub builds with preview URLs; real 301 redirects, security/cache headers, real 404. |
| Cloudflare Pages | Yes (fallback) | Same for a static site; allows a `www` CNAME from external DNS. |
| Netlify / Vercel | Not chosen | Vercel Hobby is meant for non-commercial use; Netlify's free plan uses credits and can pause a site. |
