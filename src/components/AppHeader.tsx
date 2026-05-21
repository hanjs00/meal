/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface AppHeaderProps {
  onNotifyClick?: () => void;
  title?: string;
  hasNotificationBadge?: boolean;
}

export default function AppHeader({
  onNotifyClick,
  title = "씨마스고등학교 급식",
  hasNotificationBadge = true,
}: AppHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 h-14 bg-card-white border-b border-outline-variant/30 shadow-sm mx-auto max-w-[420px]">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary font-bold">restaurant</span>
        <h1 className="font-gmarket-bold text-[17px] tracking-tight text-on-surface">
          {title}
        </h1>
      </div>
      <button
        onClick={onNotifyClick}
        className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-base/70 transition-colors active:scale-95 cursor-pointer text-on-surface"
        aria-label="알림센터"
      >
        <span className="material-symbols-outlined text-[24px]">notifications</span>
        {hasNotificationBadge && (
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full" />
        )}
      </button>
    </header>
  );
}
