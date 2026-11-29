// 1. HTML ke saare elements ko pakad kar variables mein rakha
var statusBadge = document.getElementById("statusBadge");
var nameInput = document.getElementById("playerName");
var levelInput = document.getElementById("playerLevel");
var joinBtn = document.getElementById("joinBtn");
var playerList = document.getElementById("playerList");
var playerCount = document.getElementById("playerCount");

// 2. Java WebSocket Server se connect kiya
var socket = new WebSocket("ws://localhost:4040");

// Jab server se connection ban jaye
socket.onopen = function() {
    statusBadge.textContent = "Online";
    statusBadge.className = "badge online";
};

// Jab Java server se koi message (player list) aaye
socket.onmessage = function(event) {
    var serverData = event.data;
    updatePlayerList(serverData);
};

// Jab connection toot jaye ya server band ho
socket.onclose = function() {
    statusBadge.textContent = "Offline";
    statusBadge.className = "badge offline";
    joinBtn.disabled = true;
};

// Jab user Join button par click kare
joinBtn.onclick = function() {
    var name = nameInput.value.trim();
    var level = levelInput.value.trim();

    if (name === "" || level === "") {
        alert("Naam aur Level dono bharo!");
        return;
    }

    // Backend ko "Name,Level" format mein bheja
    socket.send(name + "," + level);

    // Ek baar join karne ke baad inputs lock kar diye
    nameInput.disabled = true;
    levelInput.disabled = true;
    joinBtn.disabled = true;
    joinBtn.textContent = "Joined";
};

// Server se aayi hui list ko screen par dikhane ka function
function updatePlayerList(data) {
    playerList.innerHTML = ""; // Purani list saaf ki

    var lines = data.trim().split("\n");
    var count = 0;

    for (var i = 0; i < lines.length; i++) {
        var playerText = lines[i].trim();

        if (playerText !== "") {
            var li = document.createElement("li");
            li.className = "player-item";
            li.textContent = playerText;
            playerList.appendChild(li);
            count = count + 1;
        }
    }

    // Online player count update kiya
    playerCount.textContent = count + " Online";

    // Agar lobby khali ho toh message dikhao
    if (count === 0) {
        var emptyLi = document.createElement("li");
        emptyLi.className = "empty-msg";
        emptyLi.textContent = "Abhi koi player lobby mein nahi hai...";
        playerList.appendChild(emptyLi);
    }
}