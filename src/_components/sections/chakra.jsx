import "../../assets/styles/sections/chakra.scss"

import { useEffect, useRef, useState } from 'react';
import { useStore } from "@nanostores/react";

import userStored, {setDisconnect} from "../../assets/scripts/store/user.js";

import { connectWebSocket, sendMessage, subscibreChannel } from "../../assets/scripts/webSocket.js"

import PionCentral from '../modules/chakra/pionCentral.jsx';
import PionChakra from "../modules/chakra/pionChakra.jsx";
import PlateauJoueur from "../modules/chakra/plateauJoueur.jsx";

const Chakra = ({id}) => {

    const user = useStore(userStored)
    // const salon = useStore(salonStored)

    const [stompClient, setStompClient] = useState()
    const [chakra, setChakra] = useState(null)
    const [moi, setMoi] = useState(null)
    const [joueur, setJoueur] = useState(null)
    const [other, setOther] = useState(null)
    const [TPJ, setTPJ] = useState(null) //Taille Plateau Joueur
    const [nFenetre, setNFenetre] = useState(null) //Nombre fenetre
    const [CTPC, setCTPC] = useState(false)
    const [tailleUn, setTailleUn] = useState(0)
    const [tailleDeux, setTailleDeux] = useState(0)
    const [peutPrendre, setPeutPrendre] = useState([[false, false, false], [false, false, false], [false, false, false]])
    const [ligneSelect, setLigneSelect] = useState([false, false, false])
    const [pionSelect, setPionSelect] = useState([false, false, false])
    const [isHovered, setIsHovered] = useState([false, false, false])
    const [nombreAPlacer, setNombreAPlacer] = useState(0)
    const [meditationPossible, setMediationPossible] = useState(false)
    const [validePossible, setValidePossible] = useState(false)
    const [annulePossible, setAnnulePossible] = useState(false)

    const refChakra = useRef()
    const refFenetreJeu = useRef()
    const refGame = useRef()

    function onReceiveGame(message){
        setChakra(message)
        const listJoueurs = []
        message.listJoueurs.forEach(joueurList => {
            if(joueur){
                if (joueurList.username != joueur.username){    
                    listJoueurs.push(joueurList)
                }else{
                    if (joueurList.username != user.username){  // Pour le joueur sera mis a jour lors du recois du moi
                        setJoueur(joueurList)
                    }
                }
            }
            else{
                if (joueurList.username != user.username){    
                    listJoueurs.push(joueurList)
                }else{
                    if (joueurList.username != user.username){  // Pour le joueur sera mis a jour lors du recois du moi
                        setJoueur(joueurList)
                    }
                }
            }
        });
        setOther(listJoueurs)
        console.log("a faire game")
    }

    function onReceiveJoueur(message){
        setMoi(message)
        setJoueur(message)
        console.log('a faire joueur')
    }

    function changeJoueur(username){
        console.log(username)
        const listJoueurs = []
        console.log(chakra.listJoueurs)
        chakra.listJoueurs.forEach(joueurList => {
            if (joueurList.username != username){    
                listJoueurs.push(joueurList)
            }else if(moi.username == username){
                console.log("je suis la")
                setJoueur(moi)
            }else{
                console.log("je suis la")
                setJoueur(joueurList)
            }
        });
        setOther(listJoueurs)
    }

    function seePlateauCentral(){
        setJoueur("plateauCentral")
    }

    function changeTailleFond(){
        console.log(nFenetre)
        // const salon = salonRef.current
        // const component = componentRef.current
        // salon.style.height = component.offsetHeight+"px"
        // console.log("salon height")
        // console.log(salon.style.height)
        // console.log(component.offsetHeight)
        console.log("a faire la pour la taille de la div principal pour le body")
        const chakraDiv = refChakra.current;
        const fenetreJeu = refFenetreJeu.current
        const game = refGame.current
        console.log(chakraDiv.style)
        if (window.innerHeight < 933 && window.innerWidth <= 710) {
            setTPJ("plateauJoueur250")
            // chakraDiv.style.height = "652px" // si cote
            chakraDiv.style.height = "647px" // si pas cote mais 2
            setTailleDeux(540)
            setTailleUn(69)
            setNFenetre(0)
            return null;
            // if(fenetreJeu){
            //     fenetreJeu.style.gridTemplateRows = "540px"
            //     game.style.gridTemplateRows = "40px auto 540px"
            // }
            // console.log(chakraDiv.style)
            // const chakraDiv = refChakra.current;
            // chakraDiv.style.height = "862px"
        }else if (window.innerHeight < 890){
            setTPJ("plateauJoueur250")
            // chakraDiv.style.height = "652px" // si cote
            chakraDiv.style.height = "647px" // si pas cote mais 2
            setTailleDeux(540)
            setTailleUn(69)
        }else{
            setTPJ("PlateauJoueurNormal")
            chakraDiv.style.height = "863px"
            setTailleDeux(800)
            setTailleUn(23)
            // if(fenetreJeu){
            //     fenetreJeu.style.gridTemplateRows = "800px"
            //     game.style.gridTemplateRows = "40px auto 800px"
            // }
        }
        if (window.innerWidth > 1110){
            if (chakraDiv.style.height == "647px"){
                chakraDiv.style.height = "652px"
                setTailleDeux(590)
                setTailleUn(23)
                // if(fenetreJeu){
                //     fenetreJeu.style.gridTemplateRows = "590px"
                //     game.style.gridTemplateRows = "40px auto 590px"
                // }
            }
            setNFenetre(3)
            console.log(joueur)
        } else if (window.innerWidth > 710) {
            setNFenetre(2)
            console.log(joueur)
        } else if (window.innerWidth > 460) {
            setTailleUn(69)
            // if (window.innerHeight >= 900) {
            //     // setTPJ("PlateauJoueurNormal")
            //     setNFenetre(1)
            // } else{
            //     setNFenetre(0)
            // }
            setNFenetre(1)
        }else{
            setTPJ("plateauJoueur250")
            chakraDiv.style.height = "647px"
            setTailleDeux(540)
            setTailleUn(69)
            // if(fenetreJeu){
            //     fenetreJeu.style.gridTemplateRows = "540px"
            //     game.style.gridTemplateRows = "40px auto 540px"
            // }
            setNFenetre(0)
        }
    }

    function selectMe (e) {
        const liste = [false, false, false]
        if (ligneSelect.indexOf(true) != e){
            const listeSelect = [false, false, false]
            // console.log(chakra.pionCentral[e].indexOf(7))
            if (chakra.pionsCentral[e].indexOf(7) != -1){
                listeSelect[chakra.pionsCentral[e].indexOf(7)] = true;
            }
            setPionSelect(listeSelect)
        }
        liste[e] = true
        setLigneSelect(liste)
    }

    function selectLui(ligne, pion){
        console.log(ligne, pion)
        const listeSelect = pionSelect
        const pionPris = chakra.pionsCentral[ligne][pion]
        if (listeSelect[pion]){
            if (chakra.pionsCentral[ligne][pion] != 7){
                listeSelect[pion] = false
            }
        }
        else{
            for(let i = 0; i < 3; i++){
                if (listeSelect[i]){
                    if (chakra.pionsCentral[ligne][i] == pionPris){
                        listeSelect[i] = false
                    }
                }
            }
            listeSelect[pion] = true
        }
        let cb = 0
        listeSelect.forEach(select => {
            if (select){
                cb += 1
            }
        });
        setPionSelect(listeSelect)
        setNombreAPlacer(cb)
        console.log(listeSelect)
    }

    function placeJetonLa(ici){
        const data = {
            ligne: ligneSelect.indexOf(true),
            pions: [],
            ici: ici
        }
        for(let i = 0; i < 3; i++){
            if (pionSelect[i]){
                data.pions.push(i)
            }
        }
        // plusDaction()
        sendMessage(stompClient, user.token, "/ws/games/chakra/placePions", data)
    }

    // function plusDaction(){
    //     setPeutPrendre([[false, false, false], [false, false, false], [false, false, false]])
    //     setLigneSelect([false, false, false])
    //     setPionSelect([false, false, false])
    // }

    const valideTour = () => {
        if(validePossible){
            sendMessage(stompClient, user.token, "/ws/games/chakra/valideTour", "")
        }
    }

    const annuleTour = () => {
        if (annulePossible){
            sendMessage(stompClient, user.token, "/ws/games/chakra/annuleTour", "")
        }
    }

    useEffect(()=>{
        if (user.token){
            console.log(stompClient)
            const connexion = async () => {
                try {
                    console.log("je pars avec l'utilisateur : "+ user.token)
                    setStompClient(await connectWebSocket(user.token));
                } catch (error) {
                    console.error("Erreur lors de la connexion WebSocket :", error);
                    // setDisconnect()
                    // window.location.href = "/login"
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
            subscibreChannel(stompClient, user.token, "/ws/games/salon/"+id, onReceiveGame)
            subscibreChannel(stompClient, user.token, "/ws/games/salon/"+id+"/"+user.username, onReceiveJoueur)
            sendMessage(stompClient, user.token, "/ws/games/chakra/refresh", "test")
        }
        // console.log(salon)
        changeTailleFond()
        var event = new Event('resize');
        window.dispatchEvent(event);
    },[stompClient])

    useEffect(()=>{
        changeTailleFond()
        window.addEventListener('resize',changeTailleFond)
    },[])

    useEffect(()=>{
        if(nFenetre > 1){
            if (joueur == "plateauCentral"){
                changeJoueur(moi.username)
            }
        }else if(nFenetre == 1){
            if (joueur == "plateauCentral"){
                setNFenetre(0)
            }
        }
    },[nFenetre])

    useEffect(()=>{
        if(nFenetre <= 1){
            if (joueur == "plateauCentral"){
                setNFenetre(0)
                setCTPC(true)
            }else if(CTPC){
                setCTPC(false)
                changeTailleFond()
            }
        }
    },[joueur])

    useEffect(()=>{
        if (moi && chakra){
            console.log("ouais la")
            console.log(moi.amoi)
            console.log(moi.actionsFaitesTour)
            console.log(!moi.attenteValide)
            console.log(moi.amoi && moi.actionsFaitesTour == 0 && !moi.attenteValide)
            if(moi.amoi && moi.actionsFaitesTour == 0 && !moi.attenteValide){
                setValidePossible(false)
                setAnnulePossible(false)
                setMediationPossible(true)
                // pour les pions du milieu A AJOUTER au moment de selection des pions faut pas de doublon
                const tableau = [[false, false, false], [false, false, false], [false, false, false]]
                chakra.pionsCentral.forEach((ligne, indexLigne)=>{
                    ligne.forEach((pion, indexPion)=>{
                        if (pion == 7){
                            tableau[indexLigne][indexPion] = true
                        } else if (moi.plateauJoueur.nbPeutPrendre[pion]){
                            tableau[indexLigne][indexPion] = true
                        }
                    })
                })
                console.log("JE PASSE LAAAAAAAA")
                console.log(tableau)
                setPeutPrendre(tableau)
                // TODO faire les checks et mettre les variable pour savoir quoi jouer
                // TODO faire une variable avec le nb de fois qu'on a un meme pions, check si sur chaque ligne on peut prendre quoi et afficher si possible de prendre au moi un
            }else if (moi.attenteValide){
                setValidePossible(true)
                setAnnulePossible(true)
                setNombreAPlacer(0)
                setPeutPrendre([[false, false, false], [false, false, false], [false, false, false]])
                setLigneSelect([false, false, false])
                setPionSelect([false, false, false])
                setMediationPossible(false)
            }else if (moi.actionsFaitesTour){
                setValidePossible(false)
                setAnnulePossible(true)
                setPeutPrendre([[false, false, false], [false, false, false], [false, false, false]])
                setLigneSelect([false, false, false])
                setPionSelect([false, false, false])
                setNombreAPlacer(0)
                setMediationPossible(false)
            }else{
                setValidePossible(false)
                setAnnulePossible(false)
                setPeutPrendre([[false, false, false], [false, false, false], [false, false, false]])
                setLigneSelect([false, false, false])
                setPionSelect([false, false, false])
                setNombreAPlacer(0)
                setMediationPossible(false)
            }
        }
    },[moi, chakra])

    // useEffect(()=>{console.log(pionSelect)},[pionSelect])

    return <div className="chakra" ref={refChakra}>
        {chakra && moi && other && joueur && (<div className={`game game${nFenetre}`} ref={refGame} style={{gridTemplateRows: `40px ${tailleUn}px ${tailleDeux}px`}}>
            <h1>Game {id}</h1>
            <div className="menuJoueur">
                {chakra.listJoueurs.map((joueurList)=> {
                    if(joueurList.username == joueur.username){
                        if (joueurList.amoi){
                            return <div className="selectJoueur select jaune-select">{joueurList.username}</div>
                        }else{
                            return <div className="selectJoueur select blanc-select">{joueurList.username}</div>
                        }
                        
                    }else{
                        if (joueurList.amoi){
                            return <div className="selectJoueur unselect jaune" onClick={()=>changeJoueur(joueurList.username)}>{joueurList.username}</div>
                        }else{
                            return <div className="selectJoueur unselect blanc" onClick={()=>changeJoueur(joueurList.username)}>{joueurList.username}</div>
                        }
                    }
                })}
                {nFenetre <= 1 && joueur!="plateauCentral" && (<div className="selectplateauCentral unselect blanc" onClick={seePlateauCentral}>plateau central</div>)}
                {nFenetre <= 1 && joueur=="plateauCentral" && (<div className="selectplateauCentral select blanc-select">plateau central</div>)}
            </div>
            <div className={`fenetreJeu fenetreJeu${nFenetre}`} ref={refFenetreJeu} style={{gridTemplateRows: `${tailleDeux}px`}}>
                {nFenetre == 3 && (<div className={`lesAutres grid${other.length}`}>
                {/* {nFenetre == 3 && (<div className={`lesAutres grid1`}> */}
                    {other.length >= 1 ? <div className="un">
                        <p className="username">{other[0].username}</p>
                        <PlateauJoueur moi={other[0]} name={"plateauJoueur250 decoupe abso"}/>
                    </div>:""}

                    {other.length >= 2 ? <div className="deux">
                        <p className="username">{other[1].username}</p>
                        <PlateauJoueur moi={other[1]} name={"plateauJoueur250 decoupe abso"}/>
                    </div>:""}

                    {other.length >= 3 ? <div className="trois">
                        <p className="username">{other[2].username}</p>
                        <PlateauJoueur moi={other[2]} name={"plateauJoueur250 decoupe abso"}/>
                    </div>:""}
                </div>)}
                {(nFenetre >=2 || (nFenetre <= 1 && joueur=="plateauCentral")) && (<div className="plateauCentral">
                    <div className="imgPlateau">
                        <img src="/img/chakra/plateauCentral.png" alt="imagePlateauCentrale" />
                    </div>
                    <div className="pionsPlateau">
                        <PionCentral name="pion1" numero={moi.pionsVu[0]}/>
                        <PionCentral name="pion2" numero={moi.pionsVu[1]}/>
                        <PionCentral name="pion3" numero={moi.pionsVu[2]}/>
                        <PionCentral name="pion4" numero={moi.pionsVu[3]}/>
                        <PionCentral name="pion5" numero={moi.pionsVu[4]}/>
                        <PionCentral name="pion6" numero={moi.pionsVu[5]}/>
                        <PionCentral name="pion7" numero={moi.pionsVu[6]}/>
                    </div>
                    <div className='pionsChakra'>
                        <div className={`ligne ligne1 ${peutPrendre[0].includes(true) && !ligneSelect[0] ? "border-noir" : "" } ${peutPrendre[0].includes(true) && !ligneSelect[0] && isHovered[0] ? "border-jaune" : "" }`} onClick={() => selectMe(0)} onMouseOver={()=>setIsHovered([true, false, false])} onMouseOut={()=>setIsHovered([false, false, false])}>
                            <PionChakra name={`pion1 ${peutPrendre[0][0] && ligneSelect[0] ? "border-noir" : ""}`} numero={chakra.pionsCentral[0][0]} actif={(peutPrendre[0][0] && ligneSelect[0])} selectionned={pionSelect[0]} callBack={()=>selectLui(0, 0)}/>
                            <PionChakra name={`pion2 ${peutPrendre[0][1] && ligneSelect[0] ? "border-noir" : ""}`} numero={chakra.pionsCentral[0][1]} actif={(peutPrendre[0][1] && ligneSelect[0])} selectionned={pionSelect[1]} callBack={()=>selectLui(0, 1)}/>
                            <PionChakra name={`pion3 ${peutPrendre[0][2] && ligneSelect[0] ? "border-noir" : ""}`} numero={chakra.pionsCentral[0][2]} actif={(peutPrendre[0][2] && ligneSelect[0])} selectionned={pionSelect[2]} callBack={()=>selectLui(0, 2)}/>
                        </div>
                        <div className={`ligne ligne2 ${peutPrendre[1].includes(true) && !ligneSelect[1] ? "border-noir" : ""} ${peutPrendre[0].includes(true) && !ligneSelect[1] && isHovered[1] ? "border-jaune" : "" }`} onClick={() => selectMe(1)} onMouseOver={()=>setIsHovered([false, true, false])} onMouseOut={()=>setIsHovered([false, false, false])}>
                            <PionChakra name={`pion1 ${peutPrendre[1][0] && ligneSelect[1] ? "border-noir" : ""}`} numero={chakra.pionsCentral[1][0]} actif={(peutPrendre[1][0] && ligneSelect[1])} selectionned={pionSelect[0]} callBack={()=>selectLui(1, 0)}/>
                            <PionChakra name={`pion2 ${peutPrendre[1][1] && ligneSelect[1] ? "border-noir" : ""}`} numero={chakra.pionsCentral[1][1]} actif={(peutPrendre[1][1] && ligneSelect[1])} selectionned={pionSelect[1]} callBack={()=>selectLui(1, 1)}/>
                            <PionChakra name={`pion3 ${peutPrendre[1][2] && ligneSelect[1] ? "border-noir" : ""}`} numero={chakra.pionsCentral[1][2]} actif={(peutPrendre[1][2] && ligneSelect[1])} selectionned={pionSelect[2]} callBack={()=>selectLui(1, 2)}/>
                        </div>
                        <div className={`ligne ligne3 ${peutPrendre[2].includes(true) && !ligneSelect[2] ? "border-noir" : ""} ${peutPrendre[0].includes(true) && !ligneSelect[2] && isHovered[2] ? "border-jaune" : "" }`} onClick={() => selectMe(2)} onMouseOver={()=>setIsHovered([false, false, true])} onMouseOut={()=>setIsHovered([false, false, false])}>
                            <PionChakra name={`pion1 ${peutPrendre[2][0] && ligneSelect[2] ? "border-noir" : ""}`} numero={chakra.pionsCentral[2][0]} actif={(peutPrendre[2][0] && ligneSelect[2])} selectionned={pionSelect[0]} callBack={()=>selectLui(2, 0)}/>
                            <PionChakra name={`pion2 ${peutPrendre[2][1] && ligneSelect[2] ? "border-noir" : ""}`} numero={chakra.pionsCentral[2][1]} actif={(peutPrendre[2][1] && ligneSelect[2])} selectionned={pionSelect[1]} callBack={()=>selectLui(2, 1)}/>
                            <PionChakra name={`pion3 ${peutPrendre[2][2] && ligneSelect[2] ? "border-noir" : ""}`} numero={chakra.pionsCentral[2][2]} actif={(peutPrendre[2][2] && ligneSelect[2])} selectionned={pionSelect[2]} callBack={()=>selectLui(2, 2)}/>
                        </div>
                    </div>
                    <div className="divButton">
                        <button className={`${meditationPossible ? "activate" : "deactivate"}`}>Mediter</button>
                        <button className={`${validePossible ? "activate" : "deactivate"}`} onClick={valideTour}>Valider</button>
                        <button className={`${annulePossible ? "activate" : "deactivate"}`} onClick={annuleTour}>Annuler</button>
                    </div>
                </div>)}
                {joueur!="plateauCentral" && (<PlateauJoueur moi={joueur} name={`${TPJ} adroite plateau3`} pionPlacement={pionSelect.includes(true)} callBackPlacement={(ici)=>{placeJetonLa(ici)}} nombreAPlacer={nombreAPlacer} sendMessagePlateauJoueur={(lien, data)=>{sendMessage(stompClient, user.token, "/ws/games/chakra/"+lien, data)}}/>)}
            </div>
        </div>)}
    </div>

}
export default Chakra