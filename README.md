# Rafael Rosolem — Personal Academic Website

Associate Professor in Water and Climate, University of Bristol.

Built with [Jekyll](https://jekyllrb.com/) and hosted on [GitHub Pages](https://pages.github.com/).

## Local Development

```bash
# Install dependencies
bundle install

# Serve locally
bundle exec jekyll serve
```

Then open [http://localhost:4000](http://localhost:4000).

## Structure

```
├── _config.yml          # Site configuration
├── _layouts/            # Page templates
├── _includes/           # Header, footer partials
├── _research/           # Research theme pages (collection)
├── assets/
│   ├── css/style.css    # Main stylesheet
│   ├── js/site.js       # Publication filtering
│   └── images/          # Headshot, field photos
├── index.md             # Homepage
├── about.md             # Biography, roles, teaching, CV
├── research.md          # Research themes index
├── publications.md      # Publication list with filtering
├── software.md          # Open-source tools
├── opportunities.md     # PhD/postdoc information
└── contact.md           # Contact details and profiles
```

## Adding Content

- **New publication:** Add an entry to the publications page (or regenerate from BibTeX).
- **Update highlights:** Edit the `highlights` list in `index.md` front matter.
- **New research project:** Add to the relevant `_research/*.md` file's front matter.
- **New PhD student:** Add to `opportunities.md`.

## License

Content © Rafael Rosolem. Site code is MIT licensed.
