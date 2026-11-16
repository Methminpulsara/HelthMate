import { HealthRecord } from '../data/HelthRecordModel';
import {
  deleteHealthRecord,
  getAllHealthRecords,
  insertHealthRecord,
  updateHealthRecord,
} from '../data/HealthDatabase';

import { getLocalDateString } from '../utils/dateUtils';



export const WATER_GOAL_ML = 2500;
export const STEPS_GOAL = 10000;

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function getTodayDate():string{
  return getLocalDateString();
}
function isValidDate(value: string): boolean {
  if (!DATE_REGEX.test(value)) {
    return false;
  }

  const year = Number(value.split('-')[0]);

  const date = new Date(`${value}T00:00:00.000Z`);

  return (
    year > 0 &&
    !isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

function checkWholeNumber(rawValue: string, emptyMsg: string, invalidMsg: string): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return emptyMsg;
  }

  const parsed = Number(trimmed);
  if (!Number.isInteger(parsed) || parsed < 0) {
    return invalidMsg;
  }

  return null;
}

export function validateRecordInput(
  date: string,
  stepsText: string,
  caloriesText: string,
  waterText: string
): string | null {
  const cleanDate = date.trim();

  if (!cleanDate) {
    return 'Please enter a date (YYYY-MM-DD).';
  }
if (!isValidDate(cleanDate)) {
  return 'Please enter a valid date (YYYY-MM-DD).';
}

  const stepsError = checkWholeNumber(
    stepsText,
    'Please enter steps walked.',
    'Steps must be a whole number (0 or more).'
  );
  if (stepsError) {
    return stepsError;
  }

  const caloriesError = checkWholeNumber(
    caloriesText,
    'Please enter calories burned.',
    'Calories must be a whole number (0 or more).'
  );
  if (caloriesError) {
    return caloriesError;
  }

  const waterError = checkWholeNumber(
    waterText,
    'Please enter water intake in ml.',
    'Water intake must be a whole number in ml (0 or more).'
  );
  if (waterError) {
    return waterError;
  }

  return null;
}

export function filterRecordsByDate(records: HealthRecord[], searchDate: string): HealthRecord[] {
  const query = searchDate.trim().toLowerCase();
  if (!query) {
    return records;
  }

  return records.filter((record) => record.date.toLowerCase().includes(query));
}

export function getTodaySummary(records: HealthRecord[]) {
  const today = getTodayDate();
  let steps = 0;
  let calories = 0;
  let water = 0;

  for (const record of records) {
    if (record.date === today) {
      steps += record.steps;
      calories += record.calories;
      water += record.water;
    }
  }

  return {
    today,
    steps,
    calories,
    water,
  };
}

export function getGoalPercent(current: number, goal: number): number {
  if (goal <= 0) {
    return 0;
  }

  const percent = Math.round((current / goal) * 100);
  if (percent > 100) {
    return 100;
  }
  if (percent < 0) {
    return 0;
  }

  return percent;
}

export async function fetchRecordsService(): Promise<HealthRecord[]> {
  return getAllHealthRecords();
}

export async function addRecordService(
  date: string,
  stepsText: string,
  caloriesText: string,
  waterText: string
) {
  await insertHealthRecord(
    date.trim(),
    Number(stepsText.trim()),
    Number(caloriesText.trim()),
    Number(waterText.trim())
  );
}

export async function editRecordService(
  id: number,
  date: string,
  stepsText: string,
  caloriesText: string,
  waterText: string
) {
  await updateHealthRecord(
    id,
    date.trim(),
    Number(stepsText.trim()),
    Number(caloriesText.trim()),
    Number(waterText.trim())
  );
}

export async function removeRecordService(id: number) {
  await deleteHealthRecord(id);
}