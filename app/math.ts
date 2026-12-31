const examples = [
  [
    ["Phewa Lake", 3],
    ["Sarangkot", 10],
    ["Chitwan", 93],
  ],
  [
    ["Patan", 6],
    ["Bhaktapur", 14],
    ["Chitwan", 100],
  ],
  [
    ["Rapti River", 4],
    ["Sauraha", 12],
    ["Pokhara", 93],
  ],
] as const;
export function nearby(anchor: number, radius: number) {
  return examples[anchor]
    .map(([name, km]) => ({ name, km }))
    .filter((d) => d.km <= radius)
    .sort((a, b) => a.km - b.km)
    .slice(0, 18);
}
