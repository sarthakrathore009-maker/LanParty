package com.lanparty.server;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import com.lanparty.lobby.LobbyManager;
import com.lanparty.model.Player;
import org.java_websocket.WebSocket;

public class PlayerHandler {

    private static ConcurrentHashMap<Integer, WebSocket> all_connections = new ConcurrentHashMap<>();
    private LobbyManager lobby = new LobbyManager();
    private AtomicInteger AID = new AtomicInteger(100);

    public void handler(WebSocket conn, String message) {

        String[] msg = message.split(",");
        String name = msg[0].trim();
        int level = Integer.parseInt(msg[1].trim());
        int ID = AID.incrementAndGet();

        Player P = new Player(ID, name, level);

        lobby.addToLobby(ID, P);
        all_connections.put(ID, conn);
        broadcast();

    }

    public void broadcast() {
        String player_list = lobby.displayLobbyPlayers();

        for (WebSocket conn : all_connections.values()) {

            if (conn.isOpen()) {
                conn.send(player_list);
            }

        }
    }

}
