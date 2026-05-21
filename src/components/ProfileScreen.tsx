/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";

interface ProfileScreenProps {
  onLogout?: () => void;
}

export default function ProfileScreen({ onLogout }: ProfileScreenProps) {
  // Customizable user profile state
  const [userName, setUserName] = useState<string>("김학생");
  const [userClass, setUserClass] = useState<string>("2학년 3반 15번");
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Allergies alerts dynamic tags state
  const [isAllergyEnabled, setIsAllergyEnabled] = useState<boolean>(true);
  const [allergens, setAllergens] = useState<string[]>(["우유", "땅콩"]);
  const [newAllergenInput, setNewAllergenInput] = useState<string>("");
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Daily alert state
  const [isDailyMealEnabled, setIsDailyMealEnabled] = useState<boolean>(true);

  const handleAddAllergen = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newAllergenInput.trim();
    if (clean && !allergens.includes(clean)) {
      setAllergens([...allergens, clean]);
      setNewAllergenInput("");
      setShowAddForm(false);
    }
  };

  const handleRemoveAllergen = (item: string) => {
    setAllergens(allergens.filter((a) => a !== item));
  };

  const handleLogoutAction = () => {
    if (confirm("로그아웃 하시겠습니까?")) {
      alert("로그아웃되었습니다. 씨마스고등학교 급식을 이용해 주셔서 감사합니다.");
    }
  };

  const PROFILE_AVATAR_URL =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCajsflmWcMIhDgWAoyaVgvId72oueeWXN4saMGKwyYZT2Pq2Yp4-fZmj7kdEq3H_OVTZvg8qJ7-PUCYTimaFDAyLcQEk05FnNr9_vRnjkAk1m0wQSn9zW_JzkJGe2tiw8mwGUPHIKEqmffVvY_5-KGia573B4vmy_826RxpT9SiV51U3kRMroGWeQYhvpTxIl4Ow2iaipWQZbqxF5QNL7K1Y2Dp9IxgJDjYmUVC5thqbxlOshkYthfVwCJQDUP5M7uvrMR00kiCxA";

  return (
    <div className="space-y-6 pt-2 pb-12">
      {/* Title block */}
      <section>
        <span className="font-vietnam font-semibold text-[13px] text-primary uppercase tracking-wider mb-1 block">
          내 정보 및 설정
        </span>
        <h2 className="font-gmarket-bold text-[28px] text-on-surface leading-tight">
          프로필 설정
        </h2>
      </section>

      {/* Editable Student Info Card, matching profile-gradient from HTML */}
      <section>
        <div className="bg-gradient-to-br from-card-white to-[#EEF0EA]/70 rounded-[24px] p-6 shadow-custom-card border border-white/50 relative overflow-hidden flex items-center gap-5">
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary-container/5 rounded-full blur-2xl" />

          {/* Avatar frame */}
          <div className="relative w-20 h-20 rounded-full border-2 border-primary overflow-hidden bg-card-white shrink-0 shadow-sm">
            <img
              alt="Student Avatar"
              className="w-full h-full object-cover"
              src={PROFILE_AVATAR_URL}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* User Details */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-2 py-1 border border-primary/40 rounded bg-card-white text-[15px] font-gmarket-bold focus:outline-primary"
                  placeholder="이름"
                  maxLength={10}
                />
                <input
                  type="text"
                  value={userClass}
                  onChange={(e) => setUserClass(e.target.value)}
                  className="w-full px-2 py-1 border border-primary/40 rounded bg-card-white text-[12px] font-medium focus:outline-primary text-on-surface-variant"
                  placeholder="학전 정보"
                  maxLength={18}
                />
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-[11px] bg-primary text-on-primary font-bold px-2 py-1 rounded"
                >
                  완료
                </button>
              </div>
            ) : (
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-gmarket-bold text-[22px] text-on-surface leading-none">
                    {userName}
                  </h3>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-primary hover:bg-[#EEF0EA] p-1 rounded-full transition-colors cursor-pointer"
                    aria-label="이름 편집"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                </div>
                <p className="text-[14px] text-on-surface-variant font-medium">
                  {userClass}
                </p>
                <span className="text-[11px] bg-primary/10 text-primary font-bold py-0.5 px-2 rounded-full inline-block">
                  씨마스고등학교 재학생
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Settings Panel Block: Allergies */}
      <section className="space-y-4">
        <div className="bg-card-white rounded-[22px] p-5 shadow-custom-card border border-outline-variant/20 space-y-4">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h4 className="font-gmarket-bold text-[15px] text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">warning</span>
                알레르기 알림 설정
              </h4>
              <p className="text-[12px] text-on-surface-variant font-medium leading-normal max-w-[220px]">
                오늘의 급식 식단에 알레르기 물질 포함 시 조리 카드에 경고를 강조합니다.
              </p>
            </div>

            {/* Toggle checkbox custom layout */}
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAllergyEnabled}
                onChange={() => setIsAllergyEnabled(!isAllergyEnabled)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
            </label>
          </div>

          {/* Allergens Selection Chips */}
          {isAllergyEnabled && (
            <div className="pt-2 border-t border-outline-variant/10">
              <div className="flex flex-wrap gap-1.5 items-center">
                {allergens.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleRemoveAllergen(item)}
                    className="group px-3 py-1.5 bg-[#EEF0EA] hover:bg-error/10 hover:text-error text-on-surface text-[12px] font-medium rounded-full flex items-center gap-1 transition-colors cursor-pointer"
                    title="클릭하여 제거"
                  >
                    <span>{item}</span>
                    <span className="text-[8px] opacity-40 group-hover:opacity-100 font-bold ml-1">×</span>
                  </button>
                ))}

                {showAddForm ? (
                  <form onSubmit={handleAddAllergen} className="flex gap-1">
                    <input
                      type="text"
                      value={newAllergenInput}
                      onChange={(e) => setNewAllergenInput(e.target.value)}
                      placeholder="알레르기명 (예: 대두)"
                      className="border border-outline px-2 py-1 text-[11px] rounded-lg w-[120px] focus:outline-primary bg-card-white"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="bg-primary text-on-primary text-[11px] px-2 py-1 rounded-lg font-bold"
                    >
                      추가
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="bg-[#EEF0EA] text-on-surface text-[11px] px-2 py-1 rounded-lg"
                    >
                      취소
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="px-3 py-1.5 border border-outline border-dashed text-primary text-[12px] font-semibold rounded-full flex items-center gap-1 hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">add</span>
                    추가
                  </button>
                )}
              </div>
              <p className="text-[10px] text-outline mt-2">
                * 성분을 터치하면 프로필 목록에서 지워집니다.
              </p>
            </div>
          )}
        </div>

        {/* Daily meal notifications settings */}
        <div className="bg-card-white rounded-[22px] p-5 shadow-custom-card border border-outline-variant/20 flex justify-between items-center">
          <div className="space-y-1">
            <h4 className="font-gmarket-bold text-[15px] text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">notifications_active</span>
              오늘의 급식 알림 정기 수신
            </h4>
            <p className="text-[12px] text-on-surface-variant font-medium">
              매일 아침 8시 등교 시간에 맞춰 오늘의 식단 정보를 푸시합니다.
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer select-none shrink-0">
            <input
              type="checkbox"
              checked={isDailyMealEnabled}
              onChange={() => setIsDailyMealEnabled(!isDailyMealEnabled)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-card-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
          </label>
        </div>
      </section>

      {/* Helpful Info and policy items list */}
      <section className="bg-card-white rounded-2xl overflow-hidden shadow-custom-card border border-outline-variant/20">
        <a
          href="#help"
          onClick={() => alert("씨마스고등학교 영양사실: ☎ 02-1234-5678")}
          className="flex items-center justify-between p-4 hover:bg-bg-base/35 transition-all text-on-surface border-b border-outline-variant/15 font-medium text-[14px]"
        >
          <span>고객센터 / 급식실 문의하기</span>
          <span className="material-symbols-outlined text-outline">chevron_right</span>
        </a>
        <a
          href="#terms"
          onClick={() => alert("본 웹앱은 씨마스고등학교 교육용 급식 정보 제공 전용 앱이며, 학생 맞춤 관리 및 칼로리 제안을 최우선으로 제공합니다.")}
          className="flex items-center justify-between p-4 hover:bg-bg-base/35 transition-all text-on-surface border-b border-outline-variant/15 font-medium text-[14px]"
        >
          <span>이용약관 및 개인정보기록</span>
          <span className="material-symbols-outlined text-outline">chevron_right</span>
        </a>
        <button
          onClick={handleLogoutAction}
          className="w-full flex items-center justify-between p-4 hover:bg-error/5 text-error font-semibold text-[14px] cursor-pointer"
        >
          <span>김학생 로그아웃</span>
          <span className="material-symbols-outlined">logout</span>
        </button>
      </section>

      {/* Structured clean high school meal card credits footer */}
      <footer className="pt-4 pb-12 text-center px-4 space-y-1.5">
        <p className="text-[11px] text-outline leading-relaxed">
          © 2026 씨마스고등학교 급식 / 건강하고 맛있는 학교 식단을 지원합니다.
        </p>
        <p className="text-[10px] text-outline/60">
          본 서비스의 식단 데이터는 교육법령 및 NEIS 표준 식사 가이드라인을 참조합니다.
        </p>
      </footer>
    </div>
  );
}
