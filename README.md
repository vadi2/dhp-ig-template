> This repository has moved to https://github.com/uzinfocom-org/dhp-ig-template.

# dhp-ig-template

package id = uz.dhp.template

The IG template for the Uzbekistan Digital Health Platform FHIR implementation guides ([UZ Core](https://dhp.uz/fhir/core) and [Integrations](https://dhp.uz/fhir/integrations)). It is a child of `fhir2.base.template` and adds the DHP theme and the pages' scripts, so the guides themselves carry no JavaScript:

- `dhp-theme.css`, `dhp-theme.js`, `dhp-theme-init.js` and the Onest and JetBrains Mono fonts (SIL Open Font License, `dhp-fonts-OFL.txt`): the look of the guides and the light/dark theme switch
- `ig-search.js`, `search-index*.json` and `includes/search-index-*.html`: the search page, over an index Jekyll builds from the guide's resources
- `dhp-copy.js`: copy buttons on code blocks
- `architecture-diagram.js`: the information panel of the UZ Core components diagram
- `forms-renderer.js`, `questionnaire-links.js`, `includes/questionnaire-anchors.html` and NLM LHC-Forms 43.0.0 (`lforms-*`, unchanged from NLM's release, under NLM's licence in `lforms-LICENSE.txt`): the Questionnaires page, which renders the guide's questionnaires as working forms
- `menu.html`: the target of the menu's dropdown headings, which sends readers to the home page
- `includes/fragment-css.html` and `includes/fragment-header.html`: fill in the base template's placeholders for child template CSS and header

The template has no ant scripts, transforms or `config.json`: it only adds content, includes and scripts to the base template.

## Using it

In the guide's `ig.ini`:

```
template = uz.dhp.template#current
```

The forms page loads `forms-renderer.js` with the guide's ImplementationGuide file and, to group the forms, the CodeSystem of the areas they belong to:

```html
<script src="forms-renderer.js" data-ig="ImplementationGuide-{{ site.data.fhir.igId | escape }}.json" data-area-cs="https://terminology.dhp.uz/fhir/integrations/CodeSystem/integration-area-cs"></script>
```

## The rules for trusted templates

The scripts follow the base template's [AUTHOR-RULES.md](https://github.com/HL7/ig-template-base2/blob/main/AUTHOR-RULES.md):

- No inline scripts and no `on...` attributes (rules 15 and 18): every script is a `.js` file in `content/` and sets up its own event listeners. The content security policy meta comes from the base template's page header (rule 18).
- Values that come from the guide are escaped in the includes (rule 14), and passed to scripts in escaped `data-` attributes.
- The scripts insert data from the guide as text (`textContent`, `createElement`), never as HTML (rule 21). The SVG icons are built with `createElementNS`. The search index is JSON written with `jsonify`, and the search page shows it as text.
- LHC-Forms renders questionnaire text as plain text: its `allowHTML` and `allowMarkdown` options, which would insert `rendering-xhtml` and `rendering-markdown` as HTML, are off by default and the forms page leaves them off.
- The scripts run under the policy the publisher sets on the ci-build, without `eval`.

## Releasing

Bump `version` in `package/package.json`, add the release to `package-list.json` and `CHANGELOG.md`. Every change to a `.js` file is reviewed against the rules above by another person and by AI before it is released (rule 23).
