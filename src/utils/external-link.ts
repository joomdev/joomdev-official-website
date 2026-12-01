export function externalLinkAttributes(href: string, enabled = true) {
  return enabled && /^https?:\/\//i.test(href)
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};
}
