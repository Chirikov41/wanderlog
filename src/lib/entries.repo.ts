import { useLiveQuery } from 'dexie-react-hooks'
import { db } from './db'
import { newId } from './id'
import type { Entry, EntryDraft } from '../types'

export async function createEntry(draft: EntryDraft): Promise<Entry> {
  const now = Date.now()
  const entry: Entry = { ...draft, id: newId(), createdAt: now, updatedAt: now }
  await db.entries.add(entry)
  return entry
}

export async function updateEntry(id: string, draft: EntryDraft): Promise<void> {
  await db.entries.update(id, { ...draft, updatedAt: Date.now() })
}

export async function deleteEntry(id: string): Promise<void> {
  await db.entries.delete(id)
}

export async function getEntry(id: string): Promise<Entry | undefined> {
  return db.entries.get(id)
}

export async function listEntries(): Promise<Entry[]> {
  return db.entries.orderBy('visitedAt').reverse().toArray()
}

export async function countEntries(): Promise<number> {
  return db.entries.count()
}

export function useEntries(): Entry[] | undefined {
  return useLiveQuery(() => db.entries.orderBy('visitedAt').reverse().toArray(), [])
}

export function useEntry(id: string | undefined): Entry | null | undefined {
  return useLiveQuery(
    async () => {
      if (!id) return null
      return (await db.entries.get(id)) ?? null
    },
    [id],
    undefined,
  )
}
