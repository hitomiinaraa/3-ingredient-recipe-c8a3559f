// The luxury here is patience, not shopping: leaving the gnocchi alone
// builds the crisp shell, and the same butter then turns nut-brown.
// Parmesan goes in off the heat so it melts into a glossy coating
// instead of clumping, which keeps the whole pan tasting rich.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sear 500g potato gnocchi in 70g butter 4 min untouched till amber-crisp, swirl butter nut-brown, toss with 40g grated Parmesan off heat; serve sizzling hot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
// Dusk in a small kitchen, and the table waiting patiently for whoever comes home hungry.
