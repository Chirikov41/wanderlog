import Dexie, { type Table } from 'dexie'
import type { Entry, PlaceCacheRecord } from '../types'

export class WanderlogDatabase extends Dexie {
  entries!: Table<Entry, string>
  places!: Table<PlaceCacheRecord, string>

  constructor() {
    super('wanderlog')
    this.version(1).stores({
      entries: 'id, visitedAt, createdAt, category',
      places: 'key, fetchedAt',
    })
  }
}

export const db = new WanderlogDatabase()

export async function clearDatabase(): Promise<void> {
  await db.transaction('rw', db.entries, db.places, async () => {
    await db.entries.clear()
    await db.places.clear()
  })
}
