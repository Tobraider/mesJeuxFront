import SockJS from 'sockjs-client/dist/sockjs';
import Stomp from 'stompjs';

const connectWebSocket = (token, onConnect) => {
    const headers = {
        Authorization: `Bearer ${token}`
    };
    const socket = new SockJS("http://localhost:8080/ws/connect")
    const stompClient = Stomp.over(socket)

    stompClient.connect(headers, onConnect, (erreur) => {
        console.error('Erreur de connexion WebSocket :', erreur);
        return null
        // amaner a la page de connexion ?
    });

    return stompClient
}

const sendMessage = (stompClient, destination, message) => {
    stompClient.send(destination, {}, JSON.stringify(message));
};

const subscibreChannel = (stompClient, lien, onMessageCallback) => {
    stompClient.subscribe(lien, (message => {
        onMessageCallback(JSON.parse(message.body))
    }))
}

export { connectWebSocket, sendMessage, subscibreChannel };