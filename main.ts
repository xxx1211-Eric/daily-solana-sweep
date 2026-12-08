// The 07:00 Solana Sweep — entry for make.fun "The Daily Solana Research Formula"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "THE 07:00 SOLANA SWEEP\n1 Health: Helius priority fees + Solana status. Fees >5x 7d median or status down = INFRA alert, stop.\n2 Regime: Pyth SOL/BTC 24h, realized vol, Drift funding -> RISK-ON/NEUTRAL/OFF; thresholds scale by regime.\n3 Flows: stablecoin mint/burn, Wormhole/deBridge inflow, top-50 wallets >$250k (Helius), new pools >$500k TVL (Raydium/Orca), unlocks >1% in 72h.\nAlert only if TWO families agree AND |z|>2.5 vs 30d, or >3% in 1h on 2x volume. Each alert: evidence + invalidation. P1 Telegram now; P2 07:30 digest max 5; dedupe 12h. Log outcomes, weekly re-score.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { encoding: "utf8", mode: 0o644 });
