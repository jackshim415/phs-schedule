export function course(
  name: string,
  shortName: string,
  {
    ap = name.startsWith("AP "),
    honors = /\bHonors\b/.test(name),
    weighted = ap || honors,
  }: { ap?: boolean; honors?: boolean; weighted?: boolean } = {},
) {
  return { name, shortName, weighted, honors, ap };
}
