package com.lanparty.server;

import java.net.InetSocketAddress;
import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;

public class GameServer extends WebSocketServer {

    PlayerHandler PH = new PlayerHandler();

    GameServer(int port) {
        super(new InetSocketAddress(port));

    }

    @Override
    public void onStart() {
        System.out.println("OK......");

    }

    @Override
    public void onOpen(WebSocket conn, ClientHandshake handshake) {

        System.out.println(conn.getRemoteSocketAddress());

    }

    @Override
    public void onMessage(WebSocket conn, String message) {
        
        
        PH.handlerOnOpen(conn, message);
        

    }

    @Override
    public void onClose(WebSocket conn, int code, String reason, boolean remote) {

        PH.handlerOnClose(conn);
    }

    @Override
    public void onError(WebSocket conn, Exception ex) {

    }

    public static void main(String[] args) {

        GameServer server = new GameServer(4040);
        server.start();

    }

}
