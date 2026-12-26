import { Gamepad2 } from "lucide-react";

export default function Navbar({ isOnline, currentPlayer }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-white px-4 py-3 border-b-2 border-zinc-900/10">
      {/* Left: Brand Logo */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A36] border-2 border-zinc-900 shadow-[0_2px_0_#18181B]">
          <Gamepad2 className="h-5 w-5 text-white" strokeWidth={2.5} />
        </div>
        <span className="text-lg font-extrabold tracking-tight text-zinc-900">
          LAN PARTY
        </span>
      </div>

      {/* Right: Online Status + Current Player Chip */}
      <div className="flex items-center gap-2">
        <div
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold border ${
            isOnline
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-red-50 text-red-600 border-red-200"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isOnline ? "bg-emerald-500" : "bg-red-500"
            }`}
          />
          {isOnline ? "Online" : "Offline"}
        </div>

        {currentPlayer && (
          <div className="flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-bold text-zinc-800 border border-zinc-200">
            <span>{currentPlayer.avatar}</span>
            <span className="max-w-[75px] truncate">{currentPlayer.name}</span>
          </div>
        )}
      </div>
    </header>
  );
}