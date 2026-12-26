package com.lanparty.lobby;

import com.lanparty.model.Player;
import java.util.concurrent.ConcurrentHashMap;


public class LobbyManager {

    private ConcurrentHashMap<Integer, Player> lobby = new ConcurrentHashMap<>();


    public void addToLobby(Integer ID, Player P) {
        lobby.put(ID, P);
    }

    public void removeFromLobby(Integer ID) {
        lobby.remove(ID);

    }

    public String displayLobbyPlayers() {

        StringBuilder SB = new StringBuilder();
        for (Player p : lobby.values()) {
            SB.append(p).append("\n");

        }

        return SB.toString();
    }


}
