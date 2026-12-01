const allowedTags = new Set(['b', 'strong', 'i', 'em', 'u', 'ul', 'li', 'br', 'p', 'div'])

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function serializeNode(node) {
  if (node.nodeType === 3) {
    return escapeHtml(node.nodeValue || '')
  }

  if (node.nodeType !== 1) {
    return ''
  }

  const tagName = node.tagName.toLowerCase()
  const children = Array.from(node.childNodes, serializeNode).join('')

  if (!allowedTags.has(tagName)) {
    return children
  }

  return tagName === 'br' ? '<br>' : `<${tagName}>${children}</${tagName}>`
}

function extractText(node) {
  if (node.nodeType === 3) {
    return node.nodeValue || ''
  }

  if (node.nodeType !== 1) {
    return ''
  }

  const tagName = node.tagName.toLowerCase()
  if (tagName === 'br') {
    return ' '
  }

  const children = Array.from(node.childNodes, extractText).join('')
  return ['div', 'p', 'li'].includes(tagName) ? `${children} ` : children
}

export function sanitizeRichText(content) {
  if (!content) {
    return ''
  }

  const document = new DOMParser().parseFromString(String(content), 'text/html')
  return Array.from(document.body.childNodes, serializeNode).join('')
}

export function getRichTextText(content) {
  const safeHtml = sanitizeRichText(content)
  const document = new DOMParser().parseFromString(safeHtml, 'text/html')
  return Array.from(document.body.childNodes, extractText).join('')
}
