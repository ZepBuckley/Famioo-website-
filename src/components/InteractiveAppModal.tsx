import React, { useState } from 'react';
import {
  X,
  Home,
  Calendar as CalendarIcon,
  MessageCircle,
  Plus,
  User,
  Heart,
  Check,
  Bell,
  Sparkles,
  ArrowRight,
  Shield,
  MapPin,
  Send,
  RotateCcw,
  CheckCircle2,
  Circle,
  Share2,
  Sun,
  Pin,
  Smile,
  Users,
  Settings,
  LogOut,
  CalendarDays,
  Camera,
  ListTodo,
  ChevronRight,
} from 'lucide-react';
import { FamiooMark } from './FamiooMark';
import { MonthlyRecap } from './MonthlyRecap';
import { MomentFeedCard } from './MomentFeedCard';
import { BottomNav } from './BottomNav';
import { QuickAddModal } from './QuickAddModal';
import {
  INITIAL_TASKS,
  INITIAL_POLL,
  INITIAL_CALENDAR_PLANS,
  INITIAL_CHAT,
  INITIAL_MEMBERS,
} from '../data/mockData';
import leoParkPhoto from '../assets/images/regenerated_image_1788285963599.jpg';
import {
  TaskItem,
  FamilyPoll,
  CalendarEventItem,
  ChatMessage,
  FamilyMember,
} from '../types';

interface InteractiveAppModalProps {
  isOpen: boolean;
  initialTab?: string;
  onClose: () => void;
  onJoinWaitlist: () => void;
}

