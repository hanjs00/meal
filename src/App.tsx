/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { getTodayKST, getDefaultSelectedDate, MealData } from "./types";
import { generateMockMeals } from "./mockData";
import AppHeader from "./components/AppHeader";
import HomeScreen from "./components/HomeScreen";
import WeeklyScheduleScreen from "./components/WeeklyScheduleScreen";
import NutritionCalculatorScreen from "./components/NutritionCalculatorScreen";
import ProfileScreen from "./components/ProfileScreen";

export default function App() {
  // 1. Calculate true dynamic today's date in KST
  const todayKST = useMemo(() => getTodayKST(), []);

  // 2. Generate clean dynamic meals for current week (Mon-Fri) relative to running time!
  const meals = useMemo(() => generateMockMeals(todayKST), [todayKST]);

  // 3. User selected date (defaults to today, or if weekend, next Monday)
  const [selectedDate, setSelectedDate] = useState<Date>(() =>
    getDefaultSelectedDate(todayKST)
  );

  // 4. View states: "home" | "schedule" | "nutrition" | "profile"
  const [activeScreen, setActiveScreen] = useState<
    "home" | "schedule" | "nutrition" | "profile"
  >("home");

  // Handle header notifications click
  const handleNotifyAlert = () => {
    alert("씨마스고등학교 오늘의 알림 기한:\n- 식재료 원산지: 쌀, 배추김치, 돈육 등 전량 국내산\n- 중식 우유 및 과일 공급 완료");
  };

  // Nav render helper
  const navigationTabs = [
    { id: "home" as const, label: "홈", icon: "home" },
    { id: "schedule" as const, label: "식단표", icon: "calendar_month" },
    { id: "nutrition" as const, label: "영양계산", icon: "calculate" },
    { id: "profile" as const, label: "프로필", icon: "person" },
  ];

  return (
    <div className="flex justify-center min-h-screen bg-[#FAF7EF]">
      {/* Device frame wrapper for elegant mobile presentation, centered on desktop */}
      <div className="w-full max-w-[420px] bg-bg-base min-h-screen relative pb-24 flex flex-col shadow-lg border-x border-outline-variant/15">
        
        {/* Common Branding Header */}
        <AppHeader onNotifyClick={handleNotifyAlert} />

        {/* Content View Canvas, matching spacing */}
        <main className="flex-1 pt-14 px-5">
          <div className="py-4">
            {activeScreen === "home" && (
              <HomeScreen
                meals={meals}
                todayKST={todayKST}
                onNavigateToSchedule={() => setActiveScreen("schedule")}
              />
            )}

            {activeScreen === "schedule" && (
              <WeeklyScheduleScreen
                meals={meals}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                todayKST={todayKST}
              />
            )}

            {activeScreen === "nutrition" && (
              <NutritionCalculatorScreen
                meals={meals}
                selectedDate={selectedDate}
                todayKST={todayKST}
              />
            )}

            {activeScreen === "profile" && (
              <ProfileScreen />
            )}
          </div>
        </main>

        {/* Custom Glass-Nav styled Bottom Navigation Bar, matching specifications */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center h-16 px-4 pb-safe bg-card-white/90 backdrop-blur-md border-t border-outline-variant/30 shadow-sm mx-auto max-w-[420px]">
          {navigationTabs.map((tab) => {
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveScreen(tab.id)}
                className={`flex flex-col items-center justify-center transition-all duration-150 cursor-pointer ${
                  isActive
                    ? "bg-primary text-on-primary rounded-full px-5 py-1 scale-102 shadow-subtle"
                    : "text-primary opacity-70 hover:bg-bg-base/50 px-4 py-1 rounded-full"
                }`}
              >
                <span
                  className="material-symbols-outlined text-[24px]"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {tab.icon}
                </span>
                <span className="font-vietnam text-[11px] font-semibold mt-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

      </div>
    </div>
  );
}

