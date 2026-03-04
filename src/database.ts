import * as SQLite from 'expo-sqlite';
import { Capture } from './types';

const db = SQLite.openDatabaseSync('pharedex.db');

export async function initDB(): Promise<void> {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS captures (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      phareId TEXT NOT NULL,
      uri     TEXT NOT NULL,
      date    TEXT NOT NULL
    );
  `);
}

export async function sauvegarderCapture(phareId: string, uri: string): Promise<void> {
  const date = new Date().toISOString();
  await db.runAsync(
    'INSERT INTO captures (phareId, uri, date) VALUES (?, ?, ?)',
    phareId, uri, date
  );
}

export async function getCaptures(): Promise<Capture[]> {
  return db.getAllAsync<Capture>('SELECT * FROM captures ORDER BY date DESC');
}

export async function getCapturesByPhare(phareId: string): Promise<Capture[]> {
  return db.getAllAsync<Capture>(
    'SELECT * FROM captures WHERE phareId = ? ORDER BY date DESC',
    phareId
  );
}
export async function deleteCapture(id: number): Promise<void> {
  await db.runAsync('DELETE FROM captures WHERE id = ?', id); 
}

export async function clearCaptures(): Promise<void> {
  await db.runAsync('DELETE FROM captures');   
    await db.runAsync('VACUUM'); // Optimise la base après suppression
}