# Eitan Salomon's Eilat Seaweed Lab – website

Static website for https://www.salomonseaweedlab.com, built with Jekyll and hosted on GitHub Pages.
Migrated from Wix in December 2026 (all text and images copied from the original site).

## Where things live

| What | File(s) |
|---|---|
| Lab news (one file per post) | `_posts/YYYY-MM-DD-title.md` |
| Publications (papers) | `_data/publications.yml` |
| Videos, press, reports | `_data/media.yml` |
| People | `_data/people.yml` |
| Research projects | `_research/*.md` |
| Picture gallery | `_data/gallery.yml` |
| Contact details, About text | `_data/site.yml` |
| Seaweed app page (live data from the app's Supabase) | `seaweed-app.html`, `assets/js/seaweed-app.js`, settings in `_data/app.yml` |
| Pictures | `assets/img/...` |
| Colours & design | `assets/css/style.css` |

Old Wix addresses (e.g. `/people`, `/post/new-phd-student`, `/projecto-1`) are kept, so existing links keep working.

## Editing without code
See [docs/HOW-TO-UPDATE.he.md](docs/HOW-TO-UPDATE.he.md) (Hebrew). Two options:
1. **Pages CMS** – visual editor at https://app.pagescms.org (configured in `.pages.yml`).
2. **GitHub website** – open a file, click the pencil, edit, "Commit changes".

## Local preview (optional)
```
gem install jekyll
jekyll serve
```
