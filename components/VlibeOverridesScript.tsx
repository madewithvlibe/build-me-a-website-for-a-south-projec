import fs from 'fs/promises';
import path from 'path';

/**
 * Server Component that injects text/image overrides as an inline script
 * This runs before React hydration to prevent flash of original content
 */
export async function VlibeOverridesScript() {
  let overrides = {};

  try {
    const overridesPath = path.join(process.cwd(), 'lib', 'vlibe-edit-text-overrides.json');
    const data = await fs.readFile(overridesPath, 'utf8');
    overrides = JSON.parse(data);
  } catch {
    // File doesn't exist, no overrides to apply
  }

  // If no overrides, don't inject anything
  if (Object.keys(overrides).length === 0) {
    return null;
  }

  // Create inline script that applies overrides immediately
  const script = `
(function() {
  var overrides = ${JSON.stringify(overrides)};

  function applyOverrides() {
    for (var selector in overrides) {
      try {
        var element = document.querySelector(selector);
        if (!element) continue;

        var override = overrides[selector];
        if (override.type === 'text') {
          // Find text node or set textContent
          var textNode = null;
          for (var i = 0; i < element.childNodes.length; i++) {
            if (element.childNodes[i].nodeType === 3) {
              textNode = element.childNodes[i];
              break;
            }
          }
          if (textNode) {
            textNode.textContent = override.value;
          } else {
            element.textContent = override.value;
          }
        } else if (override.type === 'image') {
          if (element.tagName.toLowerCase() === 'img') {
            element.src = override.value;
          } else {
            element.style.backgroundImage = 'url(' + override.value + ')';
          }
        }
      } catch (e) {}
    }
  }

  // Apply immediately when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyOverrides);
  } else {
    applyOverrides();
  }

  // Also re-apply after a short delay to catch React hydration
  setTimeout(applyOverrides, 50);
  setTimeout(applyOverrides, 150);

  // Store for SDK to use
  window.__VLIBE_OVERRIDES__ = overrides;
})();
`;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
