// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sauvage-inspired (original, not Dior's formula) — 20 g, 15% EDP.
Concentrate (0.01 g scale; 10.00 g): bergamot FCF oil 2.80 g; lavender oil 1.60 g; Sichuan pepper oil 0.25 g; star anise oil 0.15 g; ambroxan 10% in DPG 4.20 g; vanillin 10% in DPG 1.00 g. Bergamot: bright opening; pepper: tingle; lavender/anise: clean spicy heart; ambroxan: dry mineral base; vanilla softens edges.
Mix base first in glass: ambroxan + vanillin, then lavender, anise, pepper, bergamot last; swirl 2 min. Add 3.00 g concentrate + 17.00 g perfumer's alcohol (95% ethanol) to an amber spray bottle; cap, shake gently.
Macerate sealed, cool/dark, 14 days, swirling daily week one. If cloudy, chill overnight, coffee-filter, rest 48 h.
Safety: patch-test inside elbow, wait 24 h, stop if irritated. Alcohol is flammable: no flames/sparks. Ventilate; gloves/eye protection; never ingest; keep from children; label date/ingredients; store upright, cool/dark; obey supplier IFRA/skin limits.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
