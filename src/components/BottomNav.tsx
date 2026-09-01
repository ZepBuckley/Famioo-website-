import React from "react";
import { CalendarDays, Home, MessagesSquare, Plus, User } from "lucide-react";

interface BottomNavProps {
  active: "home" | "calendar" | "chat" | "profile" | "welcome";
  onHome: () => void;
  onCalendar: () => void;
  onChat: () => void;
  onProfile: () => void;
  onAdd?: () => void;
  unreadChatCount?: number;
}

export function BottomNav({
  active,
  onHome,
  onCalendar,
  onChat,
  onProfile,
  onAdd,
  unreadChatCount = 3,
}: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {/* 1. Home */}
      <button
        className={active === "home" ? "nav-item is-active" : "nav-item"}
        onClick={onHome}
        aria-current={active === "home" ? "page" : undefined}
        id="nav-home-btn"
        type="button"
      >
        <Home size={19} strokeWidth={active === "home" ? 2.4 : 1.8} />
        <span>Home</span>
      </button>

      {/* 2. Calendar */}
      <button
        className={active === "calendar" ? "nav-item is-active" : "nav-item"}
        onClick={onCalendar}
        aria-current={active === "calendar" ? "page" : undefined}
        id="nav-calendar-btn"
        type="button"
      >
        <CalendarDays size={19} strokeWidth={active === "calendar" ? 2.4 : 1.8} />
        <span>Calendar</span>
      </button>

      {/* 3. Integrated Center Add Button */}
      <div className="nav-add-container">
        <button
          className="nav-add-btn"
          aria-label="Add a moment or task"
          onClick={onAdd || onHome}
          id="nav-add-btn"
          type="button"
        >
          <Plus size={20} strokeWidth={2.6} />
        </button>
      </div>

      {/* 4. Chat */}
      <button
        className={active === "chat" ? "nav-item is-active" : "nav-item"}
        onClick={onChat}
        aria-current={active === "chat" ? "page" : undefined}
        id="nav-chat-btn"
        type="button"
      >
        <div className="relative">
          <MessagesSquare size={19} strokeWidth={active === "chat" ? 2.4 : 1.8} />
          {typeof unreadChatCount === "number" && unreadChatCount > 0 && (
            <span className="nav-badge" aria-label={`${unreadChatCount} new messages`}>
              {unreadChatCount}
            </span>
          )}
        </div>
        <span>Chat</span>
      </button>

      {/* 5. Profile */}
      <button
        className={active === "profile" ? "nav-item is-active" : "nav-item"}
        onClick={onProfile}
        aria-current={active === "profile" ? "page" : undefined}
        id="nav-profile-btn"
        type="button"
      >
        <User size={19} strokeWidth={active === "profile" ? 2.4 : 1.8} />
        <span>Profile</span>
      </button>
    </nav>
  );
}
