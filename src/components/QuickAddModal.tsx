import React, { useState, useRef, type FormEvent, type ChangeEvent, type DragEvent } from "react";
import {
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock,
  Clock3,
  Heart,
  ListTodo,
  MapPin,
  Sparkles,
  Trash2,
  UsersRound,
  Utensils,
  BookOpen,
  X,
} from "lucide-react";
import type { CalendarEventItem } from "../types";

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (taskTitle: string) => void;
  onAddPlan?: (plan: CalendarEventItem) => void;
  onNotice: (msg: string) => void;
}

const ACCENT_COLORS: { id: "sage" | "coral" | "olive" | "blue" | "rose" | "amber"; bg: string; label: string }[] = [
  { id: "sage", bg: "#6B8F71", label: "Sage" },
  { id: "coral", bg: "#D4A373", label: "Coral" },
  { id: "olive", bg: "#48684F", label: "Olive" },
  { id: "blue", bg: "#5B8DB8", label: "Blue" },
  { id: "rose", bg: "#C87D7D", label: "Rose" },
  { id: "amber", bg: "#D9822B", label: "Amber" },
];

const ICON_OPTIONS: { id: CalendarEventItem["iconType"]; icon: typeof UsersRound; label: string }[] = [
  { id: "users", icon: UsersRound, label: "Family" },
  { id: "sparkles", icon: Sparkles, label: "Activity" },
  { id: "clock", icon: Clock3, label: "Routine" },
  { id: "map", icon: MapPin, label: "Location" },
  { id: "utensils", icon: Utensils, label: "Food/Dinner" },
  { id: "heart", icon: Heart, label: "Special" },
  { id: "book", icon: BookOpen, label: "Study" },
];

