export function generate(root?: string): {
  files: Map<string, string>
  index: { porId: Record<string, unknown>; porDestino: Record<string, string[]> }
}
