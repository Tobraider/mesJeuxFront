import PionChakra from "./pionChakra.jsx";
import Plateau from "./plateau.jsx";
import PionVu from "./pionVu.jsx";
import PionNoir from "./pionNoir.jsx";

import { useEffect, useRef, useState } from 'react';

const PlateauJoueur = ({moi, name, pionPlacement, callBackPlacement, nombreAPlacer, sendMessagePlateauJoueur, fini}) => {

    const [peutRentrer, setPeutRentrer] = useState([false, false, false, false, false, false, false, false])
    const [isHovered, setIsHovered] = useState([false, false, false, false, false, false, false, false, false])
    const [isHoveredChampHuit, setIsHoveredChampHuit] = useState(false)
    const [peutFaireAction, setPeutFaireAction] = useState([false, false, false, false, false, false, false, false])
    const [pionsRestant, setPionsRestant] = useState(0)
    const [pionsSelectionnable, setPionsSelectionnable] = useState([[[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []]])
    const [pasFait, setPasFait] = useState(0)
    // const [action, setAction] = useState(null)
    const [pionChoisi, setPionChoisi] = useState([])
    const [peutLa, setPeutLa] = useState([[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false]])
    const [modale, setModale] = useState(false)

    function initPionsSelectionnable() {
        return [[[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []], [[], [], []]]
    }

    function initPeutLa() {
        return [[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false, false, false],[false]]
    }

    function callBackPionAction(action){
        if(peutFaireAction[action]){
            sendMessagePlateauJoueur("choixAction", {action:action})
            setPionChoisi([])
        }
    }

    function returnChampVa(qui, pas){
        console.log("je passe la ???")
        let c = 0;
        let sens = 0
        let j = qui[0]
        let pasFait = 0
        let champ = qui[0]
        if (pas > 0){
            sens = 1
        }else{
            sens = -1
        }
        console.log(sens)
        console.log(j)
        console.log(moi.plateauJoueur.champsLock.length)
        while (c != 1 && pasFait != pas){
            if (moi.plateauJoueur.champsLock.length == j && sens == 1){
                c = 1
            }
            if (sens == 1){
                if (!moi.plateauJoueur.champsLock[j]){
                    pasFait += sens
                }
            }else if (sens == -1){
                if (j-2 >= 0){
                    if (!moi.plateauJoueur.champsLock[j-2]){
                        pasFait += sens
                        console.log("c'est bon pour les pas ?")
                    }
                }else{
                    console.log("BIIIIIIIIIIIIIIG ERRRRRRRRRRRRRROOOOOOOOOOOOOOOOOOOOOOOOOOOORRRRRRRRRR")
                }
            } 
            j += sens
        }
        if (qui.length == 1){
            const result = []
            for (let i = 0; i < 3; i++){
                console.log('je passe la '+i)
                if (moi.plateauJoueur.champs[champ][i] != null){
                    console.log("c'est bon ca")
                    let dejaJouer = false;
                    moi.pionJouerArriver.forEach(pion => {
                        if (champ == pion[0] && i == pion[1]){
                            console.log("c'est bon ca et le aussi")
                            dejaJouer = true
                        }
                    });
                    if (!dejaJouer){
                        console.log("c'est bon ca et le aussi parce que false")
                        console.log(c)
                        if (c == 1 && moi.plateauJoueur.champs[champ][i] == 7){
                            result.push(8)
                        }else if (c != 1) {
                            console.log(j)
                            result.push(j)
                        }
                    }
                    else{
                        result.push(null)
                    }
                }else{
                    result.push(null)
                }
            }
            console.log(result)
            return result
        }else{
            if (c != 1){
                console.log("j'arrive bien a sortir ")
                return j
            }else if (moi.plateauJoueur.champs[qui[0]][qui[1]] == 7 && c == 1){
                return 8
            }
        }
    }

    function TripleDescente(){
        console.log("je sais pas ecrire ?")
        const result = initPionsSelectionnable()
        const tripleDescente = moi.actionPossible.tripleDescente
        if (moi.pionJouerDepart.length == 0){
            for (let i = 0; i < 8; i++){
                if (tripleDescente.actions[i] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] != null){
                            result[i][j].push(returnChampVa([i, j], 3));
                        }
                    }
                }
                if (tripleDescente.actionNoir[i] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] == 7){
                            result[i][j].push(8);
                        }
                    }
                }
            }
            setPasFait(0)
        }
        else if (moi.pionJouerDepart.length == 1){
            setPasFait(1)
        }
        console.log(result)
        setPionsSelectionnable(result)
        // setAction(0)
        setPeutLa(initPeutLa())
    }

    const TripleUneDescente = () => {
        const result = initPionsSelectionnable()
        const tripleUneDescente = moi.actionPossible.tripleUneDescente
        if (moi.pionJouerDepart.length == 0){
            Object.keys(tripleUneDescente.possibilite).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]), parseInt(element[4])], 1))
            })
            setPasFait(0)
        }else if (moi.pionJouerDepart.length == 1){
            Object.keys(tripleUneDescente.possibilite).forEach((elementun) => {
                if (elementun[1] == moi.pionJouerDepart[0][0] && elementun[4] == moi.pionJouerDepart[0][1]){
                    Object.keys(tripleUneDescente.possibilite[elementun]).forEach((elementdeux) => {
                        result[elementdeux[1]][elementdeux[4]].push(returnChampVa([parseInt(elementdeux[1]), parseInt(elementdeux[4])], 1))
                    })
                }
            })
            setPasFait(1)
        }
        else if (moi.pionJouerDepart.length == 2){
            Object.keys(tripleUneDescente.possibilite).forEach((elementun) => {
                if (elementun[1] == moi.pionJouerDepart[0][0] && elementun[4] == moi.pionJouerDepart[0][1]){
                    Object.keys(tripleUneDescente.possibilite[elementun]).forEach((elementdeux) => {
                        if (elementdeux[1] == moi.pionJouerDepart[1][0] && elementdeux[4] == moi.pionJouerDepart[1][1]){
                            tripleUneDescente.possibilite[elementun][elementdeux].forEach((champ) => {
                                let resultChampVa = returnChampVa([champ], 1)
                                for (let i = 0; i < 3; i++){
                                    if (resultChampVa[i] != null){
                                        result[champ][i].push(resultChampVa[i])
                                    }
                                }
                            })
                        }
                    })
                }
            })
        }
        else if (moi.pionJouerDepart.length == 3){
            setPasFait(3)
        }
        console.log("je fais les test la ici")
        console.log(result)
        setPionsSelectionnable(result)
        // setAction(1)
        setPeutLa(initPeutLa())
    }

    const DoubleEtUneDescente = () => {
        const result = initPionsSelectionnable()
        const doubleEtUneDescente = moi.actionPossible.doubleEtUneDescente
        if (moi.pionJouerDepart.length == 0){
            Object.keys(doubleEtUneDescente.unePuisDeuxDescente).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]), parseInt(element[4])], 1))
            })
            Object.keys(doubleEtUneDescente.deuxPuisUneDescente).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]), parseInt(element[4])], 2))
            })
            setPasFait(0)
        }else if (moi.pionJouerDepart.length == 1){
            if (doubleEtUneDescente.unePuisDeuxDescente != null){
                Object.keys(doubleEtUneDescente.unePuisDeuxDescente).forEach((element) => {
                    console.log("les tests")
                    console.log(moi.pionJouerDepart[0][0])
                    console.log(moi.pionJouerDepart[0][1])
                    console.log(element[1])
                    console.log(element[4])
                    console.log(moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4])
                    if (moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4]){
                        doubleEtUneDescente.unePuisDeuxDescente[element].forEach((champ) => {
                            let resultChampVa = returnChampVa([champ], 2)
                            for (let i = 0; i < 3; i++){
                                if (resultChampVa[i] != null){
                                    result[champ][i].push(resultChampVa[i])
                                }
                            }
                        })
                    }
                })
            }else{
                Object.keys(doubleEtUneDescente.deuxPuisUneDescente).forEach((element) => {
                    if (moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4]){
                        doubleEtUneDescente.deuxPuisUneDescente[element].forEach((champ) => {
                            let resultChampVa = returnChampVa([champ], 1)
                            for (let i = 0; i < 3; i++){
                                if (resultChampVa[i] != null){
                                    result[champ][i].push(resultChampVa[i])
                                }
                            }
                        })
                    }
                })
            }
            setPasFait(1)
        }
        setPionsSelectionnable(result)
        // setAction(2)
        setPeutLa(initPeutLa())
    }

    const DoubleMonte = () => {
        const result = initPionsSelectionnable()
        const doubleMonte = moi.actionPossible.doubleMonte
        if (moi.pionJouerDepart.length == 0){
            for (let i = 0; i < 8; i++){
                if (doubleMonte.actions[i] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] != null){
                            result[i][j].push(returnChampVa([i, j], -2));
                        }
                    }
                }
            }
            setPasFait(0)
        }
        setPionsSelectionnable(result)
        // setAction(3)
        setPeutLa(initPeutLa())
    }

    const DeuxUneMonte = () => {
        const result = initPionsSelectionnable()
        const deuxUneMonte = moi.actionPossible.deuxUneMonte
        if (moi.pionJouerDepart.length == 0){    
            Object.keys(deuxUneMonte.possibilite).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]), parseInt(element[4])], -1))
            })
            setPasFait(0)
        }else if (moi.pionJouerDepart.length == 1){    
            Object.keys(deuxUneMonte.possibilite).forEach((element) => {
                if (moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4]){
                    deuxUneMonte.possibilite[element].forEach((champ)=>{
                        let resultChampVa = returnChampVa([champ], -1)
                        for (let i = 0; i < 3; i++){
                            if (resultChampVa[i] != null){
                                result[champ][i].push(resultChampVa[i])
                            }
                        }
                    })
                }
            })
            setPasFait(1)
        }
        console.log(result)
        console.log(pionChoisi)
        setPionsSelectionnable(result)
        // setAction(4)
        setPeutLa(initPeutLa())
    }

    const MonteDescend = () => {
        const result = initPionsSelectionnable()
        const monteDescend = moi.actionPossible.monteDescend
        if (moi.pionJouerDepart.length == 0){
            Object.keys(monteDescend.monteDescend).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]),parseInt(element[4])], -1))
            })
            Object.keys(monteDescend.descendMonte).forEach((element) => {
                result[element[1]][element[4]].push(returnChampVa([parseInt(element[1]),parseInt(element[4])], 1))
            })
            setPasFait(0)
        }else if (moi.pionJouerDepart.length == 1){
            if (monteDescend.monteDescend != null){
                Object.keys(monteDescend.monteDescend).forEach((element) => {
                    console.log(element)
                    console.log(moi.pionJouerDepart)
                    if (moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4]){
                        console.log("je fais les test")
                        monteDescend.monteDescend[element].forEach((champ)=>{
                            console.log(champ)
                            let resultChampVa = returnChampVa([champ], 1)
                            console.log(resultChampVa)
                            for (let i = 0; i < 3; i++){
                                if (resultChampVa[i] != null){
                                    result[champ][i].push(resultChampVa[i])
                                }
                            }
                        })
                    }
                })
            }else{
                Object.keys(monteDescend.descendMonte).forEach((element) => {
                    if (moi.pionJouerDepart[0][0] == element[1] && moi.pionJouerDepart[0][1] == element[4]){
                        monteDescend.descendMonte[element].forEach((champ)=>{
                            let resultChampVa = returnChampVa([champ], -1)
                            for (let i = 0; i < 3; i++){
                                if (resultChampVa[i] != null){
                                    result[champ][i].push(resultChampVa[i])
                                }
                            }
                        })
                    }
                })
            }
            setPasFait(1)
        }
        console.log("je suis passer la")
        setPionsSelectionnable(result)
        // setAction(5)
        setPeutLa(initPeutLa())
    }

    const MonteOuDescend = () => {
        const result = initPionsSelectionnable()
        const monteOuDescend = moi.actionPossible.monteOuDescend
        if (moi.pionJouerDepart.length == 0){
            for (let i = 0; i < 8; i++){
                if (monteOuDescend.actions[i][0] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] != null){
                            result[i][j].push(returnChampVa([i, j], -1));
                        }
                    }
                }
                if (monteOuDescend.actions[i][1] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] != null){
                            result[i][j].push(returnChampVa([i, j], 1));
                        }
                    }
                }
                if (monteOuDescend.actionNoir[i] != null){
                    for (let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] == 7){
                            result[i][j].push(8);
                        }
                    }
                }
            }
            setPasFait(0)
        }
        setPionsSelectionnable(result)
        // setAction(6)
        setPeutLa(initPeutLa())
    }

    const SwitchChakra = () => {
        // TODO AFFICHE LA FENETRE DE SELCTION
        setModale(true)
        setPasFait(0)
        setPionsSelectionnable(initPionsSelectionnable())
        // setAction(7)
        setPeutLa(initPeutLa())
    }

    function selectLuiModale(pion){
        const data = {
            pion: pion
        }
        sendMessagePlateauJoueur("selectPionSC", data)
        setModale(false)
    }

    function selectLui(champ, pion){
        if (pionChoisi.length == 0){
            let result = initPeutLa()
            console.log(pionsSelectionnable[champ][pion])
            pionsSelectionnable[champ][pion].forEach((mouvement)=>{
                console.log(mouvement)
                if (mouvement != 8){
                    for (let i = 0; i < 3; i++){
                        if (moi.plateauJoueur.champs[mouvement][i] == null){
                            result[mouvement][i] = true;
                        }
                    }
                }else{
                    result[8][0] = true
                }
            })
            setPeutLa(result)
            setPionChoisi([champ, pion])
        }else if(pionChoisi[0] == champ && pionChoisi[1] == pion){
            setPionChoisi([])
            setPeutLa(initPeutLa())
        }else{
            const data = {
                pion: pionChoisi,
                vaLa: [champ, pion]
            }
            sendMessagePlateauJoueur("bougePion", data)
            setPionChoisi([])
        }
    }

    useEffect(()=>{
        console.log("je passe la")
        let cb = 0
        const listePeutRentrer = [false, false, false, false, false, false, false, false]
        if(moi.amoi){
            for(let i = 0; i < 8; i++){
                let cbon = true
                if (i > 0){
                    if (moi.plateauJoueur.pionsChamps[i - 1]){
                        cbon = false
                    }
                }
                if (cbon){
                    cb = 0
                    for(let j = 0; j < 3; j++){
                        if (moi.plateauJoueur.champs[i][j] == null){
                            cb += 1
                            console.log("je passe la aussi")
                        }
                    }
                    console.log(cb)
                    console.log(nombreAPlacer)
                    if (cb >= nombreAPlacer){
                        console.log("je passe la aussi donc ca change nan")
                        listePeutRentrer[i] = true
                    }
                }
            }
            console.log(listePeutRentrer)
        }
        setPeutRentrer(listePeutRentrer)
    },[nombreAPlacer])

    useEffect(()=>{
        if (moi.amoi && !fini){
            console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
            console.log(moi.actionChoisi)
            setPionsRestant(moi.pions_actions)
            if (moi.pions_actions){
                console.log("pas d'erreur ici")
            }
            const listePossible = [false, false, false, false, false, false, false, false]
            setModale(false)
            // TODO rien ne saffiche car pas de champ actionChoisi pour le moment cote back
            if (moi.pions_actions && moi.actionChoisi == -1 && moi.actionsFaitesTour == 0){
                if(moi.actionPossible.tripleDescente.possible){
                    listePossible[0] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.tripleUneDescente.possible){
                    listePossible[1] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.doubleEtUneDescente.possible){
                    listePossible[2] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.doubleMonte.possible){
                    listePossible[3] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.deuxUneMonte.possible){
                    listePossible[4] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.monteDescend.possible){
                    listePossible[5] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.monteOuDescend.possible){
                    listePossible[6] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
                if(moi.actionPossible.switchChakra.possible){
                    listePossible[7] = true
                    setPasFait(0)
                    setPionsSelectionnable(initPionsSelectionnable())
                    // setAction(null)
                    setPeutLa(initPeutLa())
                }
            }
            // console.log(moi.pionJouer)
            setPeutLa(initPeutLa())
            if (moi.actionChoisi != -1 && !moi.attenteValide){
                console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
                if (moi.actionChoisi == 0){
                    TripleDescente()
                }else if (moi.actionChoisi == 1){
                    TripleUneDescente()
                }else if (moi.actionChoisi == 2){
                    DoubleEtUneDescente()
                }else if (moi.actionChoisi == 3){
                    DoubleMonte()
                }else if (moi.actionChoisi == 4){
                    DeuxUneMonte()
                }else if (moi.actionChoisi == 5){
                    MonteDescend()
                }else if (moi.actionChoisi == 6){
                    MonteOuDescend()
                }else if (moi.actionChoisi == 7){
                    SwitchChakra()
                }
            }else{
                setPionsSelectionnable(initPionsSelectionnable())
                setPeutLa(initPeutLa())
            }
            console.log(listePossible)
            setPeutFaireAction(listePossible)
        }else{
            setPionsSelectionnable(initPionsSelectionnable())
            setPeutLa(initPeutLa())
            setPeutFaireAction([false, false, false, false, false, false, false, false])
            setPionChoisi([])
        }
    },[moi])

    // TODO erreur si appuie sur 3eme colonne pion chakra quand pas a moi

    return <div className={`plateauJoueur ${name}`}>
        {/* <Plateau name={moi.username} numero={moi.plateauJoueur.color} /> */}
        <Plateau name={moi.username} numero={0} />
        {/* <div className={`surimage plateau${moi.plateauJoueur.color}`}> */}
        <div className={`surimage plateau${0}`}>
            <div className="choixAction">
                <div className="choix un">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[0]} peutPlacer={peutFaireAction[0]} callBack={()=>{callBackPionAction(0)}} />
                </div>
                <div className="choix deux">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[1]} peutPlacer={peutFaireAction[1]} callBack={()=>{callBackPionAction(1)}} />
                </div>
                <div className="choix trois">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[2]} peutPlacer={peutFaireAction[2]} callBack={()=>{callBackPionAction(2)}} />
                </div>
                <div className="choix quatre">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[3]} peutPlacer={peutFaireAction[3]} callBack={()=>{callBackPionAction(3)}} />
                </div>
                <div className="choix cinq">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[4]} peutPlacer={peutFaireAction[4]} callBack={()=>{callBackPionAction(4)}} />
                </div>
                <div className="choix six">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[5]} peutPlacer={peutFaireAction[5]} callBack={()=>{callBackPionAction(5)}} />
                </div>
                <div className="choix sept">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[6]} peutPlacer={peutFaireAction[6]} callBack={()=>{callBackPionAction(6)}} />
                </div>
                <div className="choix huit">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[7]} peutPlacer={peutFaireAction[7]} callBack={()=>{callBackPionAction(7)}} />
                </div>
            </div>
            <div className={`pionNoirRestant`}>
                <PionNoir name={`pion0 ${moi.pions_actions < 1 ? "hidden" : ""}`} isPresent={true} peutPlacer={false}/>
                <PionNoir name={`pion1 ${moi.pions_actions < 2 ? "hidden" : ""}`} isPresent={true} peutPlacer={false}/>
                <PionNoir name={`pion2 ${moi.pions_actions < 3 ? "hidden" : ""}`} isPresent={true} peutPlacer={false}/>
                <PionNoir name={`pion3 ${moi.pions_actions < 4 ? "hidden" : ""}`} isPresent={true} peutPlacer={false}/>
                <PionNoir name={`pion4 ${moi.pions_actions < 5 ? "hidden" : ""}`} isPresent={true} peutPlacer={false}/>
            </div>
            <div className="pionsVu">
                <PionVu name="pion0" numero={0} isOK={moi.pionsVu[0]}/>
                <PionVu name="pion1" numero={1} isOK={moi.pionsVu[1]}/>
                <PionVu name="pion2" numero={2} isOK={moi.pionsVu[2]}/>
                <PionVu name="pion3" numero={3} isOK={moi.pionsVu[3]}/>
                <PionVu name="pion4" numero={4} isOK={moi.pionsVu[4]}/>
                <PionVu name="pion5" numero={5} isOK={moi.pionsVu[5]}/>
                <PionVu name="pion6" numero={6} isOK={moi.pionsVu[6]}/>
                {/* <PionVu name="pion0" numero={0} isOK={true}/>
                <PionVu name="pion1" numero={1} isOK={true}/>
                <PionVu name="pion2" numero={2} isOK={true}/>
                <PionVu name="pion3" numero={3} isOK={true}/>
                <PionVu name="pion4" numero={4} isOK={true}/>
                <PionVu name="pion5" numero={5} isOK={true}/>
                <PionVu name="pion6" numero={6} isOK={true}/> */}
            </div>
            <div className="pions">
                <div className="pos0">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[0][0].length && pionChoisi.length == 0) || peutLa[0][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[0][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [0] && pionChoisi[1] == [0]))) || peutLa[0][0]}  selectionned={pionChoisi[0] == [0] && pionChoisi[1] == [0]} callBack={()=>selectLui(0, 0)} numero={moi.plateauJoueur.champs[0][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[0][1].length && pionChoisi.length == 0) || peutLa[0][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[0][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [0] && pionChoisi[1] == [1]))) || peutLa[0][1]}  selectionned={pionChoisi[0] == [0] && pionChoisi[1] == [1]} callBack={()=>selectLui(0, 1)} numero={moi.plateauJoueur.champs[0][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[0][2].length && pionChoisi.length == 0) || peutLa[0][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[0][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [0] && pionChoisi[1] == [2]))) || peutLa[0][2]}  selectionned={pionChoisi[0] == [0] && pionChoisi[1] == [2]} callBack={()=>selectLui(0, 2)} numero={moi.plateauJoueur.champs[0][2]}/>
                </div>
                <div className="pos1 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[1][0].length && pionChoisi.length == 0) || peutLa[1][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[1][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [1] && pionChoisi[1] == [0]))) || peutLa[1][0]}  selectionned={pionChoisi[0] == [1] && pionChoisi[1] == [0]} callBack={()=>selectLui(1, 0)} numero={moi.plateauJoueur.champs[1][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[1][1].length && pionChoisi.length == 0) || peutLa[1][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[1][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [1] && pionChoisi[1] == [1]))) || peutLa[1][1]}  selectionned={pionChoisi[0] == [1] && pionChoisi[1] == [1]} callBack={()=>selectLui(1, 1)} numero={moi.plateauJoueur.champs[1][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[1][2].length && pionChoisi.length == 0) || peutLa[1][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[1][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [1] && pionChoisi[1] == [2]))) || peutLa[1][2]}  selectionned={pionChoisi[0] == [1] && pionChoisi[1] == [2]} callBack={()=>selectLui(1, 2)} numero={moi.plateauJoueur.champs[1][2]}/>
                </div>
                <div className="pos2 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[2][0].length && pionChoisi.length == 0) || peutLa[2][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[2][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [2] && pionChoisi[1] == [0]))) || peutLa[2][0]}  selectionned={pionChoisi[0] == [2] && pionChoisi[1] == [0]} callBack={()=>selectLui(2, 0)} numero={moi.plateauJoueur.champs[2][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[2][1].length && pionChoisi.length == 0) || peutLa[2][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[2][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [2] && pionChoisi[1] == [1]))) || peutLa[2][1]}  selectionned={pionChoisi[0] == [2] && pionChoisi[1] == [1]} callBack={()=>selectLui(2, 1)} numero={moi.plateauJoueur.champs[2][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[2][2].length && pionChoisi.length == 0) || peutLa[2][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[2][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [2] && pionChoisi[1] == [2]))) || peutLa[2][2]}  selectionned={pionChoisi[0] == [2] && pionChoisi[1] == [2]} callBack={()=>selectLui(2, 2)} numero={moi.plateauJoueur.champs[2][2]}/>
                </div>
                <div className="pos3 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[3][0].length && pionChoisi.length == 0) || peutLa[3][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[3][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [3] && pionChoisi[1] == [0]))) || peutLa[3][0]}  selectionned={pionChoisi[0] == [3] && pionChoisi[1] == [0]} callBack={()=>selectLui(3, 0)} numero={moi.plateauJoueur.champs[3][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[3][1].length && pionChoisi.length == 0) || peutLa[3][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[3][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [3] && pionChoisi[1] == [1]))) || peutLa[3][1]}  selectionned={pionChoisi[0] == [3] && pionChoisi[1] == [1]} callBack={()=>selectLui(3, 1)} numero={moi.plateauJoueur.champs[3][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[3][2].length && pionChoisi.length == 0) || peutLa[3][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[3][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [3] && pionChoisi[1] == [2]))) || peutLa[3][2]}  selectionned={pionChoisi[0] == [3] && pionChoisi[1] == [2]} callBack={()=>selectLui(3, 2)} numero={moi.plateauJoueur.champs[3][2]}/>
                </div>
                <div className="pos4 paquet2">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[4][0].length && pionChoisi.length == 0) || peutLa[4][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[4][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [4] && pionChoisi[1] == [0]))) || peutLa[4][0]}  selectionned={pionChoisi[0] == [4] && pionChoisi[1] == [0]} callBack={()=>selectLui(4, 0)} numero={moi.plateauJoueur.champs[4][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[4][1].length && pionChoisi.length == 0) || peutLa[4][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[4][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [4] && pionChoisi[1] == [1]))) || peutLa[4][1]}  selectionned={pionChoisi[0] == [4] && pionChoisi[1] == [1]} callBack={()=>selectLui(4, 1)} numero={moi.plateauJoueur.champs[4][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[4][2].length && pionChoisi.length == 0) || peutLa[4][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[4][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [4] && pionChoisi[1] == [2]))) || peutLa[4][2]}  selectionned={pionChoisi[0] == [4] && pionChoisi[1] == [2]} callBack={()=>selectLui(4, 2)} numero={moi.plateauJoueur.champs[4][2]}/>
                </div>
                <div className="pos5 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[5][0].length && pionChoisi.length == 0) || peutLa[5][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[5][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [5] && pionChoisi[1] == [0]))) || peutLa[5][0]}  selectionned={pionChoisi[0] == [5] && pionChoisi[1] == [0]} callBack={()=>selectLui(5, 0)} numero={moi.plateauJoueur.champs[5][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[5][1].length && pionChoisi.length == 0) || peutLa[5][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[5][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [5] && pionChoisi[1] == [1]))) || peutLa[5][1]}  selectionned={pionChoisi[0] == [5] && pionChoisi[1] == [1]} callBack={()=>selectLui(5, 1)} numero={moi.plateauJoueur.champs[5][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[5][2].length && pionChoisi.length == 0) || peutLa[5][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[5][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [5] && pionChoisi[1] == [2]))) || peutLa[5][2]}  selectionned={pionChoisi[0] == [5] && pionChoisi[1] == [2]} callBack={()=>selectLui(5, 2)} numero={moi.plateauJoueur.champs[5][2]}/>
                </div>
                <div className="pos6 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[6][0].length && pionChoisi.length == 0) || peutLa[6][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[6][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [6] && pionChoisi[1] == [0]))) || peutLa[6][0]}  selectionned={pionChoisi[0] == [6] && pionChoisi[1] == [0]} callBack={()=>selectLui(6, 0)} numero={moi.plateauJoueur.champs[6][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[6][1].length && pionChoisi.length == 0) || peutLa[6][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[6][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [6] && pionChoisi[1] == [1]))) || peutLa[6][1]}  selectionned={pionChoisi[0] == [6] && pionChoisi[1] == [1]} callBack={()=>selectLui(6, 1)} numero={moi.plateauJoueur.champs[6][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[6][2].length && pionChoisi.length == 0) || peutLa[6][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[6][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [6] && pionChoisi[1] == [2]))) || peutLa[6][2]}  selectionned={pionChoisi[0] == [6] && pionChoisi[1] == [2]} callBack={()=>selectLui(6, 2)} numero={moi.plateauJoueur.champs[6][2]}/>
                </div>
                <div className="pos7 paquet">
                    <PionChakra name={`pion1 ${(pionsSelectionnable[7][0].length && pionChoisi.length == 0) || peutLa[7][0] ? "border-noir" : ""}`} actif={(pionsSelectionnable[7][0].length && (pionChoisi.length == 0 || (pionChoisi[0] == [7] && pionChoisi[1] == [0]))) || peutLa[7][0]}  selectionned={pionChoisi[0] == [7] && pionChoisi[1] == [0]} callBack={()=>selectLui(7, 0)} numero={moi.plateauJoueur.champs[7][0]}/>
                    <PionChakra name={`pion2 ${(pionsSelectionnable[7][1].length && pionChoisi.length == 0) || peutLa[7][1] ? "border-noir" : ""}`} actif={(pionsSelectionnable[7][1].length && (pionChoisi.length == 0 || (pionChoisi[0] == [7] && pionChoisi[1] == [1]))) || peutLa[7][1]}  selectionned={pionChoisi[0] == [7] && pionChoisi[1] == [1]} callBack={()=>selectLui(7, 1)} numero={moi.plateauJoueur.champs[7][1]}/>
                    <PionChakra name={`pion3 ${(pionsSelectionnable[7][2].length && pionChoisi.length == 0) || peutLa[7][2] ? "border-noir" : ""}`} actif={(pionsSelectionnable[7][2].length && (pionChoisi.length == 0 || (pionChoisi[0] == [7] && pionChoisi[1] == [2]))) || peutLa[7][2]}  selectionned={pionChoisi[0] == [7] && pionChoisi[1] == [2]} callBack={()=>selectLui(7, 2)} numero={moi.plateauJoueur.champs[7][2]}/>
                </div>
                <div className="pos8">
                    <div className={`champ ${peutLa[8][0] ? "border-noir" : ""} ${peutLa[8][0] && isHoveredChampHuit ? "border-jaune" : ""}`} onMouseOver={()=>setIsHoveredChampHuit(true)} onMouseOut={()=>setIsHoveredChampHuit(false)} onClick={()=>{if(peutLa[8]){selectLui(8, 0)}}}>
                        {moi.plateauJoueur.champNoir ? <div className="info"><p>{moi.plateauJoueur.champNoir}</p><PionChakra name="pionNoir" numero={7} /></div>:""}
                        {/* {true ? <div className="info"><p>{1}</p><PionChakra name="pionNoir" numero={7} /></div>:""} */}
                    </div>
                </div>
            </div>
            <div className="pionsNoir">
                <div className={`pionInit ${peutRentrer[0] && pionPlacement ? "border-noir" : "hidden"} ${peutRentrer[0] && pionPlacement && isHovered[8] ? "border-jaune" : ""}`} onMouseOver={()=>setIsHovered([false, false, false, false, false, false, false, false, true])} onMouseOut={()=>setIsHovered([false, false, false, false, false, false, false, false, false])} onClick={()=>{if(pionPlacement && peutRentrer[0]){callBackPlacement(0)}}}/>
                <PionNoir name={`pion0`} peutPlacer={!moi.plateauJoueur.pionsChamps[0] && pionPlacement && peutRentrer[1] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[0]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[0] && pionPlacement && peutRentrer[1] && pionsRestant){callBackPlacement(1)}}} />
                <PionNoir name={`pion1`} peutPlacer={!moi.plateauJoueur.pionsChamps[1] && pionPlacement && peutRentrer[2] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[1]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[1] && pionPlacement && peutRentrer[2] && pionsRestant){callBackPlacement(2)}}} />
                <PionNoir name={`pion2`} peutPlacer={!moi.plateauJoueur.pionsChamps[2] && pionPlacement && peutRentrer[3] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[2]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[2] && pionPlacement && peutRentrer[3] && pionsRestant){callBackPlacement(3)}}} />
                <PionNoir name={`pion3`} peutPlacer={!moi.plateauJoueur.pionsChamps[3] && pionPlacement && peutRentrer[4] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[3]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[3] && pionPlacement && peutRentrer[4] && pionsRestant){callBackPlacement(4)}}} />
                <PionNoir name={`pion4`} peutPlacer={!moi.plateauJoueur.pionsChamps[4] && pionPlacement && peutRentrer[5] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[4]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[4] && pionPlacement && peutRentrer[5] && pionsRestant){callBackPlacement(5)}}} />
                <PionNoir name={`pion5`} peutPlacer={!moi.plateauJoueur.pionsChamps[5] && pionPlacement && peutRentrer[6] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[5]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[5] && pionPlacement && peutRentrer[6] && pionsRestant){callBackPlacement(6)}}} />
                <PionNoir name={`pion6`} peutPlacer={!moi.plateauJoueur.pionsChamps[6] && pionPlacement && peutRentrer[7] && pionsRestant} isPresent={moi.plateauJoueur.pionsChamps[6]} callBack={()=>{if(!moi.plateauJoueur.pionsChamps[6] && pionPlacement && peutRentrer[7] && pionsRestant){callBackPlacement(7)}}} />
                {/* <PionNoir name="pion0" isPresent={true} />
                <PionNoir name="pion1" isPresent={false} />
                <PionNoir name="pion2" isPresent={true} />
                <PionNoir name="pion3" isPresent={false} />
                <PionNoir name="pion4" isPresent={true} />
                <PionNoir name="pion5" isPresent={true} />
                <PionNoir name="pion6" isPresent={true} /> */}
            </div>
        </div>
        {modale && (<div className="fenetreChoixPion">
            <div className="placementPion">
                <PionChakra name={`pion0 ${moi.actionPossible.switchChakra.quoi[0] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[0]} callBack={()=>{selectLuiModale(0)}} numero={0}/>
                <PionChakra name={`pion1 ${moi.actionPossible.switchChakra.quoi[1] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[1]} callBack={()=>{selectLuiModale(1)}} numero={1}/>
                <PionChakra name={`pion2 ${moi.actionPossible.switchChakra.quoi[2] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[2]} callBack={()=>{selectLuiModale(2)}} numero={2}/>
                <PionChakra name={`pion3 ${moi.actionPossible.switchChakra.quoi[3] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[3]} callBack={()=>{selectLuiModale(3)}} numero={3}/>
                <PionChakra name={`pion4 ${moi.actionPossible.switchChakra.quoi[4] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[4]} callBack={()=>{selectLuiModale(4)}} numero={4}/>
                <PionChakra name={`pion5 ${moi.actionPossible.switchChakra.quoi[5] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[5]} callBack={()=>{selectLuiModale(5)}} numero={5}/>
                <PionChakra name={`pion6 ${moi.actionPossible.switchChakra.quoi[6] ? "border-blanc": ""}`} actif={moi.actionPossible.switchChakra.quoi[6]} callBack={()=>{selectLuiModale(6)}} numero={6}/>
            </div>
        </div>)}
    </div>

}

export default PlateauJoueur