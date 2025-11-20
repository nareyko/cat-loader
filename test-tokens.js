/**
 * Quick test script to verify design tokens functionality
 * Run with: node test-tokens.js
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read tokens.json
const tokensPath = join(__dirname, 'src', 'tokens.json');
const tokens = JSON.parse(readFileSync(tokensPath, 'utf-8'));

console.log('✅ Design Tokens Structure:');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`Version: ${tokens.version}`);
console.log(`Schema: ${tokens.$schema}`);
console.log('\n📦 Token Categories:');
console.log(`  - Colors: ${Object.keys(tokens['cat-loader'].color).length} categories`);
console.log(`  - Spacing: ${Object.keys(tokens['cat-loader'].spacing).length} values`);
console.log(`  - Radius: ${Object.keys(tokens['cat-loader'].radius).length} values`);
console.log(`  - Motion: ${Object.keys(tokens['cat-loader'].motion).length} categories`);
console.log(`  - Typography: ${Object.keys(tokens['cat-loader'].typography).length} categories`);

console.log('\n🎨 Sample Color Tokens:');
const furPrimary = tokens['cat-loader'].color.cat.fur.primary;
console.log(`  - Fur Primary (Light): ${furPrimary.light.$value}`);
console.log(`  - Fur Primary (Dark): ${furPrimary.dark.$value}`);

console.log('\n✅ All token files exist and are valid JSON');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

