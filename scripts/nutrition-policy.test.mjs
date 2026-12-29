import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {publishable} from './nutrition-policy.mjs'

test('legacy, unverified and impossible values cannot publish', () => {
  const good = {"display": "olive oil", "resolved": true, "fdcId": 2710186, "name": "Olive oil", "dataType": "Survey (FNDDS)", "per100g": {"protein_g": 0, "fat_g": 100, "carbs_g": 0, "kcal": 900, "sugar_g": 0, "fiber_g": 0, "calcium_mg": 1, "iron_mg": 0.56, "potassium_mg": 1, "sodium_mg": 2}}
  assert.deepEqual(publishable('olive oil',good),good)
  for (const r of [undefined, {...good, name:'Different food form'}, {...good,per100g:{...good.per100g,kcal:123}}, {...good,dataType:'Branded'}, {...good,fdcId:2157220},
    {...good,per100g:{...good.per100g, carbs_g:101}}, {...good,resolved:false}]) {
    assert.equal(publishable('olive oil',r).status,'unavailable')
  }
  const {entries,counts}=JSON.parse(readFileSync('data/ingredient-nutrition.json'))
  assert.equal(counts.resolved,2)
  assert.equal(Object.values(entries).filter(x=>x.resolved).length,counts.resolved)
  for(const [key,value] of Object.entries(entries)) assert.deepEqual(publishable(key,value),value)
})
