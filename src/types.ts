/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// 1. Core Interfaces
export interface Nutrition {
  kcal: number;
  protein: number;      // 단백질 (g)
  carbohydrate: number; // 탄수화물 (g)
  fat: number;          // 지방 (g)
}

export interface MealData {
  id: string;
  schoolName: string;
  date: Date;
  dateKey: string;     // YYYYMMDD
  dayOfWeek: string;   // 월, 화, 수, 목, 금
  mealType: "중식" | "석식";
  title: string;
  dishes: string[];
  totalCalories: number;
  nutrition: Nutrition;
  allergens: string[];
}

// 2. KST Date Processing Utilities (Asia/Seoul Timezone)

/**
 * Returns today's Date object adjusted to KST (Asia/Seoul) wall clock.
 * Even if the local browser or container runs on UTC/US time,
 * this calculates the correct date in South Korea.
 */
export function getTodayKST(): Date {
  const utc = new Date().getTime() + (new Date().getTimezoneOffset() * 60000);
  const kst = utc + (9 * 3600000);
  return new Date(kst);
}

/**
 * Returns the Korean day of the week for a given Date.
 */
export function getKoreanDayOfWeek(date: Date): string {
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  return days[date.getDay()];
}

/**
 * Formats a Date object as "M월 D일 d요일" (e.g., "5월 15일 금요일").
 */
export function formatKoreanDate(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const dayName = getKoreanDayOfWeek(date);
  return `${m}월 ${d}일 ${dayName}요일`;
}

/**
 * Formats a Date object to "YYYYMMDD" format.
 */
export function formatDateKey(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}${mm}${dd}`;
}

/**
 * Returns Monday to Friday Date objects of the week containing the given date.
 */
export function getWeekDates(date: Date): Date[] {
  const currentDay = date.getDay(); // 0: Sun, 1: Mon, ... 6: Sat
  // Distance from Monday (1)
  const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
  
  const monday = new Date(date);
  monday.setDate(date.getDate() + distanceToMonday);
  
  const dates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    dates.push(day);
  }
  return dates;
}

/**
 * Calculates which week of the month the given date falls into (e.g. "5월 3주차").
 */
export function getWeekOfMonth(date: Date): string {
  const month = date.getMonth() + 1;
  const week = Math.ceil(date.getDate() / 7);
  return `${month}월 ${week}주차`;
}

/**
 * Get the default selected date:
 * - If today is Monday to Friday, return today KST.
 * - If today is Saturday or Sunday, return next Monday.
 */
export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day === 0) { // Sunday, go to next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 1);
    return nextMon;
  } else if (day === 6) { // Saturday, go to next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 2);
    return nextMon;
  }
  return today;
}
