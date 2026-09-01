import React, { useState, useEffect } from "react";
import {
  X,
  Share2,
  Play,
  Pause,
  Download,
  Check,
  Award,
  Cake,
  Sparkles,
  ChevronRight,
  Heart,
  Volume2,
  VolumeX,
  Camera,
  Calendar,
  MessageCircle,
  Copy,
  ArrowDownToLine,
  RefreshCw,
} from "lucide-react";

export interface MonthlyRecapProps {
  month?: string;
  familyName?: string;
  momentsCount?: number;
  tasksDoneCount?: number;
  milestonesCount?: number;
  onNotice?: (message: string) => void;
  onNavigateGallery?: () => void;
}

interface PhotoHighlight {
  id: string;
  title: string;
  emoji: string;
  url: string;
  date: string;
  likes: number;
  author: string;
  tags: string[];
}

interface MilestoneItem {
  id: string;
  title: string;
  date: string;
  photosCount: number;
  icon: "piano" | "birthday";
  description: string;
  photos: string[];
  commentsCount: number;
}

const SAMPLE_PHOTO_HIGHLIGHTS: PhotoHighlight[] = [
  {
    id: "sweet-treats",
    title: "Sweet treats",
    emoji: "🍦",
    url: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=800&q=80",
    date: "April 18, 2026",
    likes: 14,
    author: "Mom (Sarah)",
    tags: ["Leo", "Ice Cream", "Sunny Afternoon"],
  },
  {
    id: "weekend-hike",
    title: "Weekend hike",
    emoji: "🥾",
    url: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80",
    date: "April 14, 2026",
    likes: 18,
    author: "Dad (David)",
    tags: ["Family Trip", "Trail", "Blue Ridge"],
  },
  {
    id: "art-session",
    title: "Art session",
    emoji: "🎨",
    url: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
    date: "April 21, 2026",
    likes: 11,
    author: "Leo",
    tags: ["Watercolor", "Crafts", "Living Room"],
  },
  {
    id: "buddys-day",
    title: "Buddy's day",
    emoji: "🐶",
    url: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    date: "April 25, 2026",
    likes: 22,
    author: "Sarah",
    tags: ["Buddy", "Park", "Fetch"],
  },
];

const SAMPLE_MILESTONES: MilestoneItem[] = [
  {
    id: "piano-recital",
    title: "Maya's First Piano Recital",
    date: "April 12th",
    photosCount: 4,
    icon: "piano",
    description:
      "Maya played Beethoven's 'Ode to Joy' flawlessly in front of 80 people at the City Conservatory. Grandma and Grandpa surprised her with flowers afterwards!",
    photos: [
      "https://images.unsplash.com/photo-1520523839898-50712825e617?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=800&q=80",
    ],
    commentsCount: 9,
  },
  {
    id: "sarah-birthday",
    title: "Sarah's Garden Birthday",
    date: "April 28th",
    photosCount: 12,
    icon: "birthday",
    description:
      "A magical garden tea party with homemade strawberry shortcake, backyard games, and celebration with close friends.",
    photos: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80",
    ],
    commentsCount: 15,
  },
];

const ALL_GALLERY_PHOTOS = [
  ...SAMPLE_PHOTO_HIGHLIGHTS,
  {
    id: "p5",
    title: "Sunday Pancake Breakfast",
    emoji: "🥞",
    url: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80",
    date: "April 5, 2026",
    likes: 16,
    author: "Dad",
    tags: ["Breakfast", "Sunday"],
  },
  {
    id: "p6",
    title: "Gardening with Grandma",
    emoji: "🌱",
    url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80",
    date: "April 9, 2026",
    likes: 19,
    author: "Sarah",
    tags: ["Spring", "Flowers"],
  },
];

