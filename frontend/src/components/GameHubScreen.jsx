import { Check } from "lucide-react";

var AVATAR_STYLES = [
  { emoji: "🦊", bg: "bg-orange-100" },
  { emoji: "🐼", bg: "bg-slate-100" },
  { emoji: "🐸", bg: "bg-emerald-100" },
  { emoji: "🐱", bg: "bg-amber-100" },
  { emoji: "🐙", bg: "bg-rose-100" },
];

var GAMES = [
  { id: "Ludo", title: "Ludo", players: "2-4P", bannerBg: "bg-[#FACC15]", art: "ludo" },
  { id: "Chess", title: "Chess", players: "2P", bannerBg: "bg-[#BFDBFE]", art: "chess" },
  { id: "Connect4", title: "Connect 4", players: "2P", bannerBg: "bg-[#93C5FD]", art: "connect4" },
  { id: "Uno", title: "Uno", players: "2-4P", bannerBg: "bg-[#FDBA74]", art: "uno" },
  { id: "Hangman", title: "Hangman", players: "2-4P", bannerBg: "bg-[#FEF08A]", art: "hangman" },
  { id: "Snake", title: "Snake", players: "1-2P", bannerBg: "bg-[#86EFAC]", art: "snake" },
];

// Har game card ka SVG icon
function GameIllustration(props) {
  var type = props.type;

  if (type === "ludo") {
    return (
      <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
        <path d="M16 14V24M11 19H21" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        <path d="M92 34V44M87 39H97" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        <g transform="rotate(-10 55 31)">
          <rect x="36" y="12" width="38" height="38" rx="8" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <circle cx="46" cy="22" r="3.2" fill="#EF4444" />
          <circle cx="64" cy="22" r="3.2" fill="#3B82F6" />
          <circle cx="55" cy="31" r="3.2" fill="#18181B" />
          <circle cx="46" cy="40" r="3.2" fill="#10B981" />
          <circle cx="64" cy="40" r="3.2" fill="#F59E0B" />
        </g>
      </svg>
    );
  }

  if (type === "chess") {
    return (
      <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
        <path d="M18 18V28M13 23H23" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" />
        <path d="M90 22V32M85 27H95" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M42 48H69V53H42V48ZM46 48C46 39 51 35 54 31C50 31 46 33 43 31C41 29 43 22 49 17L51 11L57 15C63 17 67 24 67 34C67 40 65 44 65 48H46Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="52" cy="21" r="2" fill="#18181B" />
      </svg>
    );
  }

  if (type === "connect4") {
    return (
      <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
        <path d="M15 20V30M10 25H20" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        <path d="M94 34V44M89 39H99" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
        <g transform="rotate(-8 55 31)">
          <rect x="34" y="13" width="42" height="36" rx="7" fill="#38BDF8" stroke="#18181B" strokeWidth="3" />
          <circle cx="43" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="51" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="59" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="67" cy="22" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />

          <circle cx="43" cy="31" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="51" cy="31" r="3.2" fill="#EF4444" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="59" cy="31" r="3.2" fill="#FACC15" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="67" cy="31" r="3.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.5" />

          <circle cx="43" cy="40" r="3.2" fill="#FACC15" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="51" cy="40" r="3.2" fill="#EF4444" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="59" cy="40" r="3.2" fill="#EF4444" stroke="#18181B" strokeWidth="1.5" />
          <circle cx="67" cy="40" r="3.2" fill="#FACC15" stroke="#18181B" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  if (type === "uno") {
    return (
      <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
        <path d="M16 20V30M11 25H21" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        <path d="M93 34V44M88 39H98" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        <g transform="rotate(-14 48 33)">
          <rect x="36" y="14" width="26" height="36" rx="5" fill="#0EA5E9" stroke="#18181B" strokeWidth="2.6" />
        </g>
        <g transform="rotate(10 62 31)">
          <rect x="49" y="13" width="26" height="36" rx="5" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.6" />
          <ellipse cx="62" cy="31" rx="8.5" ry="12" fill="#FACC15" stroke="#18181B" strokeWidth="2" />
          <path d="M63 24L59 31H63L60 38" stroke="#18181B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  if (type === "hangman") {
    return (
      <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
        <path d="M15 22V32M10 27H20" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
        <path d="M94 34V44M89 39H99" stroke="#854D0E" strokeWidth="2" strokeLinecap="round" />
        <g transform="rotate(-6 55 31)">
          <rect x="31" y="16" width="48" height="30" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="3" />
          <text
            x="40"
            y="37"
            fill="#18181B"
            fontSize="16"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            A
          </text>
          <line x1="55" y1="36" x2="63" y2="36" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="36" x2="74" y2="36" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 110 62" className="h-14 w-24" fill="none">
      <path d="M16 20V30M11 25H21" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
      <path d="M93 34V44M88 39H98" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M71 17H47C41 17 38 20 38 24C38 28 41 31 47 31H63C69 31 72 34 72 38C72 42 69 45 63 45H39"
        stroke="#18181B"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M71 17H47C41 17 38 20 38 24C38 28 41 31 47 31H63C69 31 72 34 72 38C72 42 69 45 63 45H39"
        stroke="#22C55E"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="71" cy="17" r="2" fill="#18181B" />
      <circle cx="83" cy="21" r="3.5" fill="#EF4444" stroke="#18181B" strokeWidth="1.5" />
    </svg>
  );
}










export default function GameHubScreen(props) {
  // 1. App.jsx se mila hua data (props)
  var players = props.players;
  var currentPlayer = props.currentPlayer;
  var votes = props.votes;
  var myVote = props.myVote;
  var isReady = props.isReady;
  var onVote = props.onVote;
  var onToggleReady = props.onToggleReady;
  var leadingText = props.leadingText;


  // Har vote button ke liye alag click function banane ka helper
  function makeVoteClick(gameId) {
    return function () {
      onVote(gameId);
    };
  }

  // // 2. Sabse zyada votes wala (Leading) game dhundhna
  // var leadingGame = null;
  // var maxVotes = 0;

  // for (var i = 0; i < GAMES.length; i++) {
  //   var g = GAMES[i];
  //   var gCount = votes[g.id];
  //   if (!gCount) {
  //     gCount = 0;
  //   }
  //   if (gCount > maxVotes) {
  //     maxVotes = gCount;
  //     leadingGame = g;
  //   }
  // }

  // 3. Tumne jis game ko vote kiya hai uska object dhundhna
  var votedGameObj = null;
  for (var j = 0; j < GAMES.length; j++) {
    if (GAMES[j].id === myVote) {
      votedGameObj = GAMES[j];
      break;
    }
  }

  // 4. Top Horizontal Players Strip ke items banana
  var playerItems = [];
  for (var p = 0; p < players.length; p++) {
    var player = players[p];
    var isYou = false;
    if (currentPlayer !== null && currentPlayer.name === player.name) {
      isYou = true;
    }

    var style = AVATAR_STYLES[p % AVATAR_STYLES.length];
    var avatarEmoji = style.emoji;
    if (player.avatar) {
      avatarEmoji = player.avatar;
    }

    var avatarCircleClass =
      "flex h-10 w-10 items-center justify-center rounded-full text-lg " +
      style.bg +
      " ";
    if (isYou) {
      avatarCircleClass =
        avatarCircleClass + "border-2 border-zinc-900 shadow-[0_2px_0_#18181B]";
    } else {
      avatarCircleClass = avatarCircleClass + "border border-zinc-200";
    }

    playerItems.push(
      <div
        key={player.name + "-" + p}
        className="flex shrink-0 flex-col items-center gap-1"
      >
        <div className={avatarCircleClass}>{avatarEmoji}</div>
        <span className="max-w-[52px] truncate text-[11px] font-bold text-zinc-800">
          {player.name}
        </span>
      </div>
    );
  }

  // 5. "Your Vote" badge ka text aur color set karna
  var yourVoteBadgeClass =
    "rounded-full px-3 py-1 text-xs font-extrabold border bg-zinc-100 text-zinc-500 border-zinc-200";
  var yourVoteText = "No Vote Yet";

  if (votedGameObj !== null) {
    yourVoteBadgeClass =
      "rounded-full px-3 py-1 text-xs font-extrabold border bg-emerald-50 text-emerald-700 border-emerald-200";
    yourVoteText = "Your Vote: " + votedGameObj.title;
  }

  // 6. 2-Column Game Cards banana
  var gameCards = [];
  for (var k = 0; k < GAMES.length; k++) {
    var game = GAMES[k];
    var count = votes[game.id];
    if (!count) {
      count = 0;
    }

    var isVoted = myVote === game.id;

    var voteLabel = count + " Votes";
    if (count === 1) {
      voteLabel = "1 Vote";
    }

    var cardClass =
      "flex flex-col rounded-2xl bg-white border-2 border-zinc-900 p-2.5 transition-transform ";
    if (isVoted) {
      cardClass = cardClass + "shadow-[0_4px_0_#18181B]";
    } else {
      cardClass = cardClass + "shadow-[0_3px_0_#18181B]";
    }

    var bannerClass =
      "mb-2.5 flex h-20 items-center justify-center rounded-xl border-2 border-zinc-900 " +
      game.bannerBg;

    var votePillClass = "rounded-full px-2 py-0.5 text-[11px] font-extrabold ";
    if (isVoted || count > 0) {
      votePillClass = votePillClass + "bg-emerald-50 text-emerald-700";
    } else {
      votePillClass = votePillClass + "bg-zinc-100 text-zinc-500";
    }

    var buttonClass =
      "mt-auto flex w-full items-center justify-center gap-1 rounded-xl py-2 text-sm font-extrabold border-2 border-zinc-900 transition-all active:translate-y-0.5 cursor-pointer ";
    var buttonContent = <span>Vote</span>;

    if (isVoted) {
      buttonClass =
        buttonClass + "bg-[#10B981] text-zinc-900 shadow-[0_2px_0_#18181B]";
      buttonContent = (
        <>
          <span>Voted</span>
          <Check className="h-4 w-4" strokeWidth={3} />
        </>
      );
    } else {
      buttonClass = buttonClass + "bg-white text-zinc-900 hover:bg-zinc-50";
    }

    gameCards.push(
      <div key={game.id} className={cardClass}>
        <div className={bannerClass}>
          <GameIllustration type={game.art} />
        </div>

        <h3 className="text-base font-extrabold text-zinc-900 leading-tight">
          {game.title}
        </h3>

        <div className="mt-1 mb-3 flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400">{game.players}</span>
          <span className={votePillClass}>{voteLabel}</span>
        </div>

        <button
          type="button"
          onClick={makeVoteClick(game.id)}
          className={buttonClass}
        >
          {buttonContent}
        </button>
      </div>
    );
  }

  // // 7. Bottom Sticky Ready Bar ka text aur colors
  // var leadingText = "Leading: Waiting for votes...";
  // if (leadingGame !== null) {
  //   var voteWord = "Votes";
  //   if (maxVotes === 1) {
  //     voteWord = "Vote";
  //   }
  //   leadingText =
  //     "Leading: " + leadingGame.title + " • " + maxVotes + " " + voteWord;
  // }

  var readyBtnClass =
    "flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold border-2 border-zinc-900 shadow-[0_3px_0_#18181B] transition-all active:translate-y-0.5 active:shadow-none cursor-pointer ";
  var readyBtnText = "Ready";
  var toggleDotClass = "h-2 w-2 rounded-full bg-zinc-900 transition-transform ";

  if (isReady) {
    readyBtnClass = readyBtnClass + "bg-[#10B981] text-zinc-900";
    readyBtnText = "Ready ✓";
    toggleDotClass = toggleDotClass + "translate-x-2.5";
  } else {
    readyBtnClass = readyBtnClass + "bg-[#FF5A36] text-zinc-900";
    toggleDotClass = toggleDotClass + "translate-x-0";
  }

  // 8. Final Screen Render
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-4 px-4 pt-4 pb-6">
        {/* Top Horizontal Players Strip */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white border-2 border-zinc-900 px-3 py-3 shadow-[0_3px_0_#18181B]">
          <div className="flex items-center gap-3 overflow-x-auto pb-0.5">
            {playerItems}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-700 border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            {players.length} Online
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between pt-1">
          <h2 className="text-xl font-extrabold text-zinc-900">
            Vote Next Game
          </h2>
          <span className={yourVoteBadgeClass}>{yourVoteText}</span>
        </div>

        {/* 2-Column Game Cards Grid */}
        <div className="grid grid-cols-2 gap-3.5">{gameCards}</div>
      </div>

      {/* Sticky Bottom Ready Bar */}
      <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 bg-white border-t-2 border-zinc-900 px-4 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-[#FF5A36]" />
            Live Vote
          </div>
          <p className="truncate text-sm font-extrabold text-zinc-900">
            {leadingText}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleReady}
          className={readyBtnClass}
        >
          <span>{readyBtnText}</span>
          <span className="flex h-4 w-7 items-center rounded-full bg-white border-2 border-zinc-900 p-0.5">
            <span className={toggleDotClass} />
          </span>
        </button>
      </div>
    </div>
  );
}