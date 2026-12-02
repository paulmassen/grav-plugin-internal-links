# 1.1.1
## 2026-12-02

1. [](#bugfix)
    * Use a plain English plugin description in `blueprints.yaml` instead of a translation key.

# 1.1.0
## 2026-11-29

1. [](#improved)
    * Use the `editorContext` provided by Admin2 2.2.18 to read the selection and content language, and return the link through `insertContent`. The focus check and the private CodeMirror lookup are removed.
    * Leave the link label selected after insertion with `select: { from, to }`.
    * Send the API token in the `X-API-Token` header, as some FastCGI hosts strip the `Authorization` header.
    * Remove the language-prefix endpoint and its second API request.
1. [](#bugfix)
    * Insert only the page route (for example `[text](/contact)`). Grav already adds the language prefix and the installation base folder, so links were doubled as `/fr/fr/contact` or `/sub/sub/contact`.
    * Escape back-to-back square brackets such as `[[x]]` in the link label.

# 1.0.0
## 2026-11-23

1. [](#new)
    * Add a searchable, paginated page picker to the Admin2 Markdown editor.
    * Create links from selected text or insert an empty link label.
    * Support English, French and Spanish in the plugin interface.
    * Request pages in the content language and use Grav's configured language prefix.