export function MonthlyRecap({
  month = "April",
  familyName = "The Smiths",
  momentsCount = 42,
  tasksDoneCount = 18,
  milestonesCount = 3,
  onNotice,
}: MonthlyRecapProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const [downloadState, setDownloadState] = useState<"idle" | "downloading" | "completed">("idle");
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Modals state
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(12);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoHighlight | null>(null);
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneItem | null>(null);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<"all" | "milestones" | "favorites">("all");
  const [showShareModal, setShowShareModal] = useState(false);

  // Video progress animation when playing
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showVideoModal && isPlayingVideo) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 450);
    }
    return () => clearInterval(interval);
  }, [showVideoModal, isPlayingVideo]);

  // Handle Download Monthly Movie action
  const handleDownloadMovie = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (downloadState === "downloading") return;
    setDownloadState("downloading");
    setDownloadProgress(10);
    onNotice?.("Preparing your 4K Monthly Movie...");

    const p1 = setTimeout(() => setDownloadProgress(45), 600);
    const p2 = setTimeout(() => setDownloadProgress(82), 1400);
    const p3 = setTimeout(() => {
      setDownloadProgress(100);
      setDownloadState("completed");
      onNotice?.("🎬 April Movie saved to your camera roll!");
    }, 2200);

    return () => {
      clearTimeout(p1);
      clearTimeout(p2);
      clearTimeout(p3);
    };
  };

  const handleShareRecap = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setShowShareModal(true);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    onNotice?.("Family recap link copied to clipboard!");
    setShowShareModal(false);
  };

  // If user dismissed recap, provide subtle restore pill
  if (isDismissed) {
    return (
      <div className="recap-collapsed-pill" id="recap-collapsed-pill">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[#6B8F71]" />
          <span className="font-semibold text-[13px] text-[#1A1A2E]">
            {month} Recap for {familyName}
          </span>
        </div>
        <button
          onClick={() => setIsDismissed(false)}
          className="text-[#6B8F71] text-[12px] font-bold underline hover:text-[#5A7A61] cursor-pointer"
          id="show-recap-btn"
          type="button"
        >
          View Recap
        </button>
      </div>
    );
  }

  return (
    <section
      className="monthly-recap-container"
      aria-label={`${month} monthly recap`}
      id="monthly-recap-section"
    >
      {/* Top Header Row with Close & Share */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsDismissed(true);
            onNotice?.("Recap minimized. You can expand it anytime.");
          }}
          className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B7280] hover:bg-[#E5EFE6] hover:text-[#1A1A2E] transition-colors cursor-pointer"
          aria-label="Dismiss monthly recap"
          id="recap-close-btn"
          type="button"
        >
          <X size={18} />
        </button>
        <button
          onClick={handleShareRecap}
          className="flex items-center gap-1.5 text-[13px] font-semibold text-[#6B8F71] hover:text-[#5A7A61] transition-colors px-2 py-1 rounded-lg hover:bg-[#E5EFE6] cursor-pointer"
          id="recap-share-btn"
          type="button"
        >
          <Share2 size={15} />
          <span>Share Recap</span>
        </button>
      </div>

      {/* Main Title & Subtitle */}
      <div className="mb-4">
        <h1
          className="text-[26px] font-normal text-[#1A1A2E] leading-tight tracking-tight"
          style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
        >
          {month} in {familyName.replace(/^The\s+/i, "the ")}
          {!familyName.toLowerCase().includes("family") ? " Family" : ""}
        </h1>
        <p className="text-[13px] text-[#6B7280] mt-1 leading-relaxed">
          A busy but joyful month with {momentsCount} new memories captured.
        </p>
      </div>

      {/* Featured Video Highlight Card */}
      <div
        className="relative w-full h-[180px] rounded-[16px] overflow-hidden mb-4 cursor-pointer shadow-[0_4px_16px_rgba(0,0,0,0.08)] group"
        onClick={(e) => {
          e.stopPropagation();
          setShowVideoModal(true);
        }}
        id="recap-video-card"
        role="button"
        tabIndex={0}
        aria-label="Play April Highlight Movie"
        onKeyDown={(e) => e.key === "Enter" && setShowVideoModal(true)}
      >
        <img
          src="https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&w=1000&q=80"
          alt={`${month} Family Highlight Video`}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
        {/* Big Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[52px] h-[52px] rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1A1A2E] shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
            <Play size={22} className="ml-1 fill-[#1A1A2E]" />
          </div>
        </div>
        {/* Video Duration Badge */}
        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-2 py-0.5 rounded-md tracking-wide">
          0:45
        </div>
        {/* Top left teaser */}
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm text-white text-[10.5px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1.5">
          <Sparkles size={12} className="text-[#8AAA8F]" />
          <span>April Highlight Reel</span>
        </div>
      </div>

      {/* 3 Stats Segmented Card */}
      <div className="bg-white rounded-[14px] border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.04)] p-3 mb-5 grid grid-cols-3 divide-x divide-[#EFECE6] text-center">
        <div className="px-1 py-1">
          <div className="text-[24px] font-bold text-[#6B8F71] leading-none mb-1">
            {momentsCount}
          </div>
          <div className="text-[11.5px] font-medium text-[#6B7280]">Moments</div>
        </div>
        <div className="px-1 py-1">
          <div className="text-[24px] font-bold text-[#6B8F71] leading-none mb-1">
            {tasksDoneCount}
          </div>
          <div className="text-[11.5px] font-medium text-[#6B7280]">Tasks Done</div>
        </div>
        <div className="px-1 py-1">
          <div className="text-[24px] font-bold text-[#6B8F71] leading-none mb-1">
            {milestonesCount}
          </div>
          <div className="text-[11.5px] font-medium text-[#6B7280]">Milestones</div>
        </div>
      </div>

      {/* Photo Highlights Section */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#1A1A2E]">Photo Highlights</h2>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowGalleryModal(true);
            }}
            className="text-[13px] font-semibold text-[#6B7280] hover:text-[#6B8F71] transition-colors flex items-center gap-0.5 cursor-pointer"
            id="photo-highlights-see-all-btn"
          >
            <span>See All</span>
            <ChevronRight size={14} />
          </button>
        </div>
        {/* 2x2 Photo Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {SAMPLE_PHOTO_HIGHLIGHTS.map((photo) => (
            <div
              key={photo.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPhoto(photo);
              }}
              className="relative aspect-square rounded-[10px] overflow-hidden cursor-pointer group shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedPhoto(photo)}
              id={`photo-highlight-${photo.id}`}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <span className="text-white text-[12.5px] font-semibold drop-shadow-sm line-clamp-1">
                  {photo.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Major Milestones Section */}
      <div className="mb-5">
        <h2 className="text-[16px] font-bold text-[#1A1A2E] mb-3">Major Milestones</h2>
        <div className="bg-white rounded-[14px] border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden divide-y divide-[#F0EDE6]">
          {SAMPLE_MILESTONES.map((milestone) => (
            <div
              key={milestone.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMilestone(milestone);
              }}
              className="p-3.5 flex items-center gap-3 cursor-pointer hover:bg-[#F9F8F5] transition-colors group"
              role="button"
              tabIndex={0}
              id={`milestone-card-${milestone.id}`}
              onKeyDown={(e) => e.key === "Enter" && setSelectedMilestone(milestone)}
            >
              {/* Icon Badge */}
              <div
                className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${
                  milestone.icon === "piano"
                    ? "bg-[#FEF3C7] text-[#D97706]"
                    : "bg-[#D1FAE5] text-[#059669]"
                }`}
              >
                {milestone.icon === "piano" ? (
                  <Award size={20} />
                ) : (
                  <Cake size={20} />
                )}
              </div>
              {/* Title and date info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-[14px] font-bold text-[#1A1A2E] group-hover:text-[#6B8F71] transition-colors truncate">
                  {milestone.title}
                </h3>
                <p className="text-[12px] text-[#6B7280] mt-0.5">
                  {milestone.date} · {milestone.photosCount} Photos attached
                </p>
              </div>
              <ChevronRight
                size={16}
                className="text-[#9CA3AF] group-hover:text-[#6B8F71] group-hover:translate-x-0.5 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Download Monthly Movie Button */}
      <div className="mb-2">
        <button
          type="button"
          onClick={handleDownloadMovie}
          disabled={downloadState === "downloading"}
          className={`w-full h-[48px] rounded-[24px] text-white font-semibold text-[15px] flex items-center justify-center gap-2 transition-all shadow-[0_6px_18px_rgba(107,143,113,0.35)] cursor-pointer ${
            downloadState === "completed"
              ? "bg-[#4E7654] hover:bg-[#436748]"
              : downloadState === "downloading"
              ? "bg-[#5A7A61] cursor-wait opacity-95"
              : "bg-[#6B8F71] hover:bg-[#5A7A61] active:scale-[0.99]"
          }`}
          id="download-monthly-movie-btn"
          aria-label="Download Monthly Movie"
        >
          {downloadState === "downloading" ? (
            <>
              <RefreshCw size={18} className="animate-spin" />
              <span>Generating April Movie ({downloadProgress}%)...</span>
            </>
          ) : downloadState === "completed" ? (
            <>
              <Check size={19} strokeWidth={2.6} />
              <span>Movie Saved to Photos!</span>
            </>
          ) : (
            <>
              <Download size={19} strokeWidth={2.4} />
              <span>Download Monthly Movie</span>
            </>
          )}
        </button>
      </div>

      {/* ----------------- MODALS & LIGHTBOXES ----------------- */}
      {/* 1. Full Video Highlight Player Modal */}
      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          id="video-player-modal"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative w-full max-w-sm bg-[#1A1A2E] rounded-[20px] overflow-hidden text-white shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar in Player */}
            <div className="absolute top-0 inset-x-0 p-3.5 flex items-center justify-between z-20 bg-gradient-to-b from-black/70 to-transparent">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#8AAA8F] font-bold">
                  {month} 2026 Movie
                </span>
                <h4 className="text-[14px] font-semibold">{familyName} Moments</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer"
                id="close-video-modal-btn"
              >
                <X size={16} />
              </button>
            </div>
            {/* Video Canvas Simulation */}
            <div className="relative aspect-[9/16] max-h-[440px] w-full bg-black overflow-hidden flex items-center justify-center">
              <img
                src={
                  videoProgress < 25
                    ? SAMPLE_PHOTO_HIGHLIGHTS[0].url
                    : videoProgress < 50
                    ? SAMPLE_PHOTO_HIGHLIGHTS[1].url
                    : videoProgress < 75
                    ? SAMPLE_PHOTO_HIGHLIGHTS[2].url
                    : SAMPLE_PHOTO_HIGHLIGHTS[3].url
                }
                alt="Montage slide"
                className="w-full h-full object-cover transition-all duration-700 scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <div className="absolute bottom-16 inset-x-4 text-center">
                <span className="inline-block bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[12px] font-medium text-[#E5EFE6] mb-1">
                  {videoProgress < 25
                    ? "Ice Cream Smiles 🍦"
                    : videoProgress < 50
                    ? "Mountain Adventures 🌲"
                    : videoProgress < 75
                    ? "Weekend Art & Creativity 🎨"
                    : "Buddy Catching Sunbeams 🐶"}
                </span>
                <p className="text-[11px] text-white/70">
                  Music: Acoustic Morning · Folk Strum
                </p>
              </div>
            </div>
            {/* Video Controls Bar */}
            <div className="p-3.5 bg-[#141424] space-y-2.5">
              <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden cursor-pointer">
                <div
                  className="bg-[#6B8F71] h-full transition-all duration-300"
                  style={{ width: `${videoProgress}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    {isPlayingVideo ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                  >
                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <span className="text-[11px] text-white/60 font-mono">
                    0:{Math.floor((videoProgress / 100) * 45).toString().padStart(2, "0")} / 0:45
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadMovie}
                  className="px-3 py-1.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-[12px] font-semibold flex items-center gap-1.5 shadow cursor-pointer"
                >
                  <Download size={13} />
                  <span>Save HD</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
          id="photo-lightbox-modal"
        >
          <div
            className="relative w-full max-w-sm bg-white rounded-[20px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-black">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 flex items-center justify-center cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl">{selectedPhoto.emoji}</span>
                  <h3 className="text-[17px] font-bold text-[#1A1A2E]">
                    {selectedPhoto.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1 text-[#6B8F71] text-[13px] font-bold bg-[#E5EFE6] px-2.5 py-1 rounded-full">
                  <Heart size={14} className="fill-[#6B8F71]" />
                  <span>{selectedPhoto.likes}</span>
                </div>
              </div>
              <p className="text-[12.5px] text-[#6B7280] mb-3">
                Captured by {selectedPhoto.author} on {selectedPhoto.date}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selectedPhoto.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium bg-[#F4F2EB] text-[#5C574F] px-2 py-0.5 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onNotice?.(`"${selectedPhoto.title}" saved to favorites!`);
                  setSelectedPhoto(null);
                }}
                className="w-full py-2.5 rounded-[12px] bg-[#6B8F71] text-white font-semibold text-[13.5px] hover:bg-[#5A7A61] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart size={15} />
                <span>Save to Family Album</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Milestone Detail Modal */}
      {selectedMilestone && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedMilestone(null)}
          id="milestone-detail-modal"
        >
          <div
            className="relative w-full max-w-sm bg-white rounded-[22px] overflow-hidden shadow-2xl max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#EFECE6] flex items-center justify-between bg-[#FCFAF7]">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${
                    selectedMilestone.icon === "piano"
                      ? "bg-[#FEF3C7] text-[#D97706]"
                      : "bg-[#D1FAE5] text-[#059669]"
                  }`}
                >
                  {selectedMilestone.icon === "piano" ? <Award size={18} /> : <Cake size={18} />}
                </div>
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Major Milestone
                  </span>
                  <h3 className="text-[15px] font-bold text-[#1A1A2E] leading-tight">
                    {selectedMilestone.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMilestone(null)}
                className="w-7 h-7 rounded-full bg-[#EFECE6] text-[#5C574F] hover:bg-[#E5E1D8] flex items-center justify-center cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto space-y-4">
              <div className="flex items-center gap-3 text-[12px] text-[#6B7280]">
                <span className="flex items-center gap-1">
                  <Calendar size={13} className="text-[#6B8F71]" />
                  {selectedMilestone.date}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Camera size={13} className="text-[#6B8F71]" />
                  {selectedMilestone.photosCount} Photos
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={13} className="text-[#6B8F71]" />
                  {selectedMilestone.commentsCount} Cheers
                </span>
              </div>
              <p className="text-[13.5px] text-[#2C2A29] leading-relaxed bg-[#F8F9FA] p-3 rounded-[12px] border border-[#EFECE6]">
                {selectedMilestone.description}
              </p>
              <div>
                <h4 className="text-[12px] font-bold text-[#1A1A2E] uppercase tracking-wider mb-2">
                  Attached Memory Roll ({selectedMilestone.photos.length})
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {selectedMilestone.photos.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-[10px] overflow-hidden border border-[#E5E1D8] shadow-sm"
                    >
                      <img
                        src={imgUrl}
                        alt={`Milestone photo ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-3.5 border-t border-[#EFECE6] bg-[#FCFAF7] flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onNotice?.(`Sent 🎉 congratulations for ${selectedMilestone.title}!`);
                  setSelectedMilestone(null);
                }}
                className="flex-1 py-2.5 rounded-[12px] bg-[#6B8F71] text-white text-[13px] font-semibold hover:bg-[#5A7A61] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Send Family Cheer 💖</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Full Gallery "See All" Modal */}
      {showGalleryModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowGalleryModal(false)}
          id="monthly-gallery-modal"
        >
          <div
            className="relative w-full max-w-md bg-white rounded-[22px] overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#EFECE6] flex items-center justify-between bg-[#FCFAF7]">
              <div>
                <h3 className="text-[17px] font-bold text-[#1A1A2E]">
                  {month} Photo Album ({ALL_GALLERY_PHOTOS.length})
                </h3>
                <p className="text-[12px] text-[#6B7280]">
                  Every memory captured by the {familyName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGalleryModal(false)}
                className="w-8 h-8 rounded-full bg-[#EFECE6] text-[#5C574F] hover:bg-[#E5E1D8] flex items-center justify-center cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="flex gap-1.5 px-4 pt-3 pb-2 border-b border-[#F0EDE6] bg-white">
              {(["all", "milestones", "favorites"] as const).map((filterKey) => (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setGalleryFilter(filterKey)}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                    galleryFilter === filterKey
                      ? "bg-[#6B8F71] text-white"
                      : "bg-[#F4F2EB] text-[#5C574F] hover:bg-[#E8E4DA]"
                  }`}
                >
                  {filterKey}
                </button>
              ))}
            </div>
            <div className="p-4 overflow-y-auto grid grid-cols-2 gap-2.5 max-h-[55vh]">
              {ALL_GALLERY_PHOTOS.filter((p) => {
                if (galleryFilter === "favorites") return p.likes > 15;
                return true;
              }).map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => {
                    setSelectedPhoto(photo);
                    setShowGalleryModal(false);
                  }}
                  className="relative aspect-square rounded-[12px] overflow-hidden cursor-pointer group shadow-sm"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-white text-[11.5px] font-semibold">
                    <span className="truncate">{photo.title}</span>
                    <span className="flex items-center gap-0.5 text-[10.5px] bg-black/40 px-1.5 py-0.5 rounded">
                      <Heart size={10} className="fill-white" />
                      {photo.likes}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-[#EFECE6] bg-[#FCFAF7] flex justify-between items-center">
              <span className="text-[12px] text-[#6B7280]">
                {ALL_GALLERY_PHOTOS.length} photos ready for download
              </span>
              <button
                type="button"
                onClick={() => {
                  onNotice?.("Downloading all high-res photos (ZIP)...");
                  setShowGalleryModal(false);
                }}
                className="px-3.5 py-1.5 bg-[#6B8F71] text-white text-[12px] font-semibold rounded-lg hover:bg-[#5A7A61] flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowDownToLine size={13} />
                <span>Export ZIP</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Share Recap Modal */}
      {showShareModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowShareModal(false)}
          id="share-recap-modal"
        >
          <div
            className="relative w-full max-w-xs bg-white rounded-[20px] p-5 shadow-2xl text-center space-y-4 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-[#E5EFE6] text-[#6B8F71] flex items-center justify-center mx-auto">
              <Share2 size={24} />
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-[#1A1A2E]">
                Share {month} Recap
              </h3>
              <p className="text-[12.5px] text-[#6B7280] mt-1">
                Send this month&apos;s highlights to grandparents, cousins, and close friends.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="w-full py-2.5 rounded-[12px] bg-[#6B8F71] text-white font-semibold text-[13.5px] hover:bg-[#5A7A61] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Copy size={16} />
                <span>Copy Secret Family Link</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotice?.("Recap snapshot saved as image postcard!");
                  setShowShareModal(false);
                }}
                className="w-full py-2.5 rounded-[12px] bg-[#F4F2EB] text-[#1A1A2E] font-semibold text-[13.5px] hover:bg-[#EAE6DD] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download size={16} />
                <span>Save Recap as Story Card</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setShowShareModal(false)}
              className="text-[12px] font-semibold text-[#6B7280] hover:text-[#1A1A2E] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
