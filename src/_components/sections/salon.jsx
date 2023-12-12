import "../../assets/styles/sections/salon.scss"
import Fond from "../atoms/fond.jsx"
import { useEffect, useRef, useState } from 'react';
import { useStore } from "@nanostores/react";
import userStored from "../../assets/scripts/store/user.js";
import { connectWebSocket, sendMessage, subscibreChannel } from "../../assets/scripts/webSocket.js"

const Salon = ({id}) => {

    const user = useStore(userStored)
    const [stompClient, setStompClient] = useState()

    function onReceive(message){
        console.log("Message received :", message)
    }

    useEffect(()=>{
        setStompClient(connectWebSocket(user.token, () => {}))
        if (stompClient){
            subscibreChannel(stompClient, "/games/salon/"+id, onReceive) 
        }      
    },[user])

    return <div className="salon">
        <div className="composent">
            <div className="divTitre">
                <h1 className='titre'>Ma lib de jeu</h1>
                <h2 className='soustitre'>Salon</h2>
                <h2 className="soustitre">{id}</h2>
            </div>
            <div className="params">
                <div className="joueurJoue">
                </div>
                <div className="imageJeu">
                </div>
                <div className="paramsJeu">
                </div>
                <div className="joueurConnect">
                </div>
            </div>
        </div>
        <Fond anime={false} />
    </div>
}
export default Salon