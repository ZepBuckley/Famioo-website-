import React, { useState } from "react";
import {
  Heart,
  MessageSquare,
  MoreHorizontal,
  Share2,
  Bookmark,
  Send,
  Sparkles,
  Award,
  X,
  UserRound,
} from "lucide-react";

export interface MomentComment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
}

export interface MomentFeedCardProps {
  id: string;
  author: string;
  authorRole?: string;
  avatarText?: string;
  avatarUrl?: string;
  avatarBg?: string;
  time: string;
  photoUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  badge?: string;
  onNotice?: (msg: string) => void;
}

export function MomentFeedCard({
  id,
  author,
  avatarText = "Mom",
  avatarUrl,
  time,
  photoUrl,
  caption,
  likesCount: initialLikes,
  badge,
  onNotice,
}: MomentFeedCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [comments, setComments] = useState<MomentComment[]>([
    {
      id: "c1",
      author: "Dad (David)",
      avatar: "Dad",
      text: "Look at him go!! Can't wait to see the video when I get home! 🏃‍♂️",
      time: "10:42 AM",
    },
    {
      id: "c2",
      author: "Grandma Rose",
      avatar: "Gma",
      text: "Oh my darling boy! Soon he'll be running around the garden! 🌸",
      time: "11:05 AM",
    },
    {
      id: "c3",
      author: "Maya (Sister)",
      avatar: "Maya",
      text: "He was running right for the cookie tin 😂👏",
      time: "11:30 AM",
    },
  ]);

  const handleToggleLike = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (isLiked) {
      setIsLiked(false);
      setLikes((prev) => prev - 1);
    } else {
      setIsLiked(true);
      setLikes((prev) => prev + 1);
      onNotice?.(`You cheered for ${author}'s moment! 🎉`);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    const newComment: MomentComment = {
      id: `c-${Date.now()}`,
      author: "You",
      avatar: "You",
      text: commentInput.trim(),
      time: "Just now",
    };
    setComments((prev) => [...prev, newComment]);
    setCommentInput("");
    onNotice?.("Comment added to moment!");
  };

  return (
    <article
      className="bg-white rounded-[16px] border border-[#E5E1D8] shadow-[0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden mb-4 transition-shadow hover:shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
      id={`feed-moment-card-${id}`}
    >
      {/* Card Header: Avatar, Name, Time, More Options */}
      <div className="p-3.5 pb-3 flex items-center justify-between relative">
        <div className="flex items-center gap-3">
          {/* Avatar circle */}
          <div className="w-10 h-10 rounded-full overflow-hidden bg-[#F5EBE6] text-[#A66352] flex items-center justify-center border border-[#ECD9D1] select-none shadow-xs">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={author}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="font-bold text-sm text-[#3D5A42]">{avatarText}</span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4
                className="text-[15px] font-normal italic text-[#1A1A2E] leading-tight"
                style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
              >
                {author}
              </h4>
              {badge && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5A7A61] bg-[#E5EFE6] px-2 py-0.5 rounded-full">
                  <Award size={11} />
                  {badge}
                </span>
              )}
            </div>
            <p className="text-[12px] text-[#6B7280] font-normal leading-tight mt-0.5">
              {time}
            </p>
          </div>
        </div>
        {/* 3-dots Menu Button */}
        <div className="relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#6B7280] hover:text-[#1A1A2E] hover:bg-[#F4F2EB] transition-colors"
            aria-label="Moment options"
            id={`moment-more-btn-${id}`}
          >
            <MoreHorizontal size={18} />
          </button>
          {showMenu && (
            <div
              className="absolute right-0 top-9 w-44 bg-white rounded-xl shadow-xl border border-[#E5E1D8] p-1.5 z-30 animate-in fade-in zoom-in-95 duration-100"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(false);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setIsBookmarked(!isBookmarked);
                  onNotice?.(isBookmarked ? "Removed from saved" : "Saved to family album");
                }}
                className="w-full px-3 py-2 text-left text-[12.5px] font-medium text-[#1A1A2E] hover:bg-[#F4F2EB] rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Bookmark size={14} className={isBookmarked ? "fill-[#6B8F71] text-[#6B8F71]" : ""} />
                <span>{isBookmarked ? "Saved" : "Save Moment"}</span>
              </button>
              <button
                type="button"
                onClick={() => onNotice?.("Moment link copied to clipboard")}
                className="w-full px-3 py-2 text-left text-[12.5px] font-medium text-[#1A1A2E] hover:bg-[#F4F2EB] rounded-lg flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 size={14} />
                <span>Share with Family</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Moment Image */}
      <div
        className="px-3.5 cursor-pointer relative group"
        onClick={(e) => {
          e.stopPropagation();
          setShowImageModal(true);
        }}
        role="button"
        tabIndex={0}
        aria-label="View photo in full size"
        onKeyDown={(e) => e.key === "Enter" && setShowImageModal(true)}
      >
        <div className="relative rounded-[12px] overflow-hidden aspect-[4/3] bg-[#F4F2EB] border border-[#EBE8E1]">
          <img
            src={photoUrl}
            alt="Family moment"
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </div>
      </div>

      {/* Caption Text */}
      <div className="px-3.5 pt-3 pb-2">
        <p
          className="text-[#1A1A2E] leading-relaxed whitespace-pre-line font-normal text-[13.5px]"
          style={{ fontFamily: "'Libre Franklin', sans-serif" }}
        >
          {caption}
        </p>
      </div>

      {/* Card Footer: Likes & Comments Row */}
      <div className="px-3.5 py-2.5 border-t border-[#F0EDE6] flex items-center justify-between text-[#6B7280]">
        <div className="flex items-center gap-5">
          {/* Like button */}
          <button
            type="button"
            onClick={handleToggleLike}
            className={`flex items-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
              isLiked ? "text-[#E11D48]" : "text-[#5C574F] hover:text-[#E11D48]"
            }`}
            id={`like-moment-btn-${id}`}
            aria-label="Like moment"
          >
            <Heart
              size={17}
              className={`transition-transform duration-150 active:scale-125 ${
                isLiked ? "fill-[#E11D48] text-[#E11D48]" : ""
              }`}
            />
            <span>{likes}</span>
          </button>
          {/* Comments toggle button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowComments(!showComments);
            }}
            className="flex items-center gap-1.5 text-[13px] font-semibold text-[#5C574F] hover:text-[#6B8F71] transition-colors cursor-pointer"
            id={`comment-moment-btn-${id}`}
            aria-label="View comments"
          >
            <MessageSquare size={16} />
            <span>{comments.length}</span>
          </button>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(true);
            setLikes((prev) => (isLiked ? prev : prev + 1));
            onNotice?.("Cheered with joy! 🎉");
          }}
          className="text-[11.5px] font-semibold text-[#6B8F71] hover:text-[#5A7A61] flex items-center gap-1 cursor-pointer"
        >
          <Sparkles size={13} />
          <span>Cheer</span>
        </button>
      </div>

      {/* Expandable Comments Drawer */}
      {showComments && (
        <div
          className="bg-[#FAF8F5] border-t border-[#EFECE6] p-3.5 space-y-3 animate-in fade-in duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-2.5 text-[12.5px]">
                <div className="w-6 h-6 rounded-full bg-[#E2DFD7] text-[#4A4640] text-[10px] font-bold flex items-center justify-center shrink-0">
                  {comment.avatar.slice(0, 3)}
                </div>
                <div className="bg-white p-2 rounded-[10px] border border-[#EBE8E1] flex-1 shadow-xs">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-[#1A1A2E] text-[12px]">
                      {comment.author}
                    </span>
                    <span className="text-[10px] text-[#9CA3AF]">
                      {comment.time}
                    </span>
                  </div>
                  <p className="text-[#374151] leading-relaxed">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Add comment input */}
          <form onSubmit={handleAddComment} className="flex gap-2 pt-1">
            <input
              type="text"
              placeholder="Add a family cheer..."
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              className="flex-1 bg-white border border-[#E5E1D8] rounded-[20px] px-3.5 py-1.5 text-[12.5px] focus:outline-none focus:border-[#6B8F71] text-[#1A1A2E]"
            />
            <button
              type="submit"
              disabled={!commentInput.trim()}
              className="w-8 h-8 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] disabled:opacity-40 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send size={13} className="ml-0.5" />
            </button>
          </form>
        </div>
      )}

      {/* Full Photo Lightbox Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div
            className="relative max-w-sm w-full bg-white rounded-[18px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-black">
              <img
                src={photoUrl}
                alt="Moment full size"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-bold text-[14px] text-[#1A1A2E]">{author}</span>
                <span className="text-[12px] text-[#6B7280]">· {time}</span>
              </div>
              <p className="text-[13px] text-[#374151]">{caption}</p>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
