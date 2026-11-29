# Internal Links

Internal Links adds a page picker to the CodeMirror Markdown editor in Grav 2. It requires Admin2 2.2.18 or later and the API plugin 1.0.51 or later.

## Installation

Copy the `internal-links` folder into `user/plugins/`, then reload Admin2. The plugin is enabled by default. The user account must have `api.access` and `api.pages.read` permissions.

## Usage

Select text in the editor, click **Insert an internal link**, and choose a page. The selected text becomes the link label and stays selected after insertion. Without a selection, the plugin inserts an empty link and places the cursor between the brackets. Search results are paginated, with up to 50 pages per batch; the API configuration may impose a lower limit.

The plugin inserts only the page route, for example `[Contact](/contact)`. When the page is rendered, Grav adds the language prefix and the installation base folder to links that start with `/`.

The interface is available in English, French and Spanish. Other languages fall back to English. Reload Admin2 after changing the interface language to update the toolbar button and dialog title.

## Limitations

- The plugin relies on the `editorContext` that Admin2 2.2.18 and later passes to editor button modals. With an older Admin2, the picker shows a message and inserts nothing.
- On multilingual sites, pages are listed in the content language supplied by Admin2.
- Links use the route returned by the API. Custom or translated aliases, a multisite pages base or `system.pages.append_url_extension` may require manual adjustment. Unpublished or non-routable pages may not be accessible to visitors.
- Compatibility with other Markdown editors is not guaranteed.
