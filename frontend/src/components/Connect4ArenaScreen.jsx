import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Clock,
  ArrowDown,
  MessageSquare,
  Send,
  RotateCcw,
} from "lucide-react";

const ROWS = 6;
const COLS = 7;

function createEmptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(null));
}

function checkWinner(board, row, col, color) {
  const directions = [
    [0, 1],  // Horizontal
    [1, 0],  // Vertical
    [1, 1],  // Diagonal down-right
    [1, -1], // Diagonal down-left
  ];

  for (const [dr, dc] of directions) {
    const cells = [[row, col]];

    // Forward direction
    let r = row + dr;
    let c = col + dc;
    while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === color) {
      cells.push([r, c]);
      r += dr;
      c += dc;
    }

    // Backward direction
    r = row - dr;
    c = col - dc;
    while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === color) {
      cells.push([r, c]);
      r -= dr;
      c -= dc;
    }

    if (cells.length >= 4) {
      return cells;
    }
  }

  return null;
}

export default function Connect4ArenaScreen({
  currentPlayer,
  opponentPlayer,
  chatMessages,
  onSendMove,
  onSendChat,
  onBackToLobby,
  externalMove,
}) {
  const player1 = {
    name: currentPlayer?.name || "Sarthak",
    avatar: currentPlayer?.avatar || "🦊",
    color: "red",
  };

  const player2 = {
    name: opponentPlayer?.name || "Maya",
    avatar: opponentPlayer?.avatar || "🐼",
    color: "yellow",
  };

  const [board, setBoard] = useState(createEmptyBoard);
  const [turn, setTurn] = useState("red"); // "red" | "yellow"
  const [selectedCol, setSelectedCol] = useState(3); // 0-indexed (Column 4)
  const [round, setRound] = useState(1);
  const [scores, setScores] = useState({ red: 0, yellow: 0 });
  const [winner, setWinner] = useState(null); // "red" | "yellow" | "draw" | null
  const [winningCells, setWinningCells] = useState([]);
  const [timeLeft, setTimeLeft] = useState(24);
  const [chatInput, setChatInput] = useState("");

  const chatEndRef = useRef(null);

  // Turn countdown timer
  useEffect(() => {
    if (winner) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTurn((currentTurn) => (currentTurn === "red" ? "yellow" : "red"));
          return 24;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [winner, turn]);

  // WebSocket se aane wala opponent move apply karna
  useEffect(() => {
    if (externalMove && typeof externalMove.col === "number") {
      applyMove(externalMove.col, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalMove]);

  // Naye chat message par auto-scroll
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages]);

  function applyMove(colIndex, shouldEmit) {
    if (winner) return;

    // Column mein sabse neeche khali row dhundho
    let targetRow = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][colIndex] === null) {
        targetRow = r;
        break;
      }
    }

    if (targetRow === -1) return; // Column full hai

    const nextBoard = board.map((row) => [...row]);
    nextBoard[targetRow][colIndex] = turn;
    setBoard(nextBoard);
    setSelectedCol(colIndex);

    if (shouldEmit && onSendMove) {
      onSendMove(colIndex);
    }

    const winLine = checkWinner(nextBoard, targetRow, colIndex, turn);
    if (winLine) {
      setWinner(turn);
      setWinningCells(winLine);
      setScores((prev) => ({
        ...prev,
        [turn]: prev[turn] + 1,
      }));
      return;
    }

    // Check draw (top row poori bhar gayi ho)
    const isBoardFull = nextBoard[0].every((cell) => cell !== null);
    if (isBoardFull) {
      setWinner("draw");
      return;
    }

    // Turn switch + timer reset
    setTurn((prev) => (prev === "red" ? "yellow" : "red"));
    setTimeLeft(24);
  }

  function handleNextRound() {
    setBoard(createEmptyBoard());
    setWinner(null);
    setWinningCells([]);
    setRound((prev) => prev + 1);
    setTurn("red");
    setTimeLeft(24);
  }

  function handleChatSubmit(e) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;

    onSendChat(text);
    setChatInput("");
  }

  function isWinningCell(r, c) {
    return winningCells.some(([wr, wc]) => wr === r && wc === c);
  }

  const activePlayer = turn === "red" ? player1 : player2;
  const formattedTime = `0:${String(timeLeft).padStart(2, "0")}`;
  const formattedRound = String(round).padStart(2, "0");

  return (
    <div className="flex flex-1 flex-col">
      {/* Main Arena Content */}
      <div className="flex flex-1 flex-col gap-3.5 px-4 pt-3.5 pb-4">
        {/* 1. Top Match Header Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToLobby}
              aria-label="Back to Lobby"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border-2 border-zinc-900 shadow-[0_2px_0_#18181B] transition-transform active:translate-y-0.5 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5 text-zinc-900" strokeWidth={2.5} />
            </button>
            <h1 className="text-lg font-extrabold text-zinc-900">Connect 4</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Active Turn Pill */}
            <div className="flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-1.5 text-xs font-extrabold text-zinc-900 border border-orange-200">
              <span
                className={`h-2 w-2 rounded-full ${
                  turn === "red" ? "bg-[#FF5A36]" : "bg-[#FACC15]"
                }`}
              />
              <span className="max-w-[92px] truncate">
                {winner === "draw"
                  ? "Draw!"
                  : winner
                  ? `${winner === "red" ? player1.name : player2.name} Won!`
                  : `${activePlayer.name}'s Turn`}
              </span>
            </div>

            {/* Countdown Timer Pill */}
            <div className="flex items-center gap-1 rounded-xl bg-zinc-900 px-2.5 py-1.5 text-xs font-extrabold text-white">
              <Clock className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>{formattedTime}</span>
            </div>
          </div>
        </div>

        {/* 2. Two-Player Scoreboard Strip */}
        <div className="grid grid-cols-2 gap-3">
          {/* Player 1 (Red) */}
          <div
            className={`flex items-center justify-between rounded-2xl bg-white px-3 py-2.5 border-2 transition-all ${
              turn === "red" && !winner
                ? "border-zinc-900 shadow-[0_3px_0_#18181B]"
                : "border-zinc-300 opacity-85"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 border-2 border-zinc-900 text-lg">
                {player1.avatar}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-zinc-900 leading-tight">
                  {player1.name}
                </p>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-zinc-500">
                  <span className="h-2 w-2 rounded-full bg-[#EF4444] border border-zinc-900" />
                  <span>Red</span>
                </div>
              </div>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 border-2 border-zinc-900 text-sm font-extrabold text-zinc-900">
              {scores.red}
            </div>
          </div>

          {/* Player 2 (Yellow) */}
          <div
            className={`flex items-center justify-between rounded-2xl bg-white px-3 py-2.5 border-2 transition-all ${
              turn === "yellow" && !winner
                ? "border-zinc-900 shadow-[0_3px_0_#18181B]"
                : "border-zinc-300 opacity-85"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 border-2 border-zinc-900 text-lg">
                {player2.avatar}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-zinc-900 leading-tight">
                  {player2.name}
                </p>
                <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-zinc-500">
                  <span className="h-2 w-2 rounded-full bg-[#FACC15] border border-zinc-900" />
                  <span>Yellow</span>
                </div>
              </div>
            </div>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-50 border-2 border-zinc-900 text-sm font-extrabold text-zinc-900">
              {scores.yellow}
            </div>
          </div>
        </div>

        {/* 3. Round Info Row */}
        <div className="flex items-center justify-between px-0.5 pt-0.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Round {formattedRound}</span>
          </div>
          <span className="text-xs font-extrabold text-blue-600">
            First to 4 in a row
          </span>
        </div>

        {/* 4. Connect 4 Board */}
        <div className="rounded-2xl bg-[#1DA1F2] border-2 border-zinc-900 p-3 shadow-[0_4px_0_#18181B]">
          {/* Column Number Headers (1 - 7) */}
          <div className="mb-2 grid grid-cols-7 gap-1.5">
            {Array.from({ length: COLS }, (_, colIdx) => {
              const isActiveCol = colIdx === selectedCol;
              return (
                <button
                  key={colIdx}
                  type="button"
                  onClick={() => applyMove(colIdx, true)}
                  onMouseEnter={() => setSelectedCol(colIdx)}
                  className={`flex h-6 items-center justify-center rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                    isActiveCol
                      ? "bg-white text-zinc-900 border-2 border-zinc-900 shadow-[0_1px_0_#18181B]"
                      : "text-zinc-900/70 hover:text-zinc-900"
                  }`}
                >
                  {colIdx + 1}
                </button>
              );
            })}
          </div>

          {/* 6x7 Grid Slots */}
          <div className="grid grid-cols-7 gap-1.5">
            {board.map((rowArr, rIdx) =>
              rowArr.map((cell, cIdx) => {
                const isWin = isWinningCell(rIdx, cIdx);
                return (
                  <button
                    key={`${rIdx}-${cIdx}`}
                    type="button"
                    onClick={() => applyMove(cIdx, true)}
                    onMouseEnter={() => setSelectedCol(cIdx)}
                    aria-label={`Drop disc in column ${cIdx + 1}`}
                    className={`aspect-square w-full rounded-full border-2 border-zinc-900 transition-transform active:scale-95 cursor-pointer flex items-center justify-center ${
                      cell === "red"
                        ? "bg-[#EF4444] shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)]"
                        : cell === "yellow"
                        ? "bg-[#FACC15] shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]"
                        : "bg-[#F1F5F9] shadow-[inset_0_2px_0_rgba(0,0,0,0.1)]"
                    } ${isWin ? "ring-3 ring-white scale-105" : ""}`}
                  >
                    {cell && (
                      <span
                        className={`h-[68%] w-[68%] rounded-full border ${
                          cell === "red"
                            ? "border-red-300/60"
                            : "border-yellow-200/80"
                        }`}
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Bottom Decorative Dots */}
          <div className="mt-2.5 flex items-center justify-center gap-1">
            <span className="h-1 w-1 rounded-full bg-zinc-900/40" />
            <span className="h-1 w-1 rounded-full bg-zinc-900/40" />
            <span className="h-1 w-1 rounded-full bg-zinc-900/40" />
          </div>
        </div>

        {/* 5. Move Status / Rematch Bar */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white border-2 border-zinc-900 px-3.5 py-2.5 shadow-[0_2px_0_#18181B]">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`h-6 w-6 shrink-0 rounded-full border-2 border-zinc-900 ${
                (winner === "yellow" || (!winner && turn === "yellow"))
                  ? "bg-[#FACC15]"
                  : "bg-[#EF4444]"
              }`}
            />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-zinc-900 leading-tight">
                {winner === "draw"
                  ? "Round Draw!"
                  : winner
                  ? `${winner === "red" ? player1.name : player2.name} wins Round ${formattedRound}!`
                  : turn === "red"
                  ? "Your move"
                  : `${player2.name}'s move`}
              </p>
              <p className="truncate text-xs font-semibold text-zinc-500">
                {winner
                  ? "Tap Next Round to play again."
                  : `Tap a column to drop your ${turn} disc.`}
              </p>
            </div>
          </div>

          {winner ? (
            <button
              type="button"
              onClick={handleNextRound}
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[#10B981] px-3 py-1.5 text-xs font-extrabold text-zinc-900 border-2 border-zinc-900 shadow-[0_2px_0_#18181B] active:translate-y-0.5 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span>Next Round</span>
            </button>
          ) : (
            <ArrowDown className="h-4 w-4 shrink-0 text-zinc-700" strokeWidth={2.5} />
          )}
        </div>
      </div>

      {/* 6. Sticky Bottom Match Chat */}
      <div className="mt-auto bg-white border-t-2 border-zinc-900 px-4 pt-3 pb-3.5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-zinc-900">
            <MessageSquare className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Match chat</span>
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
            Players Only
          </span>
        </div>

        {/* Recent Messages */}
        <div className="mb-2.5 flex max-h-20 flex-col gap-1.5 overflow-y-auto pr-1">
          {chatMessages.length === 0 ? (
            <p className="text-xs font-semibold text-zinc-400">
              No messages yet. Say hi!
            </p>
          ) : (
            chatMessages.map((msg, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 border border-zinc-300 text-[11px]">
                  {msg.avatar || "🎮"}
                </span>
                <p className="truncate text-zinc-600">
                  <span className="font-extrabold text-zinc-900 mr-1.5">
                    {msg.sender}
                  </span>
                  <span className="font-medium">{msg.text}</span>
                </p>
              </div>
            ))
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Message Input + Send Button */}
        <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Type a message..."
            maxLength={120}
            className="flex-1 rounded-xl border-2 border-zinc-900 bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF5A36] border-2 border-zinc-900 text-zinc-900 shadow-[0_3px_0_#18181B] transition-all active:translate-y-0.5 active:shadow-none cursor-pointer"
          >
            <Send className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </form>
      </div>
    </div>
  );
}