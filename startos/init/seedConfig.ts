import { sdk } from '../sdk'
import { storeJson } from '../fileModels/store.json'

// Seed store.json with the schema's zod defaults so the Configure action and
// main.ts see real values on first run. Runs on every init kind (install,
// update, restore, container rebuild) and is idempotent: `merge({})` reads the
// current file (or constructs one from the `.catch()` defaults if it doesn't
// exist) and writes it back. Existing values are preserved.
//
// Uses `.once()` only — store reads in setupOnInit must NEVER use
// `.const(effects)` (it arms a watcher that cancels the init the moment the
// subsequent `merge` writes — the `write after const` failure mode we hit in
// spaces-startos).
export const seedConfig = sdk.setupOnInit(async (effects) => {
  await storeJson.read().once()
  await storeJson.merge(effects, {})
})
