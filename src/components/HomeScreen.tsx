/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MealData, formatKoreanDate, formatDateKey } from "../types";

interface HomeScreenProps {
  meals: MealData[];
  todayKST: Date;
  onNavigateToSchedule: () => void;
}

export default function HomeScreen({
  meals,
  todayKST,
  onNavigateToSchedule,
}: HomeScreenProps) {
  const [favoriteActive, setFavoriteActive] = useState<boolean>(false);

  // 1. Weekend Handling
  const dayOfWeekNum = todayKST.getDay(); // 0 is Sunday, 6 is Saturday
  const isWeekend = dayOfWeekNum === 0 || dayOfWeekNum === 6;

  // If weekend, reference date falls on the following Monday, otherwise today
  let referenceDate = todayKST;
  if (isWeekend) {
    const nextMon = new Date(todayKST);
    // Distance to next Monday: Sun -> +1, Sat -> +2
    const addDays = dayOfWeekNum === 0 ? 1 : 2;
    nextMon.setDate(todayKST.getDate() + addDays);
    referenceDate = nextMon;
  }

  const referenceDateKey = formatDateKey(referenceDate);

  // Filter today's meals
  const dayMeals = meals.filter((meal) => meal.dateKey === referenceDateKey);
  const lunchMeal = dayMeals.find((meal) => meal.mealType === "중식");
  const dinnerMeal = dayMeals.find((meal) => meal.mealType === "석식");

  // Representative meal for Hero display (usually Lunch)
  const heroMeal = lunchMeal || dinnerMeal || (meals.length > 0 ? meals[0] : null);

  // Dynamic advice base on day
  const getNutritionTip = (dateObj: Date): string => {
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    const day = days[dateObj.getDay()];

    switch (day) {
      case "월":
        return "수제치즈돈까스는 칼슘과 양질의 단백질이 풍부하여 주말 이후 피로 회복을 돕습니다.";
      case "화":
        return "친환경현미밥의 풍부한 아연과 미네랄은 집중력 향상과 뇌 자극에 이롭습니다.";
      case "수":
        return "한우소고기무국은 면역 세포 활성화에 우수하며 일교차 큰 환절기 체온을 따뜻하게 지켜줍니다.";
      case "목":
        return "미역국은 칼슘이 풍부하여 청소년기 뼈 건강과 성장에 절대적인 도움을 줍니다.";
      case "금":
        return "얼큰치즈부대찌개의 칼칼한 맛과 단백질 성분은 학업 스트레스를 기분 좋게 해소합니다.";
      default:
        return "균형 잡힌 잡곡밥과 미나리는 비타민 C가 많아 혈액 순환 및 독소 정화에 우수합니다.";
    }
  };

  const HERO_IMAGE_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuClG9U4KtINA-JorF1WjGJ6-r7UQGAhfjQZ1RPUX5iZ47YFeJL8B5aGb9FZKQNS2ME3eajG52gAXpXNd8jfahEA3QKg2ekiAuDPTGdgraA6OiqbtSDrcVUV7gy8uCbEKOItCuI4sWctDVxnf-9vKuhx09oL0qREUXpEsROcryn0mw6kUVttJ483CXHySf61nDp9YVe8H0FN067zYL1ZbkK42p05qwIja9HMULnJpB4RG_XHNTKoFQuFW1-OXDtzOw0c5M6oa-SjDIQ";

  return (
    <div className="space-y-6 pt-2 pb-6">
      {/* Welcome & Banner Date, matching layout */}
      <section className="flex flex-col">
        <span className="font-vietnam font-semibold text-[13px] text-primary uppercase tracking-wider mb-1">
          {isWeekend ? "즐거운 주말 보내세요!" : "오늘의 학교 식사"}
        </span>
        <div className="flex items-center gap-2">
          <h2 className="font-gmarket-bold text-[28px] text-on-surface leading-tight">
            {formatKoreanDate(todayKST)}
          </h2>
          {isWeekend && (
            <span className="bg-[#ba1a1a]/10 text-[#ba1a1a] text-[11px] font-bold px-2 py-0.5 rounded-full">
              휴일 자습 / 주말
            </span>
          )}
        </div>
      </section>

      {/* Hero Meal Banner Card */}
      {heroMeal ? (
        <section className="bg-card-white rounded-[24px] overflow-hidden shadow-custom-card relative group transition-all duration-200 border border-white">
          <div className="relative h-[220px] w-full">
            <img
              alt={heroMeal.title}
              className="w-full h-full object-cover"
              src={HERO_IMAGE_URL}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Dynamic Status Badge */}
            <div className="absolute top-4 left-4 z-10 flex gap-1.5">
              <span className="bg-primary px-3 py-1 rounded-full text-card-white font-gmarket-bold text-[12px] shadow">
                오늘의 추천 급식
              </span>
              {isWeekend && (
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-gmarket-bold text-[12px] shadow flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">calendar_month</span>
                  다음 급식일 예정
                </span>
              )}
            </div>

            {/* Favorite heart micro-interaction button */}
            <button
              onClick={() => setFavoriteActive(!favoriteActive)}
              className="absolute top-4 right-4 bg-card-white/20 hover:bg-card-white/30 backdrop-blur-md p-2 rounded-full text-card-white border border-white/30 transition-transform active:scale-90 cursor-pointer z-10"
              aria-label="관심식단 등록 및 제거"
            >
              <span
                className={`material-symbols-outlined text-[20px] select-none transition-colors ${
                  favoriteActive ? "text-error" : "text-card-white"
                }`}
                style={{ fontVariationSettings: favoriteActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
            </button>
          </div>

          <div className="p-5 space-y-2.5">
            <p className="text-on-surface-variant font-vietnam text-[13px] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">calendar_today</span>
              {formatKoreanDate(referenceDate)}
            </p>
            <div className="flex items-end justify-between">
              <h3 className="font-gmarket-bold text-[22px] text-on-surface tracking-tight">
                {heroMeal.title}
              </h3>
              <span className="text-primary font-gmarket-bold text-[18px]">
                {heroMeal.totalCalories} kcal
              </span>
            </div>
          </div>
        </section>
      ) : (
        <div className="bg-card-white rounded-[24px] p-6 text-center shadow-custom-card border border-outline-variant/20">
          <p className="text-on-surface-variant font-medium">영양 일정이 존재하지 않습니다.</p>
        </div>
      )}

      {/* Overview Lunch & Dinner Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-gmarket-bold text-[18px] text-on-surface">오늘의 급식 요약</h3>
          <button
            onClick={onNavigateToSchedule}
            className="text-primary hover:text-primary-container font-gmarket-bold text-[13px] flex items-center gap-1 cursor-pointer"
          >
            자세히 보기 <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </button>
        </div>

        <div className="space-y-4">
          {/* Lunch Card */}
          {lunchMeal ? (
            <div className="bg-card-white p-5 rounded-2xl shadow-custom-card border-l-4 border-primary border-t border-r border-b border-outline-variant/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-gmarket-bold text-[16px] text-on-surface flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  중식 (Lunch)
                </span>
                <span className="text-primary font-gmarket-bold text-[14px]">
                  {lunchMeal.totalCalories} kcal
                </span>
              </div>
              <p className="text-on-surface font-vietnam text-[14px] leading-relaxed mb-4 font-normal">
                {lunchMeal.dishes.join(", ")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {lunchMeal.allergens.map((alg) => (
                  <span
                    key={alg}
                    className="bg-[#EEF0EA]/70 px-2.5 py-1 rounded text-[11px] font-semibold text-on-surface-variant border border-outline-variant/10"
                  >
                    {alg}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#EEF0EA]/30 p-4 rounded-2xl text-center text-outline text-[13px]">
              오늘 예정된 중식이 없습니다.
            </div>
          )}

          {/* Dinner Card */}
          {dinnerMeal ? (
            <div className="bg-card-white p-5 rounded-2xl shadow-custom-card border-l-4 border-tertiary border-t border-r border-b border-outline-variant/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-gmarket-bold text-[16px] text-on-surface flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
                  석식 (Dinner)
                </span>
                <span className="text-tertiary font-gmarket-bold text-[14px]">
                  {dinnerMeal.totalCalories} kcal
                </span>
              </div>
              <p className="text-on-surface font-vietnam text-[14px] leading-relaxed mb-4 font-normal">
                {dinnerMeal.dishes.join(", ")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {dinnerMeal.allergens.map((alg) => (
                  <span
                    key={alg}
                    className="bg-[#EEF0EA]/70 px-2.5 py-1 rounded text-[11px] font-semibold text-on-surface-variant border border-outline-variant/10"
                  >
                    {alg}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#EEF0EA]/30 p-4 rounded-2xl text-center text-outline text-[13px]">
              오늘 예정된 석식이 없습니다.
            </div>
          )}
        </div>
      </section>

      {/* Quick Nutrition Tip Card */}
      <section className="bg-primary-container text-on-primary-container p-5 rounded-2xl flex items-center gap-4 shadow-custom-card">
        <div className="bg-white/20 p-2.5 rounded-full text-card-white shrink-0 self-start mt-1">
          <span className="material-symbols-outlined text-[28px] animate-pulse">lightbulb</span>
        </div>
        <div className="space-y-0.5">
          <h4 className="font-gmarket-bold text-[12px] text-on-primary-container uppercase tracking-wider">
            영양 가이드
          </h4>
          <p className="font-vietnam text-[13px] leading-normal text-on-primary-container/90">
            {getNutritionTip(referenceDate)}
          </p>
        </div>
      </section>
    </div>
  );
}
