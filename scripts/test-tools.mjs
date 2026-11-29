/**
 * Checks the arithmetic behind the free tools:  node scripts/test-tools.mjs
 * Needs Node 22.18 or newer (it reads the TypeScript file directly).
 */
import assert from 'node:assert/strict';
import { readNumber, show, netCarbs, glycemicLoad, glTier, percentDV, dvLevel, carbChoices, portionRows, DV } from '../src/lib/tools.ts';

let n = 0;
const eq = (a, b, msg) => { assert.deepEqual(a, b, msg); n++; };
const near = (a, b, msg) => { assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} vs ${b}`); n++; };

// Reading what people type
eq(readNumber(''), null, 'empty');
eq(readNumber('  '), null, 'spaces');
eq(readNumber('12'), 12);
eq(readNumber('12.5'), 12.5);
eq(readNumber('0,5'), 0.5, 'comma decimal');
eq(readNumber('.5'), 0.5);
near(readNumber('2/3'), 2 / 3, '2/3');
eq(readNumber('1 1/2'), 1.5);
eq(readNumber('½'), 0.5);
eq(readNumber('1½'), 1.5);
near(readNumber('⅔'), 2 / 3, 'vulgar 2/3');
assert.ok(Number.isNaN(readNumber('abc'))); n++;
assert.ok(Number.isNaN(readNumber('-3'))); n++;
assert.ok(Number.isNaN(readNumber('1/0'))); n++;
assert.ok(Number.isNaN(readNumber('12g'))); n++;

// Display
eq(show(33), '33'); eq(show(33.04), '33'); eq(show(33.46), '33.5'); eq(show(0.6667, 2), '0.67');

// Net carbs
eq(netCarbs(37, 4), 33); eq(netCarbs(5, 9), 0);

// Glycemic load and tiers: 10 or less Low, 11 to 19 Medium, 20 or more High
eq(glycemicLoad(55, 27), 15); eq(glTier(15), 'Medium');
eq(glTier(10), 'Low'); eq(glTier(11), 'Medium'); eq(glTier(19), 'Medium'); eq(glTier(20), 'High'); eq(glTier(0), 'Low');
eq(glycemicLoad(50, 20.8), 10); // 10.4 rounds down to Low
eq(glycemicLoad(72, 6), 4);

// % Daily Value against the FDA sample label (fiber 4 g = 14%, added sugars 10 g = 20%, sodium 160 mg = 7%, sat fat 1 g = 5%)
eq(percentDV(4, DV.fiber), 14); eq(percentDV(10, DV.addedSugars), 20); eq(percentDV(160, DV.sodium), 7); eq(percentDV(1, DV.satFat), 5);
eq(dvLevel(5), 'low'); eq(dvLevel(6), 'between'); eq(dvLevel(19), 'between'); eq(dvLevel(20), 'high');

// Carb choices to the nearest half
eq(carbChoices(15), '1'); eq(carbChoices(37), '2½'); eq(carbChoices(33), '2'); eq(carbChoices(7), '½'); eq(carbChoices(2), '0'); eq(carbChoices(45), '3');

// Portions: label says 2/3 cup = 37 g carbs, 4 g fiber
const rows = portionRows(2 / 3, 'cup', 37, 4);
const row = (label) => rows.find((r) => r.label === label);
near(row('1 cup').total, 55.5, '1 cup');
near(row('⅓ cup').total, 18.5, '1/3 cup');
near(row('¼ cup').total, 13.875, '1/4 cup');
near(row('1 tablespoon').total, 37 / (32 / 3), '1 tbsp');
near(row('1 cup').net, 49.5, '1 cup net');
eq(row('⅔ cup').isLabel, true); near(row('⅔ cup').total, 37, 'label row');
eq(rows.filter((r) => r.nearChoice).map((r) => r.label), ['¼ cup']);
eq(rows.filter((r) => r.isLabel).length, 1);

// Tablespoons: 2 tbsp = 7 g
const t = portionRows(2, 'tbsp', 7, null);
near(t.find((r) => r.label === '1 teaspoon').total, 7 / 6, '1 tsp');
near(t.find((r) => r.label === '¼ cup').total, 14, '1/4 cup from tbsp');
eq(t.find((r) => r.label === '2 tablespoons').isLabel, true);
eq(t[0].net, null);

// Pieces: 3 pieces = 21 g
const p = portionRows(3, 'piece', 21, 3);
near(p.find((r) => r.label === '1 piece').total, 7, '1 piece');
near(p.find((r) => r.label === '2 pieces').net, 12, '2 pieces net');
eq(p.filter((r) => r.nearChoice).map((r) => r.label), ['2 pieces']);

// Zero carbs: nothing is marked
eq(portionRows(1, 'cup', 0, null).some((r) => r.nearChoice), false);

console.log(`tools: ${n} checks passed`);
