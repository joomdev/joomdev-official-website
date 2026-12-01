# Website Design Rules

- Start with the typography, color, spacing, and radius tokens in `src/styles/global.css`. Write page and section titles in Title Case in the markup. Keep brand casing such as WordPress and JoomDev.
- Put reusable layout and styling patterns in `src/styles/global.css`. Reuse an existing class or component before adding another. Use page styles for layouts and treatments specific to that page.
- Use the global anchor styles for text links. Set `--link-color` and `--link-hover-color` only when a section needs its own colors. Keep links free of underlines and northeast arrow icons, including links styled as buttons. Use text color for hover feedback on plain text links. Preserve the visible keyboard focus outline and use the shared button classes for calls to action.
