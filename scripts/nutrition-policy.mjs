// Restrict refreshes to reviewed local identities and values. A different
// food form, data type, nutrient value or unit requires a fresh review.
import { isDeepStrictEqual } from 'node:util'
const reviewed = {
  "olive oil": {
    "display": "olive oil",
    "resolved": true,
    "fdcId": 2710186,
    "name": "Olive oil",
    "dataType": "Survey (FNDDS)",
    "per100g": {
      "protein_g": 0,
      "fat_g": 100,
      "carbs_g": 0,
      "kcal": 900,
      "sugar_g": 0,
      "fiber_g": 0,
      "calcium_mg": 1,
      "iron_mg": 0.56,
      "potassium_mg": 1,
      "sodium_mg": 2
    }
  },
  "honey": {
    "display": "honey",
    "resolved": true,
    "fdcId": 169640,
    "name": "Honey",
    "dataType": "SR Legacy",
    "per100g": {
      "protein_g": 0.3,
      "fiber_g": 0.2,
      "iron_mg": 0.42,
      "sodium_mg": 4,
      "fat_g": 0,
      "carbs_g": 82.4,
      "kcal": 304,
      "calcium_mg": 6,
      "potassium_mg": 52,
      "sugar_g": 82.1
    }
  }
}

// Generic catalog terms cannot identify a branded product or its serving.
export function publishable(key, row) {
  const withheld = { display: key, resolved: false, fdcId: null, name: null,
    dataType: null, per100g: {}, status: 'unavailable' }
  if (row?.resolved !== true || !Number.isSafeInteger(row.fdcId) || row.fdcId < 1 ||
      !Object.hasOwn(reviewed, key) || !isDeepStrictEqual(reviewed[key], row) ||
      !row.name || typeof row.display !== 'string' || row.display.toLowerCase().trim() !== key ||
      ['mint', 'turmeric', 'black pepper'].includes(key) ||
      [2157220, 2314174, 2157235].includes(row.fdcId)) return withheld
  const n = row.per100g
  if (!n || ![n.protein_g, n.fat_g, n.carbs_g, n.kcal].every(Number.isFinite) ||
      n.protein_g + n.fat_g + n.carbs_g > 100 || n.kcal > 1000 ||
      n.sugar_g > n.carbs_g || Object.entries(n).some(([k,v]) =>
        !Number.isFinite(v) || v < 0 || (k.endsWith('_g') && v > 100))) return withheld
  const {display, resolved, fdcId, name, dataType, per100g} = row
  return {display, resolved, fdcId, name, dataType, per100g}
}