export const InteractiveAppModal: React.FC<InteractiveAppModalProps> = ({
  isOpen,
  initialTab = 'home',
  onClose,
  onJoinWaitlist,
}) => {
  const [activeTab, setActiveTab] = useState<'welcome' | 'home' | 'calendar' | 'chat' | 'profile'>(
    (initialTab as any) || 'home'
  );

  // Live interactive state
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [plans, setPlans] = useState<CalendarEventItem[]>(INITIAL_CALENDAR_PLANS);
  const [poll, setPoll] = useState<FamilyPoll>(INITIAL_POLL);
  const [selectedDay, setSelectedDay] = useState('24');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState('');
  const [chattingAs, setChattingAs] = useState<string>('mem-sarah');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Quick Add Sheet State
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const updated = !t.completed;
          showToast(updated ? `Completed task: "${t.title}" 🎉` : `Reopened task: "${t.title}"`);
          return { ...t, completed: updated };
        }
        return t;
      })
    );
  };

  const handleVote = (optionId: string) => {
    setPoll((prev) => {
      const alreadyVoted = prev.options.some((o) => o.id === optionId && o.votedByMe);
      const newOptions = prev.options.map((opt) => {
        if (opt.id === optionId) {
          return {
            ...opt,
            votes: alreadyVoted ? opt.votes - 1 : opt.votes + 1,
            votedByMe: !alreadyVoted,
          };
        }
        return {
          ...opt,
          votes: opt.votedByMe ? opt.votes - 1 : opt.votes,
          votedByMe: false,
        };
      });
      const total = newOptions.reduce((acc, curr) => acc + curr.votes, 0);
      showToast(alreadyVoted ? "Vote removed" : "Vote recorded for family dinner! 🍽️");
      return {
        ...prev,
        totalVotes: total,
        options: newOptions,
      };
    });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const currentMember = INITIAL_MEMBERS.find((m) => m.id === chattingAs) || INITIAL_MEMBERS[0];
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: currentMember.name,
      senderId: currentMember.id,
      senderRole: currentMember.role,
      avatar: currentMember.avatarText.slice(0, 1),
      avatarUrl: currentMember.avatarUrl,
      avatarBg: currentMember.avatarBg,
      avatarColor: currentMember.avatarColor,
      time: 'Just now',
      text: chatInput.trim(),
      reactions: [],
      isMe: true,
    };
    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput('');
    showToast(`Sent message as ${currentMember.name.split(' ')[0]} 💬`);
  };

  const handleQuickPrompt = (promptText: string) => {
    const currentMember = INITIAL_MEMBERS.find((m) => m.id === chattingAs) || INITIAL_MEMBERS[0];
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: currentMember.name,
      senderId: currentMember.id,
      senderRole: currentMember.role,
      avatar: currentMember.avatarText.slice(0, 1),
      avatarUrl: currentMember.avatarUrl,
      avatarBg: currentMember.avatarBg,
      avatarColor: currentMember.avatarColor,
      time: 'Just now',
      text: promptText,
      reactions: [],
      isMe: true,
    };
    setChatMessages((prev) => [...prev, newMsg]);
    showToast(`Sent quick response as ${currentMember.name.split(' ')[0]} 💬`);
  };

  const handleAddTask = (taskTitle: string) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: taskTitle,
      time: "Today",
      assignee: "FAMILY",
      assigneeColor: "#5A7A61",
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Added task: "${taskTitle}" ✨`);
  };

  const handleAddPlan = (newPlan: CalendarEventItem) => {
    setPlans((prev) => [newPlan, ...prev]);
    showToast(`Scheduled "${newPlan.title}" for April ${newPlan.date} 📅`);
  };

  const handleResetSandbox = () => {
    setTasks(INITIAL_TASKS);
    setPlans(INITIAL_CALENDAR_PLANS);
    setPoll(INITIAL_POLL);
    setChatMessages(INITIAL_CHAT);
    setSelectedDay('24');
    setChattingAs('mem-sarah');
    showToast("Interactive sandbox state reset to default 🔄");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      id="interactive-app-sandbox-modal"
    >
      <div
        className="relative w-full max-w-4xl max-h-[96vh] bg-[#F8F7F4] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-stone-200/80 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-stone-200/80 bg-white shrink-0">
          <div className="flex items-center gap-3">
            <FamiooMark small />
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className="font-serif-editorial text-base sm:text-lg font-normal text-[#1A1A2E]"
                  style={{ fontFamily: "'Fraunces', serif" }}
                >
                  Famioo App Sandbox
                </h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E5EFE6] text-[#3D5A42] text-[10px] font-bold uppercase tracking-wider">
                  <Sparkles className="w-2.5 h-2.5" />
                  Live Preview
                </span>
              </div>
              <p className="text-[11px] text-[#6B7280]">
                Explore features, complete tasks, vote on dinner, and test chat
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleResetSandbox}
              className="p-2 rounded-full hover:bg-stone-100 text-[#6B7280] hover:text-[#1A1A2E] transition-colors cursor-pointer"
              title="Reset Sandbox Data"
              aria-label="Reset sandbox"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJoinWaitlist();
              }}
              className="px-3 sm:px-4 py-1.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5"
            >
              <span>Get Access</span>
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-200 flex items-center justify-center text-[#1A1A2E] transition-colors cursor-pointer"
              aria-label="Close modal"
              id="close-sandbox-modal-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Main Area: Screen Tabs & Interactive Phone Simulator */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
          {/* Left Column: Screen Selector & Context Details */}
          <div className="w-full lg:w-72 flex flex-col justify-between shrink-0 space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8A82] block mb-2">
                Select Sanctuary Screen
              </span>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {[
                  { id: 'welcome', label: 'Welcome & Onboarding', icon: Sparkles, desc: 'Introductory aesthetic' },
                  { id: 'home', label: 'Home Feed & Recap', icon: Home, desc: 'Moments, tasks, & digest' },
                  { id: 'calendar', label: 'Calendar Schedule', icon: CalendarDays, desc: 'Rhythm & family plans' },
                  { id: 'chat', label: 'Family Chat', icon: MessageCircle, desc: 'Realtime dialogue & cheers' },
                  { id: 'profile', label: 'Sanctuary & Profile', icon: User, desc: 'Members & vault stats' },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id as any)}
                      className={`text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                        isActive
                          ? 'bg-white border-[#6B8F71] shadow-soft text-[#1A1A2E]'
                          : 'bg-stone-50/60 border-stone-200 hover:bg-white text-[#6B7280]'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'bg-[#6B8F71] text-white'
                            : 'bg-stone-200/70 text-stone-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold block truncate leading-tight text-[#1A1A2E]">
                          {item.label}
                        </span>
                        <span className="text-[10px] text-[#8E8A82] truncate block">
                          {item.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Add Action Trigger */}
            <div className="p-3.5 bg-white rounded-2xl border border-stone-200/80 shadow-2xs space-y-2">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B8F71] block">
                Quick Actions
              </span>
              <button
                type="button"
                onClick={() => setIsQuickAddOpen(true)}
                className="w-full py-2 px-3 rounded-xl bg-[#E5EFE6] hover:bg-[#D5E5D7] text-[#3D5A42] font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus size={14} strokeWidth={2.6} />
                <span>Add Plan, Moment, or Task</span>
              </button>
            </div>
          </div>

          {/* Right Column: Phone Frame with Live Interactive View */}
          <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[640px] sm:h-[680px] bg-[#FCFAF7] rounded-[44px] p-3.5 shadow-2xl border-[8px] border-[#1A1A2E] flex flex-col justify-between overflow-hidden shrink-0">
            {/* Top Phone Notch / Dynamic Speaker Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-4 bg-[#1A1A2E] rounded-full z-40 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#374151] mr-3" />
              <div className="w-10 h-1 rounded-full bg-[#374151]" />
            </div>

            {/* Toast Notification Banner inside phone */}
            {toastMessage && (
              <div className="absolute top-8 left-4 right-4 z-50 bg-[#1A1A2E] text-white px-3 py-2 rounded-xl text-[11px] font-semibold flex items-center justify-between shadow-xl animate-in slide-in-from-top duration-200">
                <span className="truncate">{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => setToastMessage(null)}
                  className="text-white/60 hover:text-white ml-2"
                >
                  <X size={12} />
                </button>
              </div>
            )}

            {/* Screen Inner Canvas */}
            <div className="w-full h-full bg-[#FCFAF7] rounded-[32px] overflow-hidden flex flex-col pt-5 pb-1 relative">
              {/* 1. WELCOME SCREEN */}
              {activeTab === 'welcome' && (
                <div className="h-full flex flex-col justify-between bg-white text-left animate-in fade-in duration-200">
                  {/* Top image with rounded top corners */}
                  <div className="relative w-full h-[280px] shrink-0 overflow-hidden rounded-t-[26px]">
                    <img
                      src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=80"
                      alt="Family picnic with little moments"
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    {/* Subtle bottom gradient to ensure text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    
                    {/* Bottom-left tag */}
                    <div className="absolute bottom-3.5 left-4 flex items-center gap-1.5 text-white text-[10px] font-semibold tracking-[0.18em] uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] shadow-xs" />
                      <span className="drop-shadow-sm">LITTLE MOMENTS MATTER</span>
                    </div>
                  </div>

                  {/* Content Body: Logo, Editorial Title, Subtitle */}
                  <div className="px-5 pt-4 pb-3 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand Mark + Title Row */}
                      <div className="flex items-center gap-2 mb-2.5">
                        <FamiooMark size={18} />
                        <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#111827]">
                          FAMIOO
                        </span>
                      </div>

                      {/* Editorial Heading */}
                      <h3
                        className="text-[29px] sm:text-[31px] font-normal text-[#111827] leading-[1.08] tracking-tight"
                        style={{ fontFamily: "'Fraunces', 'Newsreader', Georgia, serif" }}
                      >
                        A softer way <br />
                        to stay <span className="italic text-[#587B60]">close.</span>
                      </h3>

                      {/* Subtitle */}
                      <p className="text-[12.5px] sm:text-[13px] text-[#4B5563] mt-2.5 leading-[1.45]">
                        Share the everyday, make plans together, and keep your family rhythm in one happy place.
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2.5 mt-auto pt-3">
                      <button
                        type="button"
                        className="w-full py-3.5 px-4.5 rounded-[16px] bg-[#587B60] hover:bg-[#4B6B52] text-white font-medium text-[14px] transition-all flex items-center justify-between shadow-[0_6px_18px_rgba(88,123,96,0.3)] cursor-pointer"
                        onClick={() => setActiveTab('home')}
                      >
                        <span>Connect your family</span>
                        <ArrowRight size={16} strokeWidth={2.2} />
                      </button>

                      <button
                        type="button"
                        className="w-full py-1 text-center text-[12.5px] font-normal text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
                        onClick={() => setActiveTab('home')}
                      >
                        I already have an account
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. HOME SCREEN */}
              {activeTab === 'home' && (
                <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
                  <div className="px-3.5 pt-2 pb-2.5 border-b border-[#EFECE6] bg-[#FCFAF7] flex items-center justify-between shrink-0">
                    <div>
                      <h3
                        className="text-[17px] font-normal text-[#1A1A2E] leading-tight"
                        style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
                      >
                        Good morning, Maya
                      </h3>
                      <p className="text-[10.5px] font-bold text-[#8E8A82] uppercase tracking-wider">
                        The Smiths
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => showToast("No new alerts. Sanctuary is peaceful. 🌿")}
                        className="w-7 h-7 rounded-full bg-[#F4F2EB] border border-[#E5E1D8] flex items-center justify-center text-[#5C574F]"
                      >
                        <Bell size={13} />
                      </button>
                      <div className="w-7 h-7 rounded-full overflow-hidden border border-[#5A7A61] bg-[#FEF3C7] flex items-center justify-center text-[#B45309] font-bold text-[11px]">
                        M
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-3.5 pb-16 no-scrollbar">
                    {/* Monthly Recap */}
                    <MonthlyRecap
                      month="April"
                      familyName="The Smiths"
                      momentsCount={42}
                      tasksDoneCount={18}
                      milestonesCount={3}
                      onNotice={showToast}
                    />

                    {/* Date banner */}
                    <div className="flex items-center justify-between px-1 text-[11px] font-bold uppercase tracking-wider text-[#8E8A82]">
                      <span>Tue, Apr 28</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('calendar')}
                        className="text-[#6B8F71] normal-case font-semibold text-[11.5px] flex items-center cursor-pointer"
                      >
                        View day <ChevronRight size={12} />
                      </button>
                    </div>

                    {/* Today's Tasks */}
                    <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#6B8F71]" />
                          <h4 className="text-[13px] font-bold text-[#1A1A2E]">Today at home</h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsQuickAddOpen(true)}
                          className="text-[11px] font-bold text-[#6B8F71] hover:underline flex items-center gap-0.5"
                        >
                          <Plus size={12} /> Add
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {tasks.map((task) => (
                          <div
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            className="flex items-center justify-between p-2 rounded-[10px] bg-[#FAF9F5] border border-[#F0ECE4] hover:bg-white transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5">
                              <button
                                type="button"
                                className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                                  task.completed
                                    ? 'bg-[#6B8F71] border-[#6B8F71] text-white'
                                    : 'border-[#D1D5DB] bg-white'
                                }`}
                              >
                                {task.completed && <Check size={11} strokeWidth={3} />}
                              </button>
                              <div>
                                <p
                                  className={`text-[12px] font-medium leading-tight ${
                                    task.completed ? 'line-through text-[#9CA3AF]' : 'text-[#1A1A2E]'
                                  }`}
                                >
                                  {task.title}
                                </p>
                                <p className="text-[9.5px] text-[#8E8A82]">{task.time}</p>
                              </div>
                            </div>
                            <span className="text-[9px] font-bold text-[#5A7A61] bg-[#E5EFE6] px-1.5 py-0.5 rounded">
                              {task.assignee}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Family Poll */}
                    <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B8F71]">
                          Family Poll
                        </span>
                        <span className="text-[10px] text-[#8E8A82]">
                          {poll.totalVotes} votes total
                        </span>
                      </div>
                      <h4 className="text-[13px] font-bold text-[#1A1A2E] mb-2.5">
                        {poll.question}
                      </h4>
                      <div className="space-y-1.5">
                        {poll.options.map((opt) => {
                          const pct = poll.totalVotes ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleVote(opt.id)}
                              className={`w-full relative text-left p-2 rounded-[10px] border text-[11.5px] font-semibold transition-all overflow-hidden cursor-pointer ${
                                opt.votedByMe
                                  ? 'border-[#6B8F71] bg-[#E5EFE6]/40 text-[#2D4734]'
                                  : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C574F]'
                              }`}
                            >
                              <div
                                className="absolute left-0 top-0 bottom-0 bg-[#6B8F71]/15 transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                              <div className="relative flex items-center justify-between z-10">
                                <span>{opt.label}</span>
                                <span className="text-[10px] font-bold text-[#5A7A61]">{pct}%</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Moment Feed Card */}
                    <MomentFeedCard
                      id="modal-leo-steps-card"
                      author="Mom (Sarah)"
                      authorRole="Mom"
                      avatarUrl="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                      avatarText="Mom"
                      time="10:35 AM · Park"
                      photoUrl={leoParkPhoto}
                      caption="Leo took this picture at the park today. Looks like he's having a nice time!"
                      likesCount={14}
                      commentsCount={3}
                      badge="Milestone"
                      onNotice={showToast}
                    />
                  </div>

                  <BottomNav
                    active="home"
                    onHome={() => {}}
                    onCalendar={() => setActiveTab('calendar')}
                    onChat={() => setActiveTab('chat')}
                    onProfile={() => setActiveTab('profile')}
                    onAdd={() => setIsQuickAddOpen(true)}
                    unreadChatCount={3}
                  />
                </div>
              )}

              {/* 3. CALENDAR SCREEN */}
              {activeTab === 'calendar' && (
                <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
                  <div className="px-3.5 pt-2 pb-2.5 border-b border-[#EFECE6] bg-[#FCFAF7] flex items-center justify-between shrink-0">
                    <div>
                      <span className="text-[10px] font-bold text-[#8E8A82] uppercase tracking-wider block">
                        The Smiths
                      </span>
                      <h3
                        className="text-[18px] font-normal text-[#1A1A2E] leading-tight"
                        style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
                      >
                        Tuesday, 24 April
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsQuickAddOpen(true)}
                      className="px-2.5 py-1 rounded-full bg-[#6B8F71] text-white text-[11px] font-semibold flex items-center gap-1"
                    >
                      <Plus size={13} /> Plan
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-3 space-y-3.5 pb-16 no-scrollbar">
                    <div className="bg-[#FEF9E7] border border-[#FDE68A] rounded-[14px] p-2.5 flex items-center gap-2 text-[#92400E]">
                      <Sun size={16} className="text-[#D97706] shrink-0" />
                      <span className="text-[11.5px] font-semibold">
                        A gentle Tuesday · {plans.filter((p) => p.date === selectedDay).length} shared plans
                      </span>
                    </div>

                    {/* Week Strip Selector */}
                    <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-2.5 shadow-xs">
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {[
                          { day: 'S', date: '22' },
                          { day: 'M', date: '23' },
                          { day: 'T', date: '24' },
                          { day: 'W', date: '25' },
                          { day: 'T', date: '26' },
                          { day: 'F', date: '27' },
                          { day: 'S', date: '28' },
                        ].map((item) => {
                          const isSelected = selectedDay === item.date;
                          const isToday = item.date === '24';
                          return (
                            <button
                              key={item.date}
                              type="button"
                              onClick={() => {
                                setSelectedDay(item.date);
                                showToast(`Viewing schedule for April ${item.date}`);
                              }}
                              className={`py-1.5 rounded-[10px] transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#6B8F71] text-white shadow-xs'
                                  : 'hover:bg-[#F4F2EB] text-[#5C574F]'
                              }`}
                            >
                              <span className="text-[9px] block font-bold uppercase opacity-75">
                                {item.day}
                              </span>
                              <span
                                className={`text-[13px] block font-bold mt-0.5 ${
                                  isToday && !isSelected ? 'text-[#6B8F71]' : ''
                                }`}
                              >
                                {item.date}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline Events List */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8A82]">
                          April {selectedDay} Schedule
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsQuickAddOpen(true)}
                          className="text-[10px] text-[#6B8F71] font-bold hover:underline"
                        >
                          + New Plan
                        </button>
                      </div>

                      {plans
                        .filter((p) => p.date === selectedDay || (selectedDay === '24' && ['24'].includes(p.date)))
                        .map((event) => (
                          <div
                            key={event.id}
                            className={`bg-white rounded-[14px] border border-[#E5E1D8] p-3 shadow-xs transition-all event-card--${event.color}`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[11px] font-bold text-[#6B8F71] font-mono">
                                {event.time}
                              </span>
                              <span className="text-[9.5px] font-semibold text-[#8E8A82] bg-[#FAF9F5] px-2 py-0.5 rounded-full border border-[#EFECE6]">
                                {event.color === 'sage' ? 'Routine' : event.color === 'coral' ? 'Lessons' : 'Family Plan'}
                              </span>
                            </div>
                            <h4 className="text-[13px] font-bold text-[#1A1A2E] leading-tight">
                              {event.title}
                            </h4>
                            <p className="text-[11px] text-[#6B7280] mt-0.5">{event.detail}</p>
                          </div>
                        ))}

                      {plans.filter((p) => p.date === selectedDay).length === 0 && (
                        <div className="bg-white rounded-[14px] border border-dashed border-[#E5E1D8] p-4 text-center">
                          <p className="text-[12px] text-[#8E8A82]">No plans scheduled yet for April {selectedDay}.</p>
                          <button
                            type="button"
                            onClick={() => setIsQuickAddOpen(true)}
                            className="mt-2 text-[11.5px] font-semibold text-[#6B8F71] hover:underline"
                          >
                            + Schedule a family plan
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Before the day ends section */}
                    <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                      <h4 className="text-[12px] font-bold text-[#1A1A2E] mb-2">
                        Before the day ends
                      </h4>
                      <div className="space-y-1.5">
                        {tasks.map((t) => (
                          <div
                            key={t.id}
                            onClick={() => toggleTask(t.id)}
                            className="flex items-center justify-between p-2 rounded-[8px] bg-[#FAF9F5] text-[11.5px] cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                                  t.completed ? 'bg-[#6B8F71] border-[#6B8F71] text-white' : 'border-[#D1D5DB]'
                                }`}
                              >
                                {t.completed && <Check size={9} strokeWidth={3} />}
                              </div>
                              <span className={t.completed ? 'line-through text-[#9CA3AF]' : 'text-[#1A1A2E]'}>
                                {t.title}
                              </span>
                            </div>
                            <span className="text-[9px] font-bold text-[#6B8F71]">{t.assignee}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <BottomNav
                    active="calendar"
                    onHome={() => setActiveTab('home')}
                    onCalendar={() => {}}
                    onChat={() => setActiveTab('chat')}
                    onProfile={() => setActiveTab('profile')}
                    onAdd={() => setIsQuickAddOpen(true)}
                    unreadChatCount={3}
                  />
                </div>
              )}

              {/* 4. CHAT SCREEN */}
              {activeTab === 'chat' && (
                <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
                  <div className="px-3.5 pt-2 pb-2 border-b border-[#EFECE6] bg-[#FCFAF7] flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-2.5">
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {INITIAL_MEMBERS.slice(0, 4).map((m) => (
                          <img
                            key={m.id}
                            src={m.avatarUrl}
                            alt={m.name}
                            className="inline-block h-6 w-6 rounded-full ring-1.5 ring-white object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ))}
                      </div>
                      <div>
                        <h3
                          className="text-[15px] font-normal text-[#1A1A2E] leading-tight"
                          style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
                        >
                          The Smiths
                        </h3>
                        <p className="text-[9.5px] text-[#5A7A61] font-semibold">
                          4 active in sanctuary
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#6B8F71] bg-[#E5EFE6] px-2 py-0.5 rounded-full">
                      Private
                    </span>
                  </div>

                  {/* Chatting As Switcher */}
                  <div className="px-3 py-1 bg-[#F4F2EB] border-b border-[#E5E1D8] flex items-center justify-between text-[10.5px]">
                    <span className="text-[#8E8A82] font-semibold">Chatting as:</span>
                    <div className="flex gap-1">
                      {INITIAL_MEMBERS.map((member) => (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => {
                            setChattingAs(member.id);
                            showToast(`Now chatting as ${member.name}`);
                          }}
                          className={`px-2 py-0.5 rounded-full font-bold transition-colors cursor-pointer ${
                            chattingAs === member.id
                              ? 'bg-[#6B8F71] text-white'
                              : 'bg-white text-[#5C574F] hover:bg-[#E8E4DA]'
                          }`}
                        >
                          {member.name.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pinned Reminder */}
                  <div className="mx-3 mt-2 p-2 bg-[#FEF3C7]/80 border border-[#FDE68A] rounded-[10px] flex items-center gap-2 text-[11px] text-[#92400E] shadow-2xs">
                    <Pin size={12} className="text-[#D97706] shrink-0 rotate-45" />
                    <span className="truncate font-medium">
                      📌 Sunday Family Lunch @ Grandma Rose&apos;s · 11:30 AM
                    </span>
                  </div>

                  {/* Chat Stream */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-3 pb-24 no-scrollbar">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-2 text-[12px] ${msg.isMe ? 'flex-row-reverse' : ''}`}
                      >
                        <img
                          src={
                            msg.avatarUrl ||
                            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
                          }
                          alt={msg.sender || 'Sender'}
                          className="w-6 h-6 rounded-full object-cover shrink-0 mt-0.5"
                          referrerPolicy="no-referrer"
                        />
                        <div className={`max-w-[80%] ${msg.isMe ? 'items-end' : ''}`}>
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="font-bold text-[11px] text-[#1A1A2E]">
                              {msg.sender}
                            </span>
                            <span className="text-[9px] text-[#9CA3AF]">{msg.time}</span>
                          </div>
                          <div
                            className={`p-2.5 rounded-[14px] leading-relaxed shadow-2xs ${
                              msg.isMe
                                ? 'bg-[#6B8F71] text-white rounded-tr-xs'
                                : 'bg-white text-[#1A1A2E] border border-[#E5E1D8] rounded-tl-xs'
                            }`}
                          >
                            <p>{msg.text}</p>
                            {msg.photoUrl && (
                              <div className="mt-1.5 rounded-[10px] overflow-hidden aspect-[4/3]">
                                <img
                                  src={msg.photoUrl}
                                  alt="Attached moment"
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            )}
                          </div>
                          {msg.reactions && msg.reactions.length > 0 && (
                            <div className="flex gap-1 mt-1">
                              {msg.reactions.map((r, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-0.5 text-[9.5px] bg-white border border-[#E5E1D8] px-1.5 py-0.5 rounded-full shadow-2xs"
                                >
                                  <span>{r.emoji}</span>
                                  <span className="font-bold text-[#6B7280]">{r.count}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    <div className="pt-1">
                      <span className="text-[9.5px] font-bold text-[#8E8A82] uppercase tracking-wider block mb-1">
                        Quick Responses
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {[
                          'Dinner is ready! 🍲',
                          'On my way home 🚗',
                          'Proud of you! ⭐',
                          'Can someone grab milk? 🥛',
                        ].map((p, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleQuickPrompt(p)}
                            className="text-[10px] font-semibold bg-white hover:bg-[#E5EFE6] text-[#5C574F] hover:text-[#5A7A61] border border-[#E5E1D8] px-2 py-1 rounded-full transition-colors cursor-pointer"
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Chat Composer Input */}
                  <div className="absolute bottom-[58px] left-0 right-0 p-2 bg-[#FCFAF7] border-t border-[#EFECE6] z-10">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-1.5">
                      <input
                        type="text"
                        placeholder="Message family sanctuary..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        className="flex-1 bg-white border border-[#E5E1D8] rounded-[20px] px-3 py-1.5 text-[12px] focus:outline-none focus:border-[#6B8F71] text-[#1A1A2E]"
                      />
                      <button
                        type="submit"
                        disabled={!chatInput.trim()}
                        className="w-7 h-7 rounded-full bg-[#6B8F71] text-white flex items-center justify-center disabled:opacity-40 hover:bg-[#5A7A61] transition-colors cursor-pointer"
                      >
                        <Send size={12} className="ml-0.5" />
                      </button>
                    </form>
                  </div>

                  <BottomNav
                    active="chat"
                    onHome={() => setActiveTab('home')}
                    onCalendar={() => setActiveTab('calendar')}
                    onChat={() => {}}
                    onProfile={() => setActiveTab('profile')}
                    onAdd={() => setIsQuickAddOpen(true)}
                    unreadChatCount={0}
                  />
                </div>
              )}

              {/* 5. PROFILE SCREEN */}
              {activeTab === 'profile' && (
                <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
                  <div className="flex-1 overflow-y-auto pb-16 no-scrollbar">
                    <div className="relative h-24 bg-gradient-to-r from-[#6B8F71] to-[#48684F] overflow-hidden">
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
                      <div className="absolute top-2 right-2">
                        <span className="text-[9.5px] font-bold text-white/90 bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
                          The Smiths Sanctuary
                        </span>
                      </div>
                    </div>

                    <div className="px-4 -mt-10 mb-4 text-center">
                      <div className="relative inline-block">
                        <img
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
                          alt="Sarah Smith"
                          className="w-18 h-18 rounded-full border-4 border-[#FCFAF7] object-cover shadow-md mx-auto"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#10B981] border-2 border-white" />
                      </div>
                      <h3
                        className="text-[19px] font-normal text-[#1A1A2E] mt-1"
                        style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
                      >
                        Sarah Smith
                      </h3>
                      <p className="text-[11px] text-[#5A7A61] font-bold">
                        Mom & Family Admin · 4 Members
                      </p>
                      <p className="text-[11.5px] text-[#6B7280] italic mt-1 bg-[#F4F2EB] py-1 px-3 rounded-full inline-block">
                        &ldquo;Little moments make our whole world.&rdquo;
                      </p>
                    </div>

                    {/* Rhythm Stats */}
                    <div className="mx-3.5 mb-4 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-white p-2 rounded-[12px] border border-[#E5E1D8]">
                        <span className="text-[17px] font-bold text-[#6B8F71] block">48</span>
                        <span className="text-[9.5px] text-[#8E8A82] font-semibold uppercase">Moments</span>
                      </div>
                      <div className="bg-white p-2 rounded-[12px] border border-[#E5E1D8]">
                        <span className="text-[17px] font-bold text-[#6B8F71] block">14d</span>
                        <span className="text-[9.5px] text-[#8E8A82] font-semibold uppercase">Rhythm</span>
                      </div>
                      <div className="bg-white p-2 rounded-[12px] border border-[#E5E1D8]">
                        <span className="text-[17px] font-bold text-[#6B8F71] block">12</span>
                        <span className="text-[9.5px] text-[#8E8A82] font-semibold uppercase">Plans</span>
                      </div>
                    </div>

                    {/* Household Members List */}
                    <div className="mx-3.5 mb-4 bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                      <div className="flex items-center justify-between mb-2.5">
                        <h4 className="text-[12.5px] font-bold text-[#1A1A2E]">
                          Household Members ({INITIAL_MEMBERS.length})
                        </h4>
                        <span className="text-[10px] font-bold text-[#6B8F71]">Connected</span>
                      </div>
                      <div className="space-y-2">
                        {INITIAL_MEMBERS.map((member) => (
                          <div
                            key={member.id}
                            className="flex items-center justify-between p-1.5 rounded-[10px] hover:bg-[#FAF9F5] transition-colors"
                          >
                            <div className="flex items-center gap-2.5">
                              <img
                                src={member.avatarUrl}
                                alt={member.name}
                                className="w-7 h-7 rounded-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <p className="text-[12px] font-bold text-[#1A1A2E] leading-tight">
                                  {member.name}
                                </p>
                                <p className="text-[9.5px] text-[#8E8A82]">{member.role}</p>
                              </div>
                            </div>
                            <span className="text-[9.5px] font-medium text-[#5A7A61] bg-[#E5EFE6] px-2 py-0.5 rounded-full">
                              {member.statusText}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Subscription info */}
                    <div className="mx-3.5 mb-4 bg-gradient-to-br from-[#E5EFE6] to-[#F2F7F4] border border-[#B8D4BD] rounded-[16px] p-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10.5px] font-bold text-[#3D5A42] uppercase tracking-wider">
                          Famioo Family Sanctuary
                        </span>
                        <span className="text-[10px] font-bold bg-[#6B8F71] text-white px-2 py-0.5 rounded-full">
                          Active
                        </span>
                      </div>
                      <p className="text-[12px] text-[#2D4734] font-medium">
                        Free 7-Day Trial active for all 5 household members.
                      </p>
                    </div>
                  </div>

                  <BottomNav
                    active="profile"
                    onHome={() => setActiveTab('home')}
                    onCalendar={() => setActiveTab('calendar')}
                    onChat={() => setActiveTab('chat')}
                    onProfile={() => {}}
                    onAdd={() => setIsQuickAddOpen(true)}
                    unreadChatCount={3}
                  />
                </div>
              )}
            </div>

            {/* Quick Add Modal */}
            <QuickAddModal
              isOpen={isQuickAddOpen}
              onClose={() => setIsQuickAddOpen(false)}
              onAddTask={handleAddTask}
              onAddPlan={handleAddPlan}
              onNotice={showToast}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
