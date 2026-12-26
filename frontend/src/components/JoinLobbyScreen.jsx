import { useState } from "react";
import { User, Wifi, ArrowRight } from "lucide-react";

const AVATARS = [
  { id: 1, emoji: "🦊", bg: "bg-orange-100" },
  { id: 2, emoji: "🐼", bg: "bg-slate-100" },
  { id: 3, emoji: "🐸", bg: "bg-emerald-100" },
  { id: 4, emoji: "🐱", bg: "bg-amber-100" },
  { id: 5, emoji: "🐙", bg: "bg-rose-100" },
];

export default function JoinLobbyScreen({
  players,
  currentPlayer,
  isOnline,
  onJoin,
}) {
  const [name, setName] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;

    const chosenAvatar = AVATARS[selectedIndex].emoji;
    onJoin(cleanName, chosenAvatar);
  }

  return (
    <div className="flex flex-1 flex-col gap-5 px-4 py-5">
      {/* 1. Yellow Hero Card */}
      <div className="relative overflow-hidden rounded-2xl bg-[#FFF3B0] border-2 border-zinc-900 p-5 shadow-[0_4px_0_#18181B]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-700">
              <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
              Local Multiplayer
            </div>
            <h1 className="text-[26px] leading-tight font-extrabold text-zinc-900">
              Join the Party
            </h1>
            <p className="mt-1 text-sm font-semibold text-zinc-600">
              Same Wi-Fi. Game on.
            </p>
          </div>

          {/* Tilted Retro Controller Illustration */}
          <svg
            viewBox="0 0 90 75"
            className="h-16 w-20 shrink-0"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sparkles */}
            <path d="M18 10V18M14 14H22" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M76 8V16M72 12H80" stroke="#18181B" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="76" cy="56" r="3.5" fill="#0EA5E9" stroke="#18181B" strokeWidth="1.5" />
            {/* Controller Body */}
            <g transform="rotate(-14 45 42)">
              <rect
                x="14"
                y="24"
                width="62"
                height="34"
                rx="16"
                fill="#FF5A36"
                stroke="#18181B"
                strokeWidth="3"
              />
              {/* D-Pad */}
              <path
                d="M31 35V47M25 41H37"
                stroke="#FFF3B0"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Action Buttons */}
              <circle cx="57" cy="37" r="3" fill="#FFF3B0" stroke="#18181B" strokeWidth="1.5" />
              <circle cx="64" cy="43" r="3" fill="#FACC15" stroke="#18181B" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
      </div>

      {/* 2. Name Input + Avatar Picker Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-white border-2 border-zinc-900 p-4 shadow-[0_4px_0_#18181B]"
      >
        {/* Name Field */}
        <label
          htmlFor="playerName"
          className="mb-2 block text-sm font-bold text-zinc-900"
        >
          Your name
        </label>
        <div className="relative mb-4">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            strokeWidth={2.5}
          />
          <input
            id="playerName"
            type="text"
            maxLength={18}
            autoComplete="off"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border-2 border-zinc-900 bg-zinc-50 py-3 pl-10 pr-4 text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5A36]/30"
          />
        </div>

        {/* Avatar Picker Header */}
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-zinc-900">
            Pick your avatar
          </span>
          <span className="text-xs font-bold text-zinc-400">
            0{selectedIndex + 1}/0{AVATARS.length}
          </span>
        </div>

        {/* 5 Avatar Circles */}
        <div className="mb-5 flex items-center justify-between gap-2">
          {AVATARS.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl transition-transform cursor-pointer ${item.bg
                  } ${isSelected
                    ? "border-2 border-zinc-900 shadow-[0_3px_0_#18181B] scale-105"
                    : "border-2 border-transparent opacity-80 hover:opacity-100"
                  }`}
              >
                {item.emoji}
              </button>
            );
          })}
        </div>

        {/* Join Lobby Button */}
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A36] py-3.5 text-base font-extrabold text-zinc-900 border-2 border-zinc-900 shadow-[0_4px_0_#18181B] transition-all active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>Join Lobby</span>
          <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
        </button>

        {!isOnline && (
          <p className="mt-2.5 text-center text-xs font-semibold text-amber-600">
            Java server port 4040 par off hai (abhi preview mode chalega)
          </p>
        )}
      </form>

      {/* 3. Players in Lobby List */}
      <div className="flex flex-1 flex-col">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-zinc-900">
            Players in Lobby
          </h2>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {players.length} Online
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {players.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-zinc-300 bg-white/60 py-6 text-center text-sm font-semibold text-zinc-400">
              Abhi koi player lobby mein nahi hai...
            </div>
          ) : (
            players.map((player, index) => {
              const isYou =
                currentPlayer && currentPlayer.name === player.name;
              const avatarBg = AVATARS[index % AVATARS.length].bg;

              return (
                <div
                  key={`${player.name}-${index}`}
                  className="flex items-center justify-between rounded-2xl bg-white border-2 border-zinc-900 px-3.5 py-2.5 shadow-[0_2px_0_#18181B]"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-lg ${avatarBg}`}
                    >
                      {player.avatar || AVATARS[index % AVATARS.length].emoji}
                    </div>
                    <span className="text-sm font-extrabold text-zinc-900">
                      {player.name}
                    </span>
                    {isYou && (
                      <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-bold text-zinc-500">
                        You
                      </span>
                    )}
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 4. Bottom Wi-Fi Note */}
      <footer className="mt-2 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-zinc-400">
        <Wifi className="h-3.5 w-3.5" />
        <span>Everyone needs to be on the same Wi-Fi.</span>
      </footer>
    </div>
  );
}