// Kitchen Perfumery: an inspired-by Black Opium DIY perfume, grams per batch.
import { mkdirSync, writeFileSync } from 'node:fs';

const recipe = [
  'INSPIRED-BY BLACK OPIUM, ONE 30G BATCH (15% CONCENTRATE)',
  'Weigh into a clean glass bottle: 25.5g perfumer alcohol; 1.10g coffee absolute; 1.35g vanilla absolute; 0.50g patchouli oil; 0.50g cedarwood oil; 0.45g jasmine absolute; 0.30g orange blossom absolute; 0.20g pear fragrance oil; 0.10g pink pepper oil.',
  'Mix: add patchouli, cedar, coffee and vanilla to the alcohol first, swirl until dissolved; then jasmine and orange blossom; last pear and pink pepper. Cap and swirl 1 minute.',
  'Macerate: sealed, dark and cool 3-4 weeks, swirling gently every few days; coffee and vanilla deepen while the white flowers soften. Chill 2 hours, coffee-filter into a spray bottle, then cure 1 more week before judging it.',
  'Safety: patch-test one drop on the inner elbow, wait 24 hours, and stop if it itches or reddens. Check each supplier IFRA skin limit and use the lower amount if yours is stricter. Keep off broken skin and away from eyes, flames and children; do not ingest.',
].join('\n');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', recipe + '\n');
console.log('Perfume recipe written. Characters:', recipe.length);
