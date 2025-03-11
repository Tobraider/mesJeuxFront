import "../../assets/styles/sections/salon.scss"

import Fond from "../atoms/fond.jsx"
import ChoixJoueur from "../modules/choixJoueur.jsx";
import ChoixChiffre from "../modules/choixChiffre.jsx";

import { useEffect, useRef, useState } from 'react';
import { useStore } from "@nanostores/react";

import userStored, {setDisconnect, setTokenSalon, setTokenUser} from "../../assets/scripts/store/user.js";
import salonStored, {setupSalon} from "../../assets/scripts/store/salon.js";

import { connectWebSocket, sendMessage, subscibreChannel } from "../../assets/scripts/webSocket.js"

const Salon = ({id}) => {

    const user = useStore(userStored)
    const salon = useStore(salonStored)

    const [stompClient, setStompClient] = useState()
    const [chef, setChef] = useState(false)
    const [lance, setLance] = useState(false)
    const [firstTime, setFirstTime] = useState(true)

    const salonRef = useRef()
    const componentRef = useRef()

    function onReceive(message){
        console.log("Message received :", message.listeJoueur)
        console.log("message receive completed :", message)
        console.log("Message received :", message.listeJoueur)
        setupSalon(message)
        if (message.start){
            window.location.href = "/"+message.jeu.name+"/"+message.id
        }
        console.log(salon)
        message.jeu.listJoueurJoue.map((item, pos)=>{console.log(pos)})
    }

    function start(){
        sendMessage(stompClient, user.tokenSalon, "/ws/games/salon/start", "")
    }

    function changeJoueurJoue(data, position){
        console.log(data)
        //TODO send joueur changé
        console.log('a faire')
        const dataMessage = {
            position: position,
            username: data
        }
        console.log("la cest le message")
        console.log(dataMessage)
        sendMessage(stompClient, user.tokenSalon, "/ws/games/salon/changeJoueurJoue", dataMessage)
    }

    function changeNombreJoueur(nombre){
        console.log("a faire")
        const dataMessage = {
            nombreJoueur: nombre
        }
        sendMessage(stompClient, user.tokenSalon, "/ws/games/salon/changeNombreJoueurs", dataMessage)
    }

    function changeTailleFond(){
        const salon = salonRef.current
        const component = componentRef.current
        salon.style.height = component.offsetHeight+"px"
        console.log("salon height")
        console.log(salon.style.height)
        console.log(component.offsetHeight)
    }

    function changeJeu(index){
        const dataMessage = {
            ajoutIndex: index
        }
        sendMessage(stompClient, user.tokenSalon, "/ws/games/salon/changeJeu", dataMessage)
    }

    useEffect(()=>{
        if (user.tokenUser && firstTime){
            setFirstTime(false);
            console.log(stompClient)
            const connexion = async () => {
                try {
                    console.log("je pars avec l'utilisateur : "+ user.tokenUser)
                    setStompClient(await connectWebSocket(user.tokenUser));
                } catch (error) {
                    console.error("Erreur lors de la connexion WebSocket :", error);
                    setFirstTime(true)
                    // fetch(`http://25.59.231.225:8080/api/auth/tokenByTwoToken`, {
                    fetch(`http://localhost:8080/api/auth/tokenByTwoToken`, {
                        method: 'POST', 
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                        }, 
                        body: JSON.stringify({
                            tokenUser: user.tokenUser,
                            tokenSalon: user.tokenSalon
                            // tokenSalon: "fijieighrj"
                        })
                    }).then(response => {
                        if(!response.ok){
                            window.location.href = "/login"
                            return ""
                        }
                        return response.json()
                    }).then((data) => {
                        if (data != ""){
                            console.log(data)
                            console.log(data["token"])
                            setTokenUser(data["token"])
                        }
                    })
                }
            }
            connexion(setStompClient)
        }
        changeTailleFond()
        var event = new Event('resize');
        window.dispatchEvent(event);
    },[user])

    useEffect(()=>{
        if (stompClient){
            console.log("je passe la")
            subscibreChannel(stompClient, user.tokenUser, "/ws/games/salon/"+id, onReceive)
            sendMessage(stompClient, user.tokenUser, "/ws/games/salon/refresh", "test")
            // fetch(`http://25.59.231.225:8080/api/auth/tokenSalon`, {
            fetch(`http://localhost:8080/api/auth/tokenSalon`, {
                method: 'POST', 
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'Authorization': "Bearer "+user.tokenUser
                }, 
                body: JSON.stringify({
                    username: user.username,
                    salonID: id
                })
            }).then(response => {
                return response.json()
            }).then((data) => {
                console.log(data)
                console.log(data["token"])
                setTokenSalon(data["token"])
            })
        }
        console.log(salon)
        changeTailleFond()
        var event = new Event('resize');
        window.dispatchEvent(event);
    },[stompClient])

    useEffect(()=>{
        if (salon.id){
            console.log("je passe laaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa")
            if (salon.chefGroupe == user.username){
                console.log("je passe ICCIIIIIICCCCCCIIIIIII")
                setChef(true)
                console.log(chef)
                if (!salon.jeu.listJoueurJoue.includes(null)){
                    setLance(true)
                }else{
                    setLance(false)
                }
            }
        }
        changeTailleFond()
        var event = new Event('resize');
        window.dispatchEvent(event);
    },[salon])

    useEffect(()=>{
        changeTailleFond()
        window.addEventListener('resize',changeTailleFond)
    },[])

    return <div className="salon" ref={salonRef}>
        <div className="composent" ref={componentRef}>
            <div className="divTitre">
                <h1 className='titre'>Ma lib de jeu</h1>
                <h2 className='soustitre'>Salon</h2>
                <h2 className="soustitre">{id}</h2>
            </div>
            {salon.id && (<div className="params">
                <div className="flecheGauche">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" onClick={()=>{changeJeu(-1)}}>
                        <path d="M24 29L13.8 18.8L14.6 18L24 27.4L33.4001 18L34.2001 18.8L24 29Z" fill="#1D1D1D"/>
                    </svg>
                </div>
                <h2>{salon.jeu.name}</h2>
                <div className="flecheDroite">
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" onClick={()=>{changeJeu(1)}}>
                        <path d="M24 29L13.8 18.8L14.6 18L24 27.4L33.4001 18L34.2001 18.8L24 29Z" fill="#1D1D1D"/>
                    </svg>
                </div>
                <div className="joueurJoue">
                    {  salon.jeu.listJoueurJoue.map((item, i) => {
                        return <ChoixJoueur position={i} defaultValue={item} callBack={changeJoueurJoue} chef={chef} />
                    })}
                </div>
                <div className="imageJeu">
                    <img src={salon.jeu.image} alt="image de la boite du jeu" />
                    <button className={`${lance ? "activate":"deactivate"}`} onClick={start}>Commencer</button>
                </div>
                <div>
                    <h2 className="soustitre">{salon.jeu.listJoueurJoue.map((item)=>{console.log(item)})}</h2>
                </div>
                {/* <ChoixJoueur position={8} defaultValue="test" callBack={changeJoueurJoue} /> */}
                <div className="paramsJeu">
                    <div className="nombreJoueurDiv">
                        <p>nombre de joueur : </p>
                        <ChoixChiffre name="nombreJoueur" minimum={salon.jeu.nombreJoueurMin} maximum={salon.jeu.nombreJoueurMax} defaultValue={salon.jeu.nombreJoueur} callBack={changeNombreJoueur} chef={chef}/>
                    </div>
                    <div className="tempsMoyen">
                        <p>Temps moyen une partie : {salon.jeu.tempsMoyen}</p>
                    </div>
                </div>
                <div className="joueurConnect">
                    {  salon.listJoueur.map((value, i) => {
                        if (!salon.jeu.listJoueurJoue.includes(value)){
                            if (value == salon.chefGroupe){
                                return <p className={`joueur jaune ${salon.connect.includes(value) ? "connect" : "connected"}`}>{value}</p>
                            }
                            return <p className={`joueur ${salon.connect.includes(value) ? "connect" : "connected"}`}>{value}</p>
                        }
                    })}
                </div>
            </div>)}
        </div>
        {/* <Fond anime={false} /> */}
    </div>
}
export default Salon