import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import JoinLobbyScreen from "./components/JoinLobbyScreen";
import GameHubScreen from "./components/GameHubScreen";
import Connect4ArenaScreen from "./components/Connect4ArenaScreen";

export default function App() {
  // 1. APP KA DATA (Jab ye badlega, screen apne aap update hogi)
  var screenState = useState("join"); // "join", "hub", ya "arena"
  var screen = screenState[0];
  var setScreen = screenState[1];

  var onlineState = useState(false);
  var isOnline = onlineState[0];
  var setIsOnline = onlineState[1];

  var currentPlayerState = useState(null);
  var currentPlayer = currentPlayerState[0];
  var setCurrentPlayer = currentPlayerState[1];

  var playersState = useState([]);
  var players = playersState[0];
  var setPlayers = playersState[1];

  var votesState = useState({});
  var votes = votesState[0];
  var setVotes = votesState[1];

  var myVoteState = useState(null);
  var myVote = myVoteState[0];
  var setMyVote = myVoteState[1];

  var readyState = useState(false);
  var isReady = readyState[0];
  var setIsReady = readyState[1];

  var chatState = useState([]);
  var chatMessages = chatState[0];
  var setChatMessages = chatState[1];

  var moveState = useState(null);
  var externalMove = moveState[0];
  var setExternalMove = moveState[1];

  // 1. State banao (default text ke saath)
  var leadingState = useState("Leading: Waiting for votes...");
  var leadingText = leadingState[0];
  var setLeadingText = leadingState[1];






  // WebSocket ko yaad rakhne ke liye box (ref)
  var socketRef = useRef(null);


  // 2. JAVA SERVER SE CONNECT HONA (App khulte hi sirf 1 baar chalega)
  useEffect(function () {
    var host = window.location.hostname;
    if (!host) {
      host = "localhost";
    }

    var socket = new WebSocket("ws://" + host + ":4040");
    socketRef.current = socket;

    socket.onopen = function () {
      setIsOnline(true);
    };

    socket.onclose = function () {
      setIsOnline(false);
    };

    // ===== JAVA BACKEND SE JO BHI MESSAGE AAYEGA, YAHAN AAYEGA =====
    socket.onmessage = function (event) {
      var msg = event.data;


      if (msg.startsWith("LEADING:")) {
        var text = msg.substring(8).trim(); // "LEADING:" hata diya
        setLeadingText(text);
      }



      else if (msg.startsWith("PLAYERS:")) {
        var playerText = msg.substring(8); // "PLAYERS:" hata diya
        readPlayersList(playerText);
      }
      else if (msg.startsWith("VOTES:")) {
        var voteText = msg.substring(6); // "VOTES:" hata diya
        readVotesList(voteText);
      }
      else if (msg.startsWith("START:")) {
        setScreen("arena");
      }
      else if (msg.startsWith("MOVE:")) {
        var colNumber = parseInt(msg.substring(5).trim(), 10);
        if (!isNaN(colNumber)) {
          setExternalMove({ col: colNumber, id: Date.now() });
        }
      }
      else if (msg.startsWith("CHAT:")) {
        var chatText = msg.substring(5); // Format: "Sarthak: Hello"
        var colonIndex = chatText.indexOf(":");

        if (colonIndex !== -1) {
          var senderName = chatText.substring(0, colonIndex).trim();
          var actualMsg = chatText.substring(colonIndex + 1).trim();

          setChatMessages(function (oldList) {
            var newList = oldList.slice();
            newList.push({ sender: senderName, avatar: "🎮", text: actualMsg });
            return newList;
          });
        }
      }
      else {
        // Agar backend bina "PLAYERS:" prefix ke seedha naam bheje
        readPlayersList(msg);
      }
    };

    return function () {
      socket.close();
    };
  }, []);


  // 3. BACKEND KO MESSAGE BHEJNE KA COMMON FUNCTION
  function sendToServer(message) {
    var socket = socketRef.current;

    if (socket !== null && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
      return true;
    }
    return false;
  }


  // 4. BACKEND SE AAYI STRINGS KO TODNA (Parsing)
  function readPlayersList(rawText) {
    var lines = rawText.trim().split("\n");
    var list = [];

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (line !== "") {
        var parts = line.split("|");
        var pName = parts[0].trim();
        var pAvatar = null;
        if (parts.length > 1) {
          pAvatar = parts[1].trim();
        }
        list.push({ name: pName, avatar: pAvatar });
      }
    }

    setPlayers(list);
  }

  function readVotesList(rawVotes) {
    var voteMap = {};
    var clean = rawVotes.trim();

    if (clean !== "") {
      var pairs = clean.split(","); // ["Ludo=3", "Connect4=1"]
      for (var i = 0; i < pairs.length; i++) {
        var parts = pairs[i].split("=");
        if (parts.length === 2) {
          var gameName = parts[0].trim();
          var count = parseInt(parts[1].trim(), 10);
          if (isNaN(count)) {
            count = 0;
          }
          voteMap[gameName] = count;
        }
      }
    }

    setVotes(voteMap);
  }


  // 5. BUTTON CLICKS (FRONTEND SE JAVA BACKEND KO DATA BHEJNA)
  function handleJoinLobby(playerName, avatarEmoji) {
    var me = { name: playerName, avatar: avatarEmoji };
    setCurrentPlayer(me);

    var sent = sendToServer("JOIN:" + playerName + "|" + avatarEmoji);

    // Agar server off hai toh offline test ke liye local list mein add kar lo
    if (!sent) {
      var copy = players.slice();
      copy.push(me);
      setPlayers(copy);
    }

    setScreen("hub");
  }

  function handleVote(gameId) {
    var oldVote = myVote;
    setMyVote(gameId);

    var sent = sendToServer("VOTE:" + gameId);

  }

  function handleToggleReady() {
    var nextReady = !isReady;
    setIsReady(nextReady);

    var sent = sendToServer("READY:" + nextReady);

  }

  function handleSendMove(colIndex) {
    sendToServer("MOVE:" + colIndex);
  }

  function handleSendChat(text) {
    var sent = sendToServer("CHAT:" + text);

    if (!sent) {
      var myName = "You";
      var myAvatar = "🦊";
      if (currentPlayer !== null) {
        myName = currentPlayer.name;
        myAvatar = currentPlayer.avatar;
      }
      var copy = chatMessages.slice();
      copy.push({ sender: myName, avatar: myAvatar, text: text });
      setChatMessages(copy);
    }
  }

  function handleBackToLobby() {
    setIsReady(false);
    setScreen("hub");
  }


  // 6. OPPONENT PLAYER DHUNDHNA (Screen 3 ke liye)
  var opponentPlayer = { name: "Maya", avatar: "🐼" };
  for (var i = 0; i < players.length; i++) {
    if (currentPlayer === null || players[i].name !== currentPlayer.name) {
      opponentPlayer = players[i];
      break;
    }
  }


  // 7. KAUN SI SCREEN DIKHANI HAI (Simple if-else)
  var currentScreenUI = null;

  if (screen === "join") {
    currentScreenUI = (
      <JoinLobbyScreen
        players={players}
        currentPlayer={currentPlayer}
        isOnline={isOnline}
        onJoin={handleJoinLobby}
      />
    );
  } else if (screen === "hub") {
    currentScreenUI = (
      <GameHubScreen
        players={players}
        currentPlayer={currentPlayer}
        votes={votes}
        myVote={myVote}
        isReady={isReady}
        onVote={handleVote}
        onToggleReady={handleToggleReady}
        leadingText={leadingText}
      />
    );
  } else if (screen === "arena") {
    currentScreenUI = (
      <Connect4ArenaScreen
        currentPlayer={currentPlayer}
        opponentPlayer={opponentPlayer}
        chatMessages={chatMessages}
        onSendMove={handleSendMove}
        onSendChat={handleSendChat}
        onBackToLobby={handleBackToLobby}
        externalMove={externalMove}
      />
    );
  }

  return (
    <div className="min-h-screen w-full flex justify-center bg-[#E4E6EB]">
      <div className="flex min-h-screen w-full max-w-[430px] flex-col bg-[#F6F7FB] shadow-xl">
        <Navbar isOnline={isOnline} currentPlayer={currentPlayer} />
        {currentScreenUI}
      </div>
    </div>
  );
}