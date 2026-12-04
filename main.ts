import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case.
// Target hour: BTC/USD at 21:00 WIB (14:00 UTC), 5 December 2026.
// Fresh data (4 Dec 2026 ~10:20 WIB, CoinGecko): BTC $52,209, -12.0% in 24h,
// after six daily closes pinned near $59,900 ($58,890-$59,963) and a flush
// low of $50,855. The call: one more leg down to the $51,400 shelf.
// Wrong if dip-buyers reclaim $54,000 first.
const ENTRY =
  "BTC $51,400 at 21:00 WIB, 5 Dec 2026. Six days pinned near $59,900 broke in one -12.0% flush to $52,209; breakdown momentum plus liquidation cascade carries one more leg to the $51,400 shelf. Wrong if dip-buyers reclaim $54,000 first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`entry: ${ENTRY.length} chars -> /output/entry.txt`);
