import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case
// Target: BTC/USD at 21:00 WIB (14:00 UTC), 5 December 2026.
// Data at build time (4 Dec 2026 ~10:07 WIB, CoinGecko): BTC $52,048,
// -12.2% in 24h, after six daily closes pinned near $59,900 ($58,890-$59,963).
// The call: one more leg down to the $51,400 shelf; wrong if $54,000 reclaims first.
const ENTRY =
  "BTC $51,400 at 21:00 WIB, 5 Dec 2026. Six days pinned near $59,900 broke in one -12.2% flush to $52,048; breakdown momentum plus liquidation cascade carries one more leg to the $51,400 shelf. Wrong if dip-buyers reclaim $54,000 first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
