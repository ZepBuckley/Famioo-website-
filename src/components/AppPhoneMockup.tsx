import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Home,
  MessageCircle,
  Plus,
  User,
  Heart,
  Check,
  Bell,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  MapPin,
  Send,
  Image as ImageIcon,
  CheckCircle2,
  Circle,
  Pin,
  Sun,
  Smile,
  Users,
  Settings,
  LogOut,
  Award,
  Cake,
} from 'lucide-react';
import { FamiooMark } from './FamiooMark';
import { MonthlyRecap } from './MonthlyRecap';
import { MomentFeedCard } from './MomentFeedCard';
import { BottomNav } from './BottomNav';
import {
  INITIAL_TASKS,
  INITIAL_POLL,
  INITIAL_CALENDAR_PLANS,
  INITIAL_CHAT,
  INITIAL_MEMBERS,
} from '../data/mockData';
import leoParkPhoto from '../assets/images/regenerated_image_1788285963599.jpg';
import { TaskItem, FamilyPoll, CalendarEventItem, ChatMessage, FamilyMember } from '../types';

interface AppPhoneMockupProps {
  screenType: 'welcome' | 'home' | 'calendar' | 'chat' | 'profile';
  isInteractive?: boolean;
  onOpenLiveSimulator?: (screenType: string) => void;
}

