import "../../assets/styles/sections/indexSection.scss";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@nanostores/react";
import userStored, {setDisconnect} from "../../assets/scripts/store/user";
import Fond from "../atoms/fond.jsx";
import { connectWebSocket, sendMessage } from "../../assets/scripts/webSocket.js";

const IndexSection = () => {

    const refModal = useRef()
    const refComposent = useRef()

    const user = useStore(userStored)

    // const [stompClient, setStompClient] = useState()
    const [salonId, setSalonId] = useState()

    function rejoindreModal(e){
        e.preventDefault();
        // const fond = refFond.current
        // fond.style.filter = "blur(3)"
        // const composent = refComposent.current
        // composent.style.filter = "blur(3)"
        const modal = refModal.current
        modal.style.display = "block"        
    }

    function rejoindre(e){
        e.preventDefault();
        window.location.href ="/salon/"+salonId
    }

    function retour(e){
        e.preventDefault();
        const modal = refModal.current
        modal.style.display = "none"
        // const fond = refFond.current
        // fond.style.webkitFilter = "blur(0)"
        // const composent = refComposent.current
        // composent.style.webkitFilter = "blur(0)"
    }

    function createSalon(e){
        e.preventDefault();
        fetch(`http://localhost:8080/api/games/createSalon`, {
            method: 'GET', 
            headers: {
                'Authorization': "Bearer "+user.token
            },
        })
        .catch((error)=>{
            // setError("Serveur injoinglable")
            console.log(error)
            setDisconnect()
            window.location.href ="/login"
        })
        .then(response => {
            console.log("OUI")
            if (response.ok){
                // setError("")
                return response.json()
            }else if (response.status === 403){
                console.log("je suis dans l'erreur")
                console.log(user)
                setDisconnect()
                window.location.href ="/login"
                // setError(response.error)
            }
            // setError("Error")
            // setSubmit(false)
            return ""
        })
        .then((data)=>{
            if (data){
                window.location.href ="/salon/"+data.id
            }
        })
    }


    return <div className="index">
        <div ref={refModal} className="modal">
            <p>Entrer le code</p>
            <div>
                <input type="text" placeholder="code de salon" onChange={(e) => {setSalonId(e.target.value)}}/>
            </div>
            <div>
                <button onClick={rejoindre}>Rejoindre</button>
            </div>
            <div>
                <button onClick={retour}>Retour</button>
            </div>
        </div>
        <div ref={refComposent} className="composent">
            <h1 className='titre'>Ma lib de jeu</h1>
            <h2 className='soustitre'>Bienvenue {user.username}</h2>
            <div className="buttons">
                <button onClick={rejoindreModal} className="buttonUn">Rejoindre un salon</button>
                <button onClick={createSalon} className="buttonDeux">Creer un salon</button>
                <button className="buttonTrois">Mes stats</button>
            </div>
        </div>
        {/* <Fond anime={false} /> */}
        {/* <div className="divImg">
            <img ref={refFond} src="/img/fond_connection.jpg" alt="" />
        </div> */}
    </div>
}
export default IndexSection