import SockJS from 'sockjs-client/dist/sockjs';
import Stomp from 'stompjs';

let connect = false;

const connectWebSocket = (token) => {
    return new Promise((resolve, reject) => {
        const headers = {
            Authorization: `Bearer ${token}`
        };
        // const socket = new SockJS("http://25.59.231.225:8080/ws/connect")
        const socket = new SockJS("http://localhost:8080/ws/connect")
        const stompClient = Stomp.over(socket)

        stompClient.connect(headers, (frame)=>{
            resolve(stompClient);
            connect = true;
        },(erreur) => {
            console.log(connect)
            console.error('Erreur de connexion WebSocket :', erreur);
            if (connect){
                console.log("A REMETRE UNE FOIS TOUT PATCH")
                // window.location.href = "/"
            }
            reject(erreur);
            // amaner a la page de connexion ?
        });
        // console.log('jai give la')
        // return stompClient
    });
}

const sendMessage = (stompClient, token, destination, message) => {
    const headers = {
        Authorization: `Bearer ${token}`
    };
    stompClient.send(destination, headers, JSON.stringify(message));
};

const subscibreChannel = (stompClient, token, lien, onMessageCallback) => {
    const headers = {
        Authorization: `Bearer ${token}`
    };
    stompClient.subscribe(lien, (message => {
        onMessageCallback(JSON.parse(message.body))
    }), headers)
}

export { connectWebSocket, sendMessage, subscibreChannel };