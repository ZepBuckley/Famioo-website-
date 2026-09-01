import type { ReactNode } from "react";

export type Screen =
  | "splash"
  | "initial"
  | "signup"
  | "login"
  | "setup"
  | "home"
  | "calendar"
  | "chat"
  | "profile";

export interface FormState {
  signupName: string;
  signupEmail: string;
  signupPassword: string;
  loginEmail: string;
  loginPassword: string;
  familyName: string;
  profileName: string;
}

export interface TaskItem {
  id: string;
  title: string;
  time?: string;
  assignee: string;
  assigneeColor?: string;
  completed: boolean;
}

export interface PollOption {
  id: string;
  label: string;
  votes: number;
  votedByMe?: boolean;
}

export interface FamilyPoll {
  question: string;
  totalVotes: number;
  options: PollOption[];
}

export interface CalendarEvent {
  id: string;
  time: string;
  title: string;
  location?: string;
  note?: string;
  tag: string;
  tagColor: string;
}

export interface CalendarEventItem {
  id: string;
  date: string; // e.g. "24" or "2026-04-24"
  time: string; // e.g. "08:15"
  title: string;
  detail: string; // caption / what needed doing
  color: "sage" | "coral" | "olive" | "blue" | "rose" | "amber";
  iconType: "users" | "sparkles" | "clock" | "map" | "utensils" | "heart" | "book";
}

export interface ChatReaction {
  emoji: string;
  count: number;
  userReacted?: boolean;
}

export interface ChatMessage {
  id: string;
  sender?: string;
  senderId?: string;
  senderName?: string;
  senderRole?: string;
  avatar?: string;
  avatarUrl?: string;
  avatarText?: string;
  avatarBg?: string;
  avatarColor?: string;
  time?: string;
  timestamp?: string;
  text: string;
  image?: string;
  photoUrl?: string;
  reactions?: ChatReaction[];
  isMe?: boolean;
  isPinned?: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  status: "online" | "away" | "offline";
  statusText?: string;
  avatarUrl?: string;
  avatarText: string;
  avatarBg: string;
  avatarColor: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  familyType?: string;
  members?: string;
}

export interface WaitlistSubmission {
  firstName: string;
  email: string;
  position: number;
  referralCode: string;
  date: string;
}