export const AppPhoneMockup: React.FC<AppPhoneMockupProps> = ({
  screenType,
  isInteractive = false,
  onOpenLiveSimulator,
}) => {
  // Local state for interactive preview inside the phone
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [poll, setPoll] = useState<FamilyPoll>(INITIAL_POLL);
  const [selectedDay, setSelectedDay] = useState('24');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState('');
  const [chattingAs, setChattingAs] = useState<string>('mem-sarah');
  const [likedMoment, setLikedMoment] = useState(true);

  const toggleTask = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleVote = (optionId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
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
  };

  const handleQuickPrompt = (promptText: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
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
  };

  return (
    <div
      onClick={() => onOpenLiveSimulator && onOpenLiveSimulator(screenType)}
      className="relative w-full max-w-[310px] sm:max-w-[325px] h-[640px] sm:h-[660px] bg-[#FCFAF7] rounded-[42px] p-3 shadow-phone border-[7px] border-[#1A1A2E] flex flex-col justify-between overflow-hidden cursor-pointer select-none transition-transform hover:scale-[1.02] duration-300 group"
      id={`phone-mockup-${screenType}`}
    >
      {/* Top Phone Notch / Dynamic Speaker Island */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#1A1A2E] rounded-full z-40 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#374151] mr-3" />
        <div className="w-8 h-1 rounded-full bg-[#374151]" />
      </div>

      {/* Screen View Container */}
      <div className="w-full h-full bg-[#FCFAF7] rounded-[32px] overflow-hidden flex flex-col pt-5 pb-1 relative">
        {/* ========================================================= */}
        {/* 1. WELCOME SCREEN (Initial Page)                          */}
        {/* ========================================================= */}
        {screenType === 'welcome' && (
          <div className="h-full flex flex-col justify-between bg-white text-left animate-in fade-in duration-200">
            {/* Top image with rounded top corners */}
            <div className="relative w-full h-[270px] shrink-0 overflow-hidden rounded-t-[26px]">
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=80"
                alt="Family picnic with little moments"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Subtle bottom gradient to ensure text contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              
              {/* Bottom-left tag */}
              <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-white text-[10px] font-semibold tracking-[0.18em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] shadow-xs" />
                <span className="drop-shadow-sm">LITTLE MOMENTS MATTER</span>
              </div>
            </div>

            {/* Content Body: Logo, Editorial Title, Subtitle */}
            <div className="px-5 pt-3.5 pb-2.5 flex-1 flex flex-col justify-between">
              <div>
                {/* Brand Mark + Title Row */}
                <div className="flex items-center gap-2 mb-2">
                  <FamiooMark size={18} />
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#111827]">
                    FAMIOO
                  </span>
                </div>

                {/* Editorial Heading */}
                <h3
                  className="text-[28px] sm:text-[30px] font-normal text-[#111827] leading-[1.08] tracking-tight"
                  style={{ fontFamily: "'Fraunces', 'Newsreader', Georgia, serif" }}
                >
                  A softer way <br />
                  to stay <span className="italic text-[#587B60]">close.</span>
                </h3>

                {/* Subtitle */}
                <p className="text-[12px] sm:text-[12.5px] text-[#4B5563] mt-2.5 leading-[1.45]">
                  Share the everyday, make plans together, and keep your family rhythm in one happy place.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 mt-auto pt-2">
                <button
                  type="button"
                  className="w-full py-3.5 px-4.5 rounded-[16px] bg-[#587B60] hover:bg-[#4B6B52] text-white font-medium text-[13.5px] transition-all flex items-center justify-between shadow-[0_6px_18px_rgba(88,123,96,0.3)] cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLiveSimulator?.('home');
                  }}
                >
                  <span>Connect your family</span>
                  <ArrowRight size={16} strokeWidth={2.2} />
                </button>

                <button
                  type="button"
                  className="w-full py-1 text-center text-[12px] font-normal text-[#4B5563] hover:text-[#111827] transition-colors cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLiveSimulator?.('home');
                  }}
                >
                  I already have an account
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* 2. HOME FEED SCREEN                                       */}
        {/* ========================================================= */}
        {screenType === 'home' && (
          <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
            {/* Home Header */}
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
                  className="w-7 h-7 rounded-full bg-[#F4F2EB] border border-[#E5E1D8] flex items-center justify-center text-[#5C574F]"
                  aria-label="Family notifications"
                >
                  <Bell size={13} />
                </button>
                <div className="w-7 h-7 rounded-full overflow-hidden border border-[#5A7A61] bg-[#FEF3C7] flex items-center justify-center text-[#B45309] font-bold text-[11px]">
                  M
                </div>
              </div>
            </div>

            {/* Scrollable Feed Stream */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3.5 pb-16 no-scrollbar">
              {/* Monthly Recap Component */}
              <MonthlyRecap
                month="April"
                familyName="The Smiths"
                momentsCount={42}
                tasksDoneCount={18}
                milestonesCount={3}
              />

              {/* Date divider */}
              <div className="flex items-center justify-between px-1 text-[11px] font-bold uppercase tracking-wider text-[#8E8A82]">
                <span>Tue, Apr 28</span>
                <span className="text-[#6B8F71] normal-case font-semibold text-[11.5px] flex items-center">
                  View day <ChevronRight size={12} />
                </span>
              </div>

              {/* Moments Highlight Banner */}
              <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="w-6 h-6 rounded-full bg-[#E5EFE6] text-[#3D5A42] flex items-center justify-center font-bold text-[10px]">
                    S
                  </div>
                  <span className="text-[11.5px] font-bold text-[#1A1A2E]">
                    Sam shared a new moment
                  </span>
                </div>
                <p className="text-[12.5px] text-[#5C574F] italic mb-2">
                  &ldquo;Sunday market with my favourite people.&rdquo;
                </p>
                <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&w=800&q=80"
                    alt="Family moments"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Today's Tasks Section */}
              <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#6B8F71]" />
                    <h4 className="text-[13px] font-bold text-[#1A1A2E]">Today at home</h4>
                  </div>
                  <span className="text-[10px] font-bold bg-[#F4F2EB] text-[#6B7280] px-2 py-0.5 rounded-full">
                    {tasks.filter((t) => !t.completed).length} remaining
                  </span>
                </div>

                <div className="space-y-1.5">
                  {tasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={(e) => toggleTask(task.id, e)}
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

              {/* Family Poll Card */}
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
                        onClick={(e) => handleVote(opt.id, e)}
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

              {/* Moment Feed Card: Leo Taking 5 Steps */}
              <MomentFeedCard
                id="leo-steps-card"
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
              />
            </div>

            {/* Bottom Nav */}
            <BottomNav
              active="home"
              onHome={() => {}}
              onCalendar={() => onOpenLiveSimulator?.('calendar')}
              onChat={() => onOpenLiveSimulator?.('chat')}
              onProfile={() => onOpenLiveSimulator?.('profile')}
              unreadChatCount={3}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* 3. CALENDAR SCREEN                                        */}
        {/* ========================================================= */}
        {screenType === 'calendar' && (
          <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
            {/* Calendar Header */}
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
                className="w-7 h-7 rounded-full bg-[#F4F2EB] border border-[#E5E1D8] flex items-center justify-center text-[#5C574F]"
              >
                <Bell size={13} />
              </button>
            </div>

            {/* Scrollable Calendar Body */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3.5 pb-16 no-scrollbar">
              {/* Sun badge banner */}
              <div className="bg-[#FEF9E7] border border-[#FDE68A] rounded-[14px] p-2.5 flex items-center gap-2 text-[#92400E]">
                <Sun size={16} className="text-[#D97706] shrink-0" />
                <span className="text-[11.5px] font-semibold">
                  A gentle Tuesday · 3 shared plans for today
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
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDay(item.date);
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

              {/* Timeline Events for Selected Day */}
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8A82]">
                    Timeline Schedule
                  </span>
                  <span className="text-[10px] text-[#6B8F71] font-bold">3 items</span>
                </div>

                {INITIAL_CALENDAR_PLANS.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    className={`bg-white rounded-[14px] border border-[#E5E1D8] p-3 shadow-xs transition-all event-card--${event.color}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-bold text-[#6B8F71] font-mono">
                        {event.time}
                      </span>
                      <span className="text-[9.5px] font-semibold text-[#8E8A82] bg-[#FAF9F5] px-2 py-0.5 rounded-full border border-[#EFECE6]">
                        {event.color === 'sage' ? 'Routine' : event.color === 'coral' ? 'Lessons' : 'Family'}
                      </span>
                    </div>
                    <h4 className="text-[13px] font-bold text-[#1A1A2E] leading-tight">
                      {event.title}
                    </h4>
                    <p className="text-[11px] text-[#6B7280] mt-0.5">{event.detail}</p>
                  </div>
                ))}
              </div>

              {/* Before the day ends section */}
              <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-3 shadow-xs">
                <h4 className="text-[12px] font-bold text-[#1A1A2E] mb-2">
                  Before the day ends
                </h4>
                <div className="space-y-1.5">
                  {tasks.slice(0, 2).map((t) => (
                    <div
                      key={t.id}
                      onClick={(e) => toggleTask(t.id, e)}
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

            {/* Bottom Nav */}
            <BottomNav
              active="calendar"
              onHome={() => onOpenLiveSimulator?.('home')}
              onCalendar={() => {}}
              onChat={() => onOpenLiveSimulator?.('chat')}
              onProfile={() => onOpenLiveSimulator?.('profile')}
              unreadChatCount={3}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* 4. FAMILY CHAT SCREEN                                     */}
        {/* ========================================================= */}
        {screenType === 'chat' && (
          <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
            {/* Chat Top Header with facepile */}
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

            {/* Chatting As Ribbon Switcher */}
            <div className="px-3 py-1 bg-[#F4F2EB] border-b border-[#E5E1D8] flex items-center justify-between text-[10.5px]">
              <span className="text-[#8E8A82] font-semibold">Chatting as:</span>
              <div className="flex gap-1">
                {INITIAL_MEMBERS.slice(0, 3).map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setChattingAs(member.id);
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

            {/* Chat Message Stream */}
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
                    {/* Reactions pills */}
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

              {/* Quick family prompt chips */}
              <div className="pt-1">
                <span className="text-[9.5px] font-bold text-[#8E8A82] uppercase tracking-wider block mb-1">
                  Quick Responses
                </span>
                <div className="flex flex-wrap gap-1">
                  {[
                    'Dinner is ready! 🍲',
                    'On my way home 🚗',
                    'Proud of you! ⭐',
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => handleQuickPrompt(p, e)}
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

            {/* Bottom Nav */}
            <BottomNav
              active="chat"
              onHome={() => onOpenLiveSimulator?.('home')}
              onCalendar={() => onOpenLiveSimulator?.('calendar')}
              onChat={() => {}}
              onProfile={() => onOpenLiveSimulator?.('profile')}
              unreadChatCount={0}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* 5. PROFILE & SANCTUARY SCREEN                             */}
        {/* ========================================================= */}
        {screenType === 'profile' && (
          <div className="h-full flex flex-col justify-between relative bg-[#FAF9F5]">
            {/* Scrollable Profile View */}
            <div className="flex-1 overflow-y-auto pb-16 no-scrollbar">
              {/* Cover Banner */}
              <div className="relative h-24 bg-gradient-to-r from-[#6B8F71] to-[#48684F] overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]" />
                <div className="absolute top-2 right-2">
                  <span className="text-[9.5px] font-bold text-white/90 bg-black/20 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    The Smiths Sanctuary
                  </span>
                </div>
              </div>

              {/* Avatar and Header Info */}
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

              {/* 3 Rhythm Stats */}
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

              {/* Subscription Card */}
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

            {/* Bottom Nav */}
            <BottomNav
              active="profile"
              onHome={() => onOpenLiveSimulator?.('home')}
              onCalendar={() => onOpenLiveSimulator?.('calendar')}
              onChat={() => onOpenLiveSimulator?.('chat')}
              onProfile={() => {}}
              unreadChatCount={3}
            />
          </div>
        )}
      </div>

      {/* Screen Title Pill underneath for quick identification */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-3 py-0.5 rounded-full text-white text-[9.5px] font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Click to open live sandbox
      </div>
    </div>
  );
};
