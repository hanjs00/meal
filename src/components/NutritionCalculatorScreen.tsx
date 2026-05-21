/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { MealData, formatDateKey } from "../types";
import { getSelectableDishesForMeal, SelectableDish } from "../mockData";

interface NutritionCalculatorScreenProps {
  meals: MealData[];
  selectedDate: Date;
  todayKST: Date;
}

export default function NutritionCalculatorScreen({
  meals,
  selectedDate,
  todayKST,
}: NutritionCalculatorScreenProps) {
  const [selectedMeal, setSelectedMeal] = useState<MealData | null>(null);
  const [selectableDishes, setSelectableDishes] = useState<SelectableDish[]>([]);
  const [checkedDishNames, setCheckedDishNames] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string>("전체");
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Load the meal for the selected calendar date
  useEffect(() => {
    const sDateKey = formatDateKey(selectedDate);
    // Prefer Lunch (중식) as the default source for calculator, or fallback to any meal
    let meal = meals.find((m) => m.dateKey === sDateKey && m.mealType === "중식");
    if (!meal) {
      meal = meals.find((m) => m.dateKey === sDateKey);
    }

    if (meal) {
      setSelectedMeal(meal);
      const dishes = getSelectableDishesForMeal(meal);
      setSelectableDishes(dishes);
      // Pre-check all dishes by default as specified:
      // "영양계산 화면에서 메뉴 선택/해제 시 오늘 날짜의 메뉴 데이터를 기반으로..."
      setCheckedDishNames(dishes.map((d) => d.name));
    } else {
      setSelectedMeal(null);
      setSelectableDishes([]);
      setCheckedDishNames([]);
    }
    setSaveSuccess(false);
  }, [selectedDate, meals]);

  // Toggle dish selection
  const handleToggleDish = (dishName: string) => {
    if (checkedDishNames.includes(dishName)) {
      setCheckedDishNames(checkedDishNames.filter((name) => name !== dishName));
    } else {
      setCheckedDishNames([...checkedDishNames, dishName]);
    }
    setSaveSuccess(false);
  };

  // Calculate current dynamic totals
  const activeDishes = selectableDishes.filter((d) => checkedDishNames.includes(d.name));
  const totalKcal = activeDishes.reduce((acc, d) => acc + d.kcal, 0);
  const totalCarb = activeDishes.reduce((acc, d) => acc + d.carbohydrate, 0);
  const totalProtein = activeDishes.reduce((acc, d) => acc + d.protein, 0);
  const totalFat = activeDishes.reduce((acc, d) => acc + d.fat, 0);

  // Standard recommended values for high school students
  const targetKcal = 850;
  const targetCarb = 110;
  const targetProtein = 32;
  const targetFat = 25;

  const kcalPercent = Math.min(100, Math.round((totalKcal / targetKcal) * 100));
  const carbPercent = Math.min(100, Math.round((totalCarb / targetCarb) * 100));
  const proteinPercent = Math.min(100, Math.round((totalProtein / targetProtein) * 100));
  const fatPercent = Math.min(100, Math.round((totalFat / targetFat) * 100));

  // Category filters lists
  const categories = ["전체", "밥류", "국/찌개", "반찬", "디저트"];

  const filteredDishes = selectableDishes.filter((dish) => {
    if (categoryFilter === "전체") return true;
    return dish.category === categoryFilter;
  });

  const handleSaveCalculation = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 pt-2 pb-24">
      {/* Title */}
      <section>
        <span className="font-vietnam font-semibold text-[13px] text-primary uppercase tracking-wider mb-1 block">
          영양 관리 도구
        </span>
        <h2 className="font-gmarket-bold text-[28px] text-on-surface leading-tight">
          식단 영양 계산기
        </h2>
      </section>

      {/* Date banner indicating which meal is loaded */}
      {selectedMeal ? (
        <div className="bg-[#EEF0EA]/60 border border-outline-variant/20 py-2.5 px-4 rounded-xl flex items-center justify-between">
          <span className="text-[13px] font-semibold text-on-surface">
            🍱 {selectedMeal.dateKey.substring(4, 6)}월 {selectedMeal.dateKey.substring(6, 8)}일 ({selectedMeal.dayOfWeek}) - {selectedMeal.mealType}
          </span>
          <span className="text-[11px] bg-primary text-on-primary font-bold px-2 py-0.5 rounded">
            연동 완료
          </span>
        </div>
      ) : (
        <div className="bg-error/5 border border-error/20 py-2.5 px-4 rounded-xl text-center">
          <span className="text-[13px] font-semibold text-error">
            ⚠️ 이 주간에는 선택할 수 있는 급식 식단이 없습니다.
          </span>
        </div>
      )}

      {/* Dynamic Summary Card, matching design perfectly */}
      <section className="bg-card-white rounded-[24px] shadow-custom-card p-6 border border-outline-variant/20">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-gmarket-bold text-[14px] text-on-surface-variant">
            오늘의 선택 영양
          </h3>
          <div className="bg-secondary-container/30 px-3 py-1 rounded-full">
            <span className="text-secondary font-gmarket-bold text-[11px]">
              {totalKcal > 600 && totalKcal < 950 ? "균형 잡힌 식단" : "조정 중인 식단"}
            </span>
          </div>
        </div>

        <div className="flex items-baseline gap-1 mb-5">
          <span className="text-[40px] font-gmarket-bold text-primary leading-none">
            {totalKcal}
          </span>
          <span className="text-[16px] font-semibold text-on-surface-variant">kcal</span>
          <span className="text-[12px] text-outline font-medium ml-2">
            / 권장량 {targetKcal} kcal
          </span>
        </div>

        {/* Progress bars matching the exact schema */}
        <div className="space-y-4">
          {/* Protein */}
          <div>
            <div className="flex justify-between text-[13px] font-semibold text-on-surface mb-1">
              <span>단백질 (Protein)</span>
              <span>
                {totalProtein}g <span className="text-[11px] text-outline">/ {targetProtein}g ({proteinPercent}%)</span>
              </span>
            </div>
            <div className="h-2.5 w-full bg-[#EEF0EA] rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${proteinPercent}%` }}
              />
            </div>
          </div>

          {/* Carb */}
          <div>
            <div className="flex justify-between text-[13px] font-semibold text-on-surface mb-1">
              <span>탄수화물 (Carbohydrate)</span>
              <span>
                {totalCarb}g <span className="text-[11px] text-outline">/ {targetCarb}g ({carbPercent}%)</span>
              </span>
            </div>
            <div className="h-2.5 w-full bg-[#EEF0EA] rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${carbPercent}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div>
            <div className="flex justify-between text-[13px] font-semibold text-on-surface mb-1">
              <span>지방 (Fat)</span>
              <span>
                {totalFat}g <span className="text-[11px] text-outline">/ {targetFat}g ({fatPercent}%)</span>
              </span>
            </div>
            <div className="h-2.5 w-full bg-[#EEF0EA] rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${fatPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Chips */}
      {selectedMeal && (
        <div className="flex gap-1.5 overflow-x-auto py-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = cat === categoryFilter;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`flex-none px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-primary text-on-primary shadow-sm"
                    : "bg-card-white border border-outline-variant/20 text-on-surface-variant hover:bg-[#EEF0EA]/30"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Menu checklist items */}
      <div className="space-y-3">
        {filteredDishes.length > 0 ? (
          filteredDishes.map((dish, i) => {
            const isChecked = checkedDishNames.includes(dish.name);
            return (
              <div
                key={i}
                onClick={() => handleToggleDish(dish.name)}
                className={`group relative bg-card-white rounded-2xl p-4 flex items-center gap-4 shadow-custom-card border-2 transition-all duration-200 cursor-pointer active:scale-99 ${
                  isChecked
                    ? "border-primary"
                    : "border-transparent hover:border-outline-variant"
                }`}
              >
                {/* Category Graphic icon */}
                <div className="w-12 h-12 rounded-xl bg-[#EEF0EA] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    {dish.icon}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h4 className="font-gmarket-bold text-[15px] text-on-surface">
                    {dish.name}
                  </h4>
                  <p className="text-[12px] text-on-surface-variant font-medium">
                    {dish.kcal} kcal · 탄 {dish.carbohydrate}g · 단 {dish.protein}g · 지 {dish.fat}g
                  </p>
                </div>

                {/* Check box icon */}
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
                    isChecked
                      ? "bg-primary border-primary text-on-primary"
                      : "border-outline-variant text-transparent"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px] font-bold">
                    check
                  </span>
                </div>
              </div>
            );
          })
        ) : selectedMeal ? (
          <p className="text-center text-outline text-[13px] py-6">
            이 카테고리에 속하는 반찬이 없습니다.
          </p>
        ) : (
          <p className="text-center text-outline text-[13px] py-10">
            급식 식단 일정이 없어 계산을 진행할 수 없습니다.
          </p>
        )}
      </div>

      {/* Sticky Bottom Actions Column */}
      {selectedMeal && (
        <div className="fixed bottom-16 left-0 right-0 px-5 pb-5 z-40 mx-auto max-w-[420px]">
          <button
            onClick={handleSaveCalculation}
            className="w-full bg-primary hover:bg-primary-container text-on-primary h-14 rounded-2xl shadow-lg flex items-center justify-center gap-2 font-gmarket-bold text-[15px] transition-transform active:scale-95 duration-100 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">calculate</span>
            계산 결과 저장하기
          </button>
        </div>
      )}

      {/* Elegant floating notification toast for save feedback */}
      {saveSuccess && (
        <div className="fixed bottom-32 left-1/2 -translate-x-1/2 bg-on-surface text-card-white py-3 px-5 rounded-2xl shadow-xl flex items-center gap-2.5 z-50 animate-bounce text-[13px] font-semibold border border-white/10 w-5/6 max-w-[340px]">
          <span className="material-symbols-outlined text-secondary-container">task_alt</span>
          <span>씨마스 김학생의 급식 계산 결과가 저장되었습니다!</span>
        </div>
      )}
    </div>
  );
}
