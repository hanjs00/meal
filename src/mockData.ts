/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealData, getWeekDates, formatDateKey } from "./types";

/**
 * Generates a full week of dual meals (Lunch & Dinner) for Monday to Friday,
 * dynamically bound to the current week's actual dates.
 */
export function generateMockMeals(referenceDate: Date): MealData[] {
  const weekDates = getWeekDates(referenceDate); // Monday to Friday (5 dates)

  const meals: MealData[] = [];
  const schoolName = "씨마스고등학교";

  // Mon-Fri labels
  const days = ["월", "화", "수", "목", "금"];

  // Monday Data
  const monDate = weekDates[0];
  const monKey = formatDateKey(monDate);
  meals.push(
    {
      id: `mon-lunch-${monKey}`,
      schoolName,
      date: monDate,
      dateKey: monKey,
      dayOfWeek: "월",
      mealType: "중식",
      title: "수제치즈돈까스 정식",
      dishes: ["수제치즈돈까스", "새우필라프", "팽이버섯된장국", "단호박샐러드", "배추김치", "요구르트"],
      totalCalories: 845,
      nutrition: { kcal: 845, protein: 32, carbohydrate: 110, fat: 25 },
      allergens: ["대두", "밀", "돼지고기", "우유", "토마토"],
    },
    {
      id: `mon-dinner-${monKey}`,
      schoolName,
      date: monDate,
      dateKey: monKey,
      dayOfWeek: "월",
      mealType: "석식",
      title: "참치마요 소보로덮밥",
      dishes: ["참치마요덮밥", "미니 가쓰오우동", "타코야끼", "단무지무침", "배추김치", "감귤오렌지주스"],
      totalCalories: 780,
      nutrition: { kcal: 780, protein: 24, carbohydrate: 112, fat: 20 },
      allergens: ["난류", "대두", "밀", "우유"],
    }
  );

  // Tuesday Data
  const tueDate = weekDates[1];
  const tueKey = formatDateKey(tueDate);
  meals.push(
    {
      id: `tue-lunch-${tueKey}`,
      schoolName,
      date: tueDate,
      dateKey: tueKey,
      dayOfWeek: "화",
      mealType: "중식",
      title: "매콤돈육강정 & 계란국",
      dishes: ["친환경현미밥", "맑은계란국", "매콤돈육강정", "숙주미나리무침", "깍두기", "조각참외"],
      totalCalories: 810,
      nutrition: { kcal: 810, protein: 28, carbohydrate: 105, fat: 18 },
      allergens: ["난류", "대두", "밀", "돼지고기"],
    },
    {
      id: `tue-dinner-${tueKey}`,
      schoolName,
      date: tueDate,
      dateKey: tueKey,
      dayOfWeek: "화",
      mealType: "석식",
      title: "얼큰순두부찌개 & 너비아니",
      dishes: ["찰흑미밥", "얼큰순두부찌개", "수제너비아니구이", "감자채볶음", "겉절이김치", "초코우유"],
      totalCalories: 740,
      nutrition: { kcal: 740, protein: 26, carbohydrate: 98, fat: 22 },
      allergens: ["대두", "밀", "우유", "쇠고기"],
    }
  );

  // Wednesday Data
  const wedDate = weekDates[2];
  const wedKey = formatDateKey(wedDate);
  meals.push(
    {
      id: `wed-lunch-${wedKey}`,
      schoolName,
      date: wedDate,
      dateKey: wedKey,
      dayOfWeek: "수",
      mealType: "중식",
      title: "오리훈제볶음 & 소고기무국",
      dishes: ["귀리혼합잡곡밥", "한우소고기무국", "오리훈제볶음", "무쌈", "치커리유자무침", "총각김치", "멜론"],
      totalCalories: 865,
      nutrition: { kcal: 865, protein: 35, carbohydrate: 102, fat: 24 },
      allergens: ["대두", "밀", "쇠고기", "아황산류"],
    },
    {
      id: `wed-dinner-${wedKey}`,
      schoolName,
      date: wedDate,
      dateKey: wedKey,
      dayOfWeek: "수",
      mealType: "석식",
      title: "치즈불닭덮밥 & 유부국",
      dishes: ["치즈불닭덮밥", "가쓰오유부장국", "고구마튀김", "부추무침", "배추김치", "애플망고주스"],
      totalCalories: 795,
      nutrition: { kcal: 795, protein: 29, carbohydrate: 110, fat: 19 },
      allergens: ["대두", "밀", "닭고기", "우유"],
    }
  );

  // Thursday Data
  const thuDate = weekDates[3];
  const thuKey = formatDateKey(thuDate);
  meals.push(
    {
      id: `thu-lunch-${thuKey}`,
      schoolName,
      date: thuDate,
      dateKey: thuKey,
      dayOfWeek: "목",
      mealType: "중식",
      title: "등갈비김치찜 & 계란말이",
      dishes: ["기장밥", "쇠고기미역국", "우리돈등갈비김치찜", "야채계란말이", "콩나물무침", "석박지", "사과푸딩"],
      totalCalories: 830,
      nutrition: { kcal: 830, protein: 34, carbohydrate: 96, fat: 26 },
      allergens: ["난류", "대두", "밀", "돼지고기", "쇠고기"],
    },
    {
      id: `thu-dinner-${thuKey}`,
      schoolName,
      date: thuDate,
      dateKey: thuKey,
      dayOfWeek: "목",
      mealType: "석식",
      title: "베이컨크림파스타 & 마늘빵",
      dishes: ["베이컨크림파스타", "양송이스프", "마늘바게트빵", "수제피클", "배추김치", "포도에이드"],
      totalCalories: 815,
      nutrition: { kcal: 815, protein: 22, carbohydrate: 120, fat: 28 },
      allergens: ["난류", "우유", "대두", "밀", "돼지고기"],
    }
  );

  // Friday Data
  const friDate = weekDates[4];
  const friKey = formatDateKey(friDate);
  meals.push(
    {
      id: `fri-lunch-${friKey}`,
      schoolName,
      date: friDate,
      dateKey: friKey,
      dayOfWeek: "금",
      mealType: "중식",
      title: "치즈부대찌개 & 떡갈비조림",
      dishes: ["압착귀리밥", "얼큰치즈부대찌개", "수제떡갈비조림", "김가루실파무침", "배추김치", "유기농식혜"],
      totalCalories: 850,
      nutrition: { kcal: 850, protein: 31, carbohydrate: 108, fat: 23 },
      allergens: ["대두", "밀", "돼지고기", "우유"],
    },
    {
      id: `fri-dinner-${friKey}`,
      schoolName,
      date: friDate,
      dateKey: friKey,
      dayOfWeek: "금",
      mealType: "석식",
      title: "스팸마요덮밥 & 맑은어묵국",
      dishes: ["스팸마요덮밥", "모둠어묵구이국", "치즈해시브라운", "부추겉절이", "깍두기", "야크루트"],
      totalCalories: 790,
      nutrition: { kcal: 790, protein: 20, carbohydrate: 115, fat: 25 },
      allergens: ["난류", "대두", "밀", "돼지고기", "우유"],
    }
  );

  return meals;
}