export function QuickAddModal({
  isOpen,
  onClose,
  onAddTask,
  onAddPlan,
  onNotice,
}: QuickAddModalProps) {
  const [tab, setTab] = useState<"moment" | "task" | "plan">("plan");
  const [taskText, setTaskText] = useState("");

  // Plan scheduling state
  const [planTitle, setPlanTitle] = useState("");
  const [planDate, setPlanDate] = useState("24");
  const [customDate, setCustomDate] = useState("2026-04-24");
  const [planTime, setPlanTime] = useState("15:30");
  const [planDetail, setPlanDetail] = useState("");
  const [planColor, setPlanColor] = useState<CalendarEventItem["color"]>("sage");
  const [planIcon, setPlanIcon] = useState<CalendarEventItem["iconType"]>("users");

  // Moment Media & Caption state
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"image" | "video" | null>(null);
  const [mediaName, setMediaName] = useState<string>("");
  const [caption, setCaption] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileSelect = (file: File) => {
    if (!file) return;
    const isVid = file.type.startsWith("video/");
    const isImg = file.type.startsWith("image/");
    if (!isVid && !isImg) {
      onNotice("Please select a photo or video file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    setMediaType(isVid ? "video" : "image");
    setMediaName(file.name);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const clearMedia = () => {
    if (mediaUrl) {
      URL.revokeObjectURL(mediaUrl);
    }
    setMediaUrl(null);
    setMediaType(null);
    setMediaName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const resetAll = () => {
    clearMedia();
    setCaption("");
    setTaskText("");
    setPlanTitle("");
    setPlanDetail("");
    setPlanDate("24");
    setCustomDate("2026-04-24");
    setPlanTime("15:30");
  };

  const handleCustomDateChange = (val: string) => {
    setCustomDate(val);
    if (val) {
      const parts = val.split("-");
      if (parts.length === 3) {
        setPlanDate(parts[2].replace(/^0/, ""));
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (tab === "task" && taskText.trim()) {
      onAddTask(taskText.trim());
      resetAll();
      onClose();
    } else if (tab === "moment") {
      const msg = caption.trim()
        ? `New moment shared: "${caption.trim().slice(0, 32)}${caption.length > 32 ? "..." : ""}"`
        : "New family moment shared! 🎉";
      onNotice(msg);
      resetAll();
      onClose();
    } else if (tab === "plan" && planTitle.trim()) {
      const newPlanItem: CalendarEventItem = {
        id: `plan-${Date.now()}`,
        title: planTitle.trim(),
        date: planDate,
        time: planTime || "12:00",
        detail: planDetail.trim() || "Family shared plan",
        color: planColor,
        iconType: planIcon,
      };
      if (onAddPlan) {
        onAddPlan(newPlanItem);
      }
      onNotice(
        `Scheduled "${planTitle.trim()}" for April ${planDate} at ${planTime || "12:00"}`
      );
      resetAll();
      onClose();
    }
  };

  return (
    <div className="quick-add-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="quick-add-sheet"
        onClick={(e) => e.stopPropagation()}
        id="quick-add-modal"
      >
        <div className="quick-add-handle" />
        <div className="quick-add-header">
          <h3>Add to your family space</h3>
          <button className="icon-close cursor-pointer" onClick={onClose} aria-label="Close sheet" type="button">
            <X size={18} />
          </button>
        </div>

        <div className="quick-add-tabs">
          <button
            type="button"
            className={`tab-pill cursor-pointer ${tab === "plan" ? "is-active" : ""}`}
            onClick={() => setTab("plan")}
            id="quick-add-tab-plan"
          >
            <CalendarDays size={14} /> Plan
          </button>
          <button
            type="button"
            className={`tab-pill cursor-pointer ${tab === "moment" ? "is-active" : ""}`}
            onClick={() => setTab("moment")}
            id="quick-add-tab-moment"
          >
            <Camera size={14} /> Moment
          </button>
          <button
            type="button"
            className={`tab-pill cursor-pointer ${tab === "task" ? "is-active" : ""}`}
            onClick={() => setTab("task")}
            id="quick-add-tab-task"
          >
            <ListTodo size={14} /> Task
          </button>
        </div>

        <form onSubmit={handleSubmit} className="quick-add-body">
          {/* PLAN SCHEDULER TAB */}
          {tab === "plan" && (
            <div className="plan-create-container">
              {/* 1. What needs to be scheduled / Title */}
              <div className="plan-section-block">
                <label className="field-label" htmlFor="new-plan-title-input">
                  What are you scheduling?
                </label>
                <div className="field-control">
                  <span className="field-icon">
                    <CalendarDays size={16} />
                  </span>
                  <input
                    id="new-plan-title-input"
                    type="text"
                    value={planTitle}
                    onChange={(e) => setPlanTitle(e.target.value)}
                    placeholder="e.g. Maya's piano lesson, Dentist visit, Sunday dinner..."
                    autoFocus
                  />
                </div>
              </div>

              {/* 2. Unified Date & Time Selection */}
              <div className="plan-section-block">
                <label className="field-label" htmlFor="plan-date-select">
                  Date & Time
                </label>
                <div className="unified-inputs-row">
                  <div className="plan-input-card flex-1">
                    <CalendarDays size={15} className="text-[#6B8F71] shrink-0" />
                    <input
                      id="plan-date-select"
                      type="date"
                      value={customDate}
                      onChange={(e) => handleCustomDateChange(e.target.value)}
                      className="text-xs"
                      title="Select date"
                      aria-label="Select date"
                    />
                  </div>
                  <div className="plan-input-card flex-1">
                    <Clock size={15} className="text-[#6B8F71] shrink-0" />
                    <input
                      id="plan-time-input"
                      type="time"
                      value={planTime}
                      onChange={(e) => setPlanTime(e.target.value)}
                      className="text-xs"
                      title="Select time"
                      aria-label="Select time"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Caption & Details */}
              <div className="plan-section-block">
                <label className="field-label" htmlFor="new-plan-detail-input">
                  Caption & details (what needed doing)
                </label>
                <div className="caption-input-wrapper">
                  <textarea
                    id="new-plan-detail-input"
                    className="caption-textarea"
                    placeholder="e.g. Studio 2 · brings sheet music and notebook, pick up at 4:30 PM"
                    rows={2}
                    maxLength={200}
                    value={planDetail}
                    onChange={(e) => setPlanDetail(e.target.value)}
                  />
                  <div className="caption-footer">
                    <span className="caption-hint">Will appear on the calendar timeline</span>
                    <span className="caption-count">{planDetail.length}/200</span>
                  </div>
                </div>
              </div>

              {/* 4. Color Tag & Category Icon */}
              <div className="plan-accent-row">
                <div>
                  <span className="text-[10.5px] font-bold text-[#8C867B] uppercase tracking-wider block mb-1">
                    Theme Color
                  </span>
                  <div className="color-swatches">
                    {ACCENT_COLORS.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        className={`color-swatch-btn ${planColor === col.id ? "is-selected" : ""}`}
                        style={{ backgroundColor: col.bg }}
                        onClick={() => setPlanColor(col.id)}
                        title={col.label}
                        aria-label={`Select ${col.label} color`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-[10.5px] font-bold text-[#8C867B] uppercase tracking-wider block mb-1 text-right">
                    Icon
                  </span>
                  <div className="icon-swatches">
                    {ICON_OPTIONS.slice(0, 4).map((item) => {
                      const IconComp = item.icon;
                      const isSelected = planIcon === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={`icon-swatch-btn ${isSelected ? "is-selected" : ""}`}
                          onClick={() => setPlanIcon(item.id)}
                          title={item.label}
                          aria-label={`Select ${item.label} icon`}
                        >
                          <IconComp size={13} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MOMENT TAB */}
          {tab === "moment" && (
            <div className="moment-create-container">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                id="moment-file-input"
                onChange={handleInputChange}
              />
              {!mediaUrl ? (
                <div className="camera-emoji-uploader" id="camera-upload-trigger">
                  <button
                    type="button"
                    className="camera-emoji-circle-btn"
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload photo or video"
                    aria-label="Upload photo or video"
                  >
                    <Camera size={24} className="camera-icon-drawing" strokeWidth={2} />
                  </button>
                </div>
              ) : (
                <div className="media-preview-container" id="moment-media-preview">
                  {mediaType === "image" ? (
                    <img
                      src={mediaUrl}
                      alt="Uploaded preview"
                      className="media-preview-img"
                    />
                  ) : (
                    <video
                      src={mediaUrl}
                      controls
                      playsInline
                      className="media-preview-video"
                    />
                  )}
                  <div className="media-preview-bar">
                    <span className="media-preview-name truncate max-w-[200px]">
                      {mediaName || (mediaType === "image" ? "Photo attached" : "Video attached")}
                    </span>
                    <button
                      type="button"
                      className="media-preview-remove"
                      onClick={clearMedia}
                      title="Remove photo/video"
                      aria-label="Remove photo or video"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              )}
              <div className="captions-container" id="moment-captions-container">
                <label className="field-label" htmlFor="moment-caption-input">
                  Caption
                </label>
                <div className="caption-input-wrapper">
                  <input
                    id="moment-caption-input"
                    type="text"
                    className="caption-input-single"
                    placeholder="Write a caption for your moment..."
                    maxLength={300}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                  />
                  <div className="caption-footer">
                    <span className="caption-hint">Share a memory or thought with your family</span>
                    <span className="caption-count">{caption.length}/300</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TASK TAB */}
          {tab === "task" && (
            <div>
              <label className="field-label" htmlFor="new-task-input">
                What needs doing?
              </label>
              <div className="field-control">
                <span className="field-icon">
                  <CheckCircle2 size={16} />
                </span>
                <input
                  id="new-task-input"
                  type="text"
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  placeholder="e.g. Water garden plants"
                  autoFocus
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="primary-button quick-add-submit cursor-pointer"
            disabled={
              (tab === "task" && !taskText.trim()) ||
              (tab === "plan" && !planTitle.trim()) ||
              (tab === "moment" && !mediaUrl && !caption.trim())
            }
          >
            <span>
              {tab === "task"
                ? "Add to today's tasks"
                : tab === "plan"
                ? "Schedule family plan"
                : "Share moment with family"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
