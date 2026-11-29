package backend;

import java.net.InetSocketAddress;
import org.java_websocket.WebSocket;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;
import java.util.concurrent.ConcurrentHashMap;

public class WebGameServer extends WebSocketServer {
    
    private ConcurrentHashMap <WebSocket,Player>players = new ConcurrentHashMap<>();
    GameLobby lobby = new GameLobby();
    int counter =100;

    

    WebGameServer(int port) {
        super(new InetSocketAddress(port));

    }

    @Override
    public void onStart() {
        System.out.println("OK");

    }

    @Override
    public void onOpen(WebSocket conn, ClientHandshake handshake) {

        System.out.println(conn.getRemoteSocketAddress());

    }

    @Override
    public void onMessage(WebSocket conn, String message) {

    }

    @Override
    public void onClose(WebSocket conn, int code, String reason, boolean remote) {

    }

    @Override
    public void onError(WebSocket conn, Exception ex) {

    }






    public static void main(String[]args){
        
        WebGameServer server = new WebGameServer(4040);
        server.start();


    }

}
