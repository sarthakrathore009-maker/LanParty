package com.lanparty.server;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import com.lanparty.lobby.LobbyManager;
import com.lanparty.model.Player;
import org.java_websocket.WebSocket;
import com.lanparty.lobby.GamesManager;
import java.util.Objects;

public class PlayerHandler {

    private static ConcurrentHashMap<WebSocket, Integer> all_connections = new ConcurrentHashMap<>();
    private static WebSocket[] ready_connections = new WebSocket[4];

    private LobbyManager lobby = new LobbyManager();
    private AtomicInteger AID = new AtomicInteger(100);
    private int ready_players = 0;
    GamesManager GM = new GamesManager();
    private String leading_game;
    private boolean is_game_availabe;
    private String old_vote;

    public void handlerOnOpen(WebSocket conn, String message) {

        String[] msg = message.split(":", 2);
        String code = msg[0].trim();
        String content = msg[1].trim();

        switch (code) {

            case "JOIN": {
                int ID = AID.incrementAndGet();
                System.out.println(content);
                Player P = new Player(ID, content);
                lobby.addToLobby(ID, P);
                all_connections.put(conn, ID);
                conn.setAttachment(P);
                System.out.println(ID);
                broadcast();

                break;
            }

            case "VOTE": {
                Player tempP = conn.getAttachment();
                // System.out.println("PlayerHandler vote -- " + content);
                old_vote = tempP.getVotedGame();

                if (!Objects.equals(old_vote, content)) {

                    leading_game = GM.leadingVoteCalculator(old_vote, content);
                    tempP.setVote(content);
                    broadcastForLeadingGame();
                    is_game_availabe = GM.isGameAvailable();
                    gameStarter();

                }
                break;
            }

            case "READY": {

                int is_in_ready_list = 0;

                Player tempP = conn.getAttachment();
                boolean status = Boolean.parseBoolean(content);
                tempP.setStatus(status);
                is_game_availabe = GM.isGameAvailable();

                if (status) {

                    System.out.println("1");
                    for (int i = 0; i < ready_connections.length; i++) {

                        if (ready_connections[i] == conn) {

                            is_in_ready_list++;

                        }

                    }

                    if (is_in_ready_list == 0) {

                        for (int i = 0; i < ready_connections.length; i++) {

                            if (ready_connections[i] == null) {

                                System.out.println("2");

                                ready_connections[i] = conn;
                                ready_players++;
                                gameStarter();

                                break;

                            }

                        }

                    }

                }

                else {
                    tempP.setStatus(status);

                    for (int i = 0; i < ready_connections.length; i++) {

                        if (ready_connections[i] == conn) {

                            ready_connections[i] = null;
                            ready_players--;

                        }

                    }
                }

                break;
            }

        }

    }

    public void handlerOnClose(WebSocket conn) {
        Integer rmvID = all_connections.remove(conn);
        if (rmvID != null) {
            lobby.removeFromLobby(rmvID);
            broadcast();
        }
    }

    public void broadcast() {

        String player_list = lobby.displayLobbyPlayers();

        for (WebSocket conn : all_connections.keySet()) {

            if (conn.isOpen()) {
                conn.send("PLAYERS:" + player_list);
            }

        }
    }

    public void broadcastForLeadingGame() {

        for (WebSocket conn : all_connections.keySet()) {

            if (conn.isOpen()) {
                conn.send("LEADING:" + leading_game);
            }

        }
    }

    public void gameStarter() {

        if (ready_players >= 2) {

            System.out.println("3");
            System.out.println(is_game_availabe);
            System.out.println("3");

            if (is_game_availabe) {

                for (WebSocket conn : ready_connections) {

                    if (conn != null && conn.isOpen()) {
                        conn.send("START:");
                    }

                }

            }

        }

    }

}
