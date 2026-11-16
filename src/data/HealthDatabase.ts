import * as SQLite from 'expo-sqlite';
import { HealthRecord } from './HelthRecordModel';
import { getLocalDateString } from '../utils/dateUtils';

const DB_NAME = 'healthmate.db';

let databaseInstance: SQLite.SQLiteDatabase | null = null;



async function openDb(): Promise<SQLite.SQLiteDatabase> {
  if (databaseInstance === null) {
    databaseInstance = await SQLite.openDatabaseAsync(DB_NAME);
  }
  return databaseInstance;
}


export function getTodayDate(): string {
  return getLocalDateString();
}
async function seedSampleRecords(db: SQLite.SQLiteDatabase) {
  const todayStr = getTodayDate();

  const starterRows: Array<[string, number, number, number]> = [
    [todayStr, 7850, 420, 2000],
    ['2026-08-18', 7850, 420, 2000],
    ['2026-08-17', 6500, 350, 1750],
    ['2026-08-16', 9100, 490, 2250],
  ];

  for (const row of starterRows) {
    await db.runAsync(
      'INSERT INTO health_records (date, steps, calories, water) VALUES (?, ?, ?, ?);',
      row
    );
  }
}


export async function setupDatabase() {
  const db = await openDb();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS health_records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      steps INTEGER NOT NULL,
      calories INTEGER NOT NULL,
      water INTEGER NOT NULL
    );
  `);

  const countResult = await db.getAllAsync<{ total: number }>(
    'SELECT COUNT(*) AS total FROM health_records;'
  );

  const existingCount = countResult[0]?.total ?? 0;
  if (existingCount === 0) {
    await seedSampleRecords(db);
  }
}

export async function getAllHealthRecords(): Promise<HealthRecord[]> {
  const db = await openDb();
  const records = await db.getAllAsync<HealthRecord>(
    'SELECT id, date, steps, calories, water FROM health_records ORDER BY date DESC, id DESC;'
  );
  return records;
}

export async function insertHealthRecord(
  date: string,
  steps: number,
  calories: number,
  water: number
) {
  const db = await openDb();
  await db.runAsync(
    'INSERT INTO health_records (date, steps, calories, water) VALUES (?, ?, ?, ?);',
    [date, steps, calories, water]
  );
}

export async function updateHealthRecord(
  id: number,
  date: string,
  steps: number,
  calories: number,
  water: number
) {
  const db = await openDb();
  await db.runAsync(
    'UPDATE health_records SET date = ?, steps = ?, calories = ?, water = ? WHERE id = ?;',
    [date, steps, calories, water, id]
  );
}

export async function deleteHealthRecord(id: number) {
  const db = await openDb();
  await db.runAsync('DELETE FROM health_records WHERE id = ?;', [id]);
}