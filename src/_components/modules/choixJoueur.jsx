import "../../assets/styles/modules/choixJoueur.scss"
import { useStore } from "@nanostores/react";
import salonStored from "../../assets/scripts/store/salon";
import { useEffect, useState} from 'react';

const ChoixJoueur = ({position, defaultValue, callBack, chef}) => {

    function onChangeCallBack(e){
        callBack(e, position)
    }

    const salon = useStore(salonStored)
    const [joueurPossible,setJoueurPossible] = useState([])

    useEffect(()=>{
        console.log("il est ou le useEffect la ")
        console.log(salon.id)
        console.log(salon)
        const toutLesJoueur = salon.listJoueur
        // console.log('je passe par la enfin !')
        // console.log(toutLesJoueur)
        // salon.jeu.listJoueurJoue.forEach((joueur)=>{
        //     const index = toutLesJoueur.indexOf(joueur)
        //     if (index != -1){
        //         toutLesJoueur.splice(toutLesJoueur.indexOf(joueur), 1)
        //     }
        // })
        console.log(toutLesJoueur)
        setJoueurPossible(toutLesJoueur)
    }, [salon])

    return <div className={`choixJoueur ${position}`}>
        {/* {salon.id && (<div><h2>{joueurPossible}</h2></div>)} */}
        {salon.id && (<><label htmlFor={defaultValue}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 29L13.8 18.8L14.6 18L24 27.4L33.4001 18L34.2001 18.8L24 29Z" fill="#1D1D1D"/>
            </svg>
        </label>
        <select disabled={!chef} onChange={(e)=>{ onChangeCallBack(e.target.value) }} id={defaultValue}>
            {/* {salon.jeu.listJoueurJoue[position] ? <option selected key={salon.jeu.listJoueurJoue[position]} value={salon.jeu.listJoueurJoue[position]}> {salon.jeu.listJoueurJoue[position]}</option> : <option selected key={"joueur"+position} value={null}> {"choix du joueur "+position}</option>} */}
            {salon.jeu.listJoueurJoue[position] ? <option key={"joueur"+position} value={"null"}> {"choix du joueur "+position}</option> : <option selected key={"joueur"+position} value={null}> {"choix du joueur "+position}</option>}
            {
                joueurPossible.map((value)=> {
                    // console.log("VALUE LA")
                    // console.log(value)
                    // if (value !== ""){
                    //     console.log(value)
                    // }
                    // return <option value={value} key={value}>{value}</option>
                    if (salon.connect.includes(value)){
                        if (salon.jeu.listJoueurJoue.indexOf(value) != -1){
                            if (value === salon.jeu.listJoueurJoue[position]){
                                console.log("je passe la enfin")
                                console.log(value)
                                console.log(salon.jeu.listJoueurJoue[position])
                                return <option selected value={value} key={value}>{value}</option>
                            }
                        }else{
                            return value !== "" ? <option value={value} key={value}>{value}</option> : ""
                        }
                    }
                })
            }
        </select></>)}
    </div>

}
export default ChoixJoueur