// Interactive items for the nutrition calculator (based on dishes to select/deselect)
export interface SelectableDish {
  name: string;
  kcal: number;
  carbohydrate: number;
  protein: number;
  fat: number;
  category: "밥류" | "국/찌개" | "반찬" | "디저트";
  icon: string;
}

export function getSelectableDishesForMeal(meal: MealData): SelectableDish[] {
  // We can map dishes of a meal to specific nutritional items
  // Let's create a realistic breakdown helper
  return meal.dishes.map((dish, index) => {
    let category: "밥류" | "국/찌개" | "반찬" | "디저트" = "반찬";
    let icon = "restaurant";
    
    // Simple heuristic categorizer
    if (dish.includes("밥") || dish.includes("필라프") || dish.includes("덮밥")) {
      category = "밥류";
      icon = "rice_bowl";
    } else if (dish.includes("국") || dish.includes("찌개") || dish.includes("스프") || dish.includes("탕")) {
      category = "국/찌개";
      icon = "soup_kitchen";
    } else if (dish.includes("요구르트") || dish.includes("주스") || dish.includes("푸딩") || dish.includes("우유") || dish.includes("참외") || dish.includes("멜론") || dish.includes("식혜") || dish.includes("야쿠르트") || dish.includes("에이드")) {
      category = "디저트";
      icon = "icecream";
    }

    // Proportionally distribute calories and macros
    const baseKcal = meal.totalCalories;
    const count = meal.dishes.length;
    let share = 1 / count;

    // Apply some weight based on category to make it realistic
    if (category === "밥류") share *= 1.3;
    if (category === "국/찌개") share *= 0.8;
    if (category === "디저트") share *= 0.5;

    // Normalize share
    const totalWeight = meal.dishes.reduce((acc, d) => {
      if (d.includes("밥") || d.includes("필라프") || d.includes("덮밥")) return acc + 1.3;
      if (d.includes("국") || d.includes("찌개") || d.includes("스프") || d.includes("탕")) return acc + 0.8;
      if (d.includes("요구르트") || d.includes("주스") || d.includes("푸딩") || d.includes("우유") || d.includes("참외") || d.includes("멜론") || d.includes("식혜") || d.includes("야쿠르트") || d.includes("에이드")) return acc + 0.5;
      return acc + 1.0;
    }, 0);

    const actualShare = (category === "밥류" ? 1.3 : category === "국/찌개" ? 0.8 : category === "디저트" ? 0.5 : 1.0) / totalWeight;

    return {
      name: dish,
      kcal: Math.round(meal.totalCalories * actualShare),
      protein: Math.round(meal.nutrition.protein * actualShare),
      carbohydrate: Math.round(meal.nutrition.carbohydrate * actualShare),
      fat: Math.round(meal.nutrition.fat * actualShare),
      category,
      icon,
    };
  });
}
