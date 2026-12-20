// The scene modules animate server-rendered markup, so a missing node is a bug.
export function query(root: ParentNode, selector: string) {
  const node = root.querySelector<HTMLElement>(selector)
  if (!node) throw new Error(`Missing scene element ${selector}`)
  return node
}
