The rich-text editor has two editing modes:

- **WYSIWYG** (What You See Is What You Get) is the default mode. Use the toolbar or keyboard shortcuts to apply formatting and see the result as you edit.
- **Markdown** mode lets you write or paste plain text with formatting symbols. For example, `# Getting Started` creates a heading, and `**Important**` displays as **Important**.

SkillTree saves descriptions and training responses as Markdown regardless of which mode you use. When readers view the saved content, SkillTree displays the formatted result. Emails composed in the dashboard use HTML for the email body.

## Keyboard Shortcuts

<Content path="/dashboard/user-guide/common/rte-features-table.md"/>

![Description Editor Image 1](../../../screenshots/admin/rich-text-editor-1.png)
![Description Editor Image 2](../../../screenshots/admin/rich-text-editor-2.png)
![Description Editor Image 3](../../../screenshots/admin/rich-text-editor-3.png)
![Description Editor Image 4](../../../screenshots/admin/rich-text-editor-4.png)
![Description Editor Image 5](../../../screenshots/admin/rich-text-editor-5.png)
![Description Editor Image 6](../../../screenshots/admin/rich-text-editor-6.png)

## Markdown

Use Markdown to type formatting directly or reuse content that is already written in Markdown:

1. Select **Markdown** to write or paste Markdown text.
2. Select **Preview** to see how the formatted content will look before you save it.

### Formatting and Layout

| Feature | Markdown to Type |
|---|---|
| Headings | Use `# Heading` for a level 1 heading through `###### Heading` for a level 6 heading. Add a space after the last `#`. |
| Paragraphs | Leave a blank line between paragraphs. Start a new line without leaving a blank line to insert a line break within a paragraph. |
| Bold | `**bold**` or `__bold__` |
| Italic | `*italic*` or `_italic_` |
| Bold and italic | `***bold and italic***` |
| Strikethrough | `~~crossed out~~` |
| Bulleted list | Start each item with `- `, `* `, or `+ `. Indent items to nest them. |
| Numbered list | Start items with `1. `, `2. `, and so on. |
| Checklist | Use `- [ ] To do` for an unchecked item or `- [x] Done` for a checked item. Readers can see which items are checked but cannot change them. |
| Blockquote | `> Quoted text` |
| Horizontal divider | Put `---`, `***`, or `___` on its own line, with a blank line before it. |
| Inline code | Put backticks around the text: `` `npm install` ``. |
| Emoji | Use a shortcode such as `:smile:`, `:rocket:`, or `:+1:`. Inside code, shortcodes are displayed as text. |
| Formatting Symbols as Text | Add a backslash before a formatting symbol to display it as text: `\*literal asterisks\*`. |

### Tables

Use a header row, a separator row, and one or more data rows. Colons in the separator row set alignment: `:---` for left, `:---:` for center, and `---:` for right.

```markdown
| Topic    | Status | Points |
| :------- | :----: | -----: |
| Markdown | Ready  |     10 |
```

### Links, Images, and Attachments

Use `[label](URL)` to add a link with a custom label. To make the URL itself clickable, put it in angle brackets. A URL typed on its own stays as plain text. Markdown links open in a new tab.

Use `![alt text](URL)` to insert an image. The alt text describes the image for readers who cannot see it.

```markdown
[SkillTree documentation](https://skilltreeplatform.dev)
<https://skilltreeplatform.dev>

![Diagram showing the training workflow](https://example.com/workflow.png)
```

If the field supports inserting images or attaching files, you can use the toolbar to insert an image or upload a file. Attached files appear as download links.

The SI Assistant prompt dialog displays only supported raster images embedded directly in the content. Its preview shows a placeholder for images hosted elsewhere.

### Code Blocks

Put three backticks on a separate line above and below the code. You can add a language name after the opening backticks. SkillTree displays the saved code block without language-specific syntax highlighting.

````markdown
```javascript
const points = 10;
```
````

### Markdown Limitations

- **Reference-style links and images are disabled.** Use `[label](URL)` and `![alt text](URL)` instead of `[label][id]` or `![alt][id]` with a separate `[id]: URL` definition.
- **Footnotes, definition lists, `[TOC]`, YAML front matter, LaTeX math, and Mermaid diagrams are not supported as formatting features.** A code block labeled `mermaid` displays the diagram source as code.
- **Switching between Markdown and WYSIWYG can change the Markdown text.** For example, the editor may remove line breaks written with two trailing spaces or a trailing backslash. Use a new line for a line break or a blank line for a new paragraph, and check **Preview** before saving.

::: tip Limited HTML Support
Use Markdown or the editor toolbar for formatting. SkillTree filters HTML, so only some HTML formatting is displayed, and switching to **WYSIWYG** can remove it. For example, `<u>underlined</u>` can display as underlined text in **Preview** and in saved content, but switching to **WYSIWYG** can remove the underline. To change text size, use the editor's **Font Size** control.
:::
