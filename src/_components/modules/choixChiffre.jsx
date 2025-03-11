import "../../assets/styles/modules/choixChiffre.scss"
import { useEffect, useState} from 'react';

const ChoixChiffre = ({name, minimum, maximum, defaultValue, callBack, chef}) => {
  
    // Créer un tableau de nombres de nombreMinimum à nombreMaximum
    const [nombres, setNombres] = useState([]);

    function onChangeCallBack(e){
        callBack(e)
    }

    useEffect(()=>{
        const newNombres = []
        for (let i = minimum; i <= maximum; i++) {
            newNombres.push(i);
        }
        setNombres(newNombres)
    }, [maximum, minimum])

    return <div className={`choixChiffre ${name}`}>
        {/* {salon.id && (<div><h2>{joueurPossible}</h2></div>)} */}
        <label htmlFor={defaultValue}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 29L13.8 18.8L14.6 18L24 27.4L33.4001 18L34.2001 18.8L24 29Z" fill="#1D1D1D"/>
            </svg>
        </label>
        <select disabled={!chef} onChange={(e)=>{ onChangeCallBack(e.target.value) }} id={defaultValue} >
            {/* <option selected key={defaultValue} value={defaultValue}> {defaultValue}</option> */}
            {defaultValue ? <option selected key={defaultValue} value={defaultValue}> {defaultValue}</option> : <option selected key={"----"} value={null}>----</option>}
            {
                nombres.map((value)=> {
                    if (value != defaultValue){
                        return value !== "" ? <option value={value} key={value}>{value}</option> : ""
                    }
                })
            }
        </select>
    </div>

}
export default ChoixChiffre