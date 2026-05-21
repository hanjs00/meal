/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MealData, getWeekDates, getWeekOfMonth, formatDateKey } from "../types";

interface WeeklyScheduleScreenProps {
  meals: MealData[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  todayKST: Date;
}

export default function WeeklyScheduleScreen({
  meals,
  selectedDate,
  onSelectDate,
  todayKST,
}: WeeklyScheduleScreenProps) {
  const [activeTab, setActiveTab] = useState<"중식" | "석식">("중식");

  // Get current week's dates (Monday to Friday)
  const weekDates = getWeekDates(todayKST);
  const weekTitle = getWeekOfMonth(selectedDate);

  // Helper to get Korean day names
  const koDayNames = ["일", "월", "화", "수", "목", "금", "토"];

  // Filter meals for the selected date
  const selectedDateKey = formatDateKey(selectedDate);
  const dayMeals = meals.filter((m) => m.dateKey === selectedDateKey);

  const lunchMeal = dayMeals.find((m) => m.mealType === "중식");
  const dinnerMeal = dayMeals.find((m) => m.mealType === "석식");

  const activeMeal = activeTab === "중식" ? lunchMeal : dinnerMeal;

  // Food Images corresponding to meal types
  const LUNCH_IMAGE_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBYS74M4dy_vkwtYpFV2i-ASmJGIEdxaD0W3FWb2S7BavWUShu1OZoiZQ1AiPcTg03PR_KqjTJuTYjRiOzhZQtag1umUOjd1tN7j_2Uvn0Avg4Au6mlY_jjfMow95qRK_ewO5HQsM5JW12dj_QyFjzUtqhRBwavXGvNsYyVUtWsWOXFHVCJUtRe2sGfPbTkL7ZxD_6R_ND6Pmx9qvxAvcB4sSU6AHHMc0SRudiegLdTQg9CNHDqkPasX5bbIIXrkNRmi9vPCimXWRg";
  const DINNER_IMAGE_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCWiZh7UU9JZXiktJ2xlyH7dALswAbhG6nwwsp4fkvO7XO4SauJgmgQSXpOTatiq1QCXM38if_Wwz6Qr9lxOWK7xBMUjww2vK0scP1P9zlFnVvVGyqWmjzOGV4Cddtm9C93ioB4KL_AChTuLS9Bwn9aDIE1eO-3CvH53mq9zMnATu5JbqtyWZdv-P2u9fDsAft9u5pQKLyWqt3i4X2xu-dJ--vgkrgvaY2l14AWfdSZeM5OUuf1hi0ap0s6ZxNMtWM0cFrPBSeiQdY";

  return (
    <div className="space-y-6 pt-2 pb-6">
      {/* Title block */}
      <section>
        <span className="font-vietnam font-semibold text-[13px] text-primary uppercase tracking-wider mb-1 block">
          주간 식단표
        </span>
        <h2 className="font-gmarket-bold text-[28px] text-on-surface leading-tight">
          {weekTitle}
        </h2>
      </section>

      {/* Week Date Selector Row */}
      <nav className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar py-2">
        {weekDates.map((dateObj, idx) => {
          const isSelected = formatDateKey(dateObj) === selectedDateKey;
          const isToday = formatDateKey(dateObj) === formatDateKey(todayKST);
          const dayName = koDayNames[dateObj.getDay()];
          const dateNum = dateObj.getDate();

          return (
            <button
              key={idx}
              onClick={() => onSelectDate(dateObj)}
              className={`flex-1 flex flex-col items-center py-3 rounded-2xl transition-all duration-200 active:scale-95 cursor-pointer border ${
                isSelected
                  ? "bg-primary text-on-primary border-primary shadow-subtle scale-102"
                  : isToday
                  ? "bg-card-white border-primary/40 text-on-surface shadow-custom-card"
                  : "bg-card-white border-transparent text-on-surface shadow-custom-card hover:border-outline-variant/30"
              }`}
            >
              <span
                className={`font-vietnam text-[11px] font-medium mb-1 ${
                  isSelected ? "opacity-90" : "text-on-surface-variant font-semibold"
                }`}
              >
                {dayName}
              </span>
              <span className="font-gmarket-bold text-[18px] relative">
                {dateNum}
                {isToday && !isSelected && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                )}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Tabs for Lunch (중식) and Dinner (석식) */}
      <div className="bg-[#EEF0EA] p-1.5 rounded-2xl flex gap-1 shadow-inner">
        <button
          onClick={() => setActiveTab("중식")}
          className={`flex-1 py-2.5 rounded-xl text-[14px] font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === "중식"
              ? "bg-primary text-on-primary shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          중식 (Lunch)
        </button>
        <button
          onClick={() => setActiveTab("석식")}
          className={`flex-1 py-2.5 rounded-xl text-[14px] font-semibold transition-all duration-200 cursor-pointer ${
            activeTab === "석식"
              ? "bg-primary text-on-primary shadow-sm"
              : "text-on-surface-variant hover:text-on-surface"
          }`}
        >
          석식 (Dinner)
        </button>
      </div>

      {/* Selected Meal Detailed Card */}
      {activeMeal ? (
        <article className="bg-card-white rounded-[24px] overflow-hidden shadow-custom-card border border-white p-1">
          <div className="relative h-48 w-full rounded-t-[22px] overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt={activeMeal.title}
              src={activeTab === "중식" ? LUNCH_IMAGE_URL : DINNER_IMAGE_URL}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 bg-primary text-on-primary px-3.5 py-1 rounded-full font-vietnam font-semibold text-[13px] shadow-md">
              {activeMeal.mealType}
            </div>
            <div className="absolute bottom-4 right-4 bg-card-white/90 backdrop-blur-md px-3 py-1 rounded-xl shadow-custom-card">
              <span className="font-gmarket-bold text-[14px] text-primary">
                {activeMeal.totalCalories} kcal
              </span>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div>
              <h3 className="font-gmarket-bold text-[20px] text-on-surface mb-2">
                {activeMeal.title}
              </h3>
              {/* Dishes pill list */}
              <div className="flex flex-wrap gap-1.5">
                {activeMeal.dishes.map((dish, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-[#EEF0EA] text-on-surface-variant text-[13px] font-medium rounded-lg"
                  >
                    {dish}
                  </span>
                ))}
              </div>
            </div>

            {/* Protein display with bar progress, matching prompt layout */}
            <div className="pt-3 border-t border-outline-variant/20 space-y-2">
              <div className="flex justify-between items-end">
                <span className="font-vietnam text-[13px] text-outline font-medium">단백질 달성도</span>
                <span className="font-gmarket-bold text-[16px] text-primary">
                  {activeMeal.mealType === "중식" ? "85%" : "60%"}
                </span>
              </div>
              <div className="w-full bg-[#EEF0EA] h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-1000"
                  style={{ width: activeMeal.mealType === "중식" ? "85%" : "60%" }}
                />
              </div>
            </div>

            {/* Nutrition macro tags */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
              <div className="bg-bg-base/70 p-2.5 rounded-xl border border-outline-variant/10">
                <p className="text-[11px] text-outline font-medium">탄수화물</p>
                <p className="text-[13px] font-gmarket-bold text-on-surface">
                  {activeMeal.nutrition.carbohydrate}g
                </p>
              </div>
              <div className="bg-bg-base/70 p-2.5 rounded-xl border border-outline-variant/10">
                <p className="text-[11px] text-outline font-medium">단백질</p>
                <p className="text-[13px] font-gmarket-bold text-on-surface">
                  {activeMeal.nutrition.protein}g
                </p>
              </div>
              <div className="bg-bg-base/70 p-2.5 rounded-xl border border-outline-variant/10">
                <p className="text-[11px] text-outline font-medium">지방</p>
                <p className="text-[13px] font-gmarket-bold text-on-surface">
                  {activeMeal.nutrition.fat}g
                </p>
              </div>
            </div>

            {/* Allergens listed explicitly */}
            {activeMeal.allergens && activeMeal.allergens.length > 0 && (
              <div className="flex flex-wrap gap-1.5 items-center pt-2">
                <span className="text-[11px] font-bold text-error/80 uppercase">알레르기:</span>
                {activeMeal.allergens.map((allergy, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-semibold bg-error/5 text-error px-2 py-0.5 rounded-md"
                  >
                    {allergy}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      ) : (
        <div className="text-center py-10 bg-card-white rounded-2xl border border-outline-variant/20 shadow-custom-card">
          <span className="material-symbols-outlined text-[48px] text-outline/40 mb-2">
            restaurant_menu
          </span>
          <p className="text-on-surface-variant font-medium">
            선택된 날짜에는 예정된 급식이 없습니다.
          </p>
        </div>
      )}
    </div>
  );
}
