# kumar18tushar.github.io

Personal blog built with [Jekyll](https://jekyllrb.com) (originally based on the Carte Noire theme), hosted on GitHub Pages.

## Preview locally

Needs Ruby 3.x (`brew install ruby@3.3`; it is keg-only, so add it to your `PATH`).

```sh
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

## Layout

| Path | Contents |
|---|---|
| `_posts/` | Posts, named `YYYY-MM-DD-PROBLEM-site.md` |
| `pages/` | All posts, categories and search pages |
| `_layouts/`, `_includes/` | Templates and their reusable pieces |
| `_sass/` | Style partials, combined by `assets/css/style.scss` |
| `assets/` | CSS, JavaScript and favicons; third-party files are in `vendor/` |

A post's URL comes from its category, date and filename. If you change any of
those on a published post, set `permalink:` to the old URL.

## Profile photo

Add a square image named `profile.jpg` or `profile.png` to `assets/images/`
and it appears on the home page. Delete it to go back to text only.

## Deploy

The live site is built from the `master` branch: pushing to it publishes.
