import { useState } from 'react';
const PionCentral = ({name, actif, callBack, numero}) => {

    const [isHovered, setIsHovered] = useState(false)

    return <div className={`pionCentral ${name} ${actif ? "border-noir" : ""} ${actif && isHovered ? "border-jaune" : ""}`} onMouseOver={()=>setIsHovered(true)} onMouseOut={()=>setIsHovered(false)} onClick={()=>{if(actif){callBack()}}}>
        {numero ? <img src={`/img/chakra/pionCentral${numero}.png`} alt={`pions ${numero}`}/>: <img src="/img/chakra/pionCentralDos.png" alt="pion cacher"/>}
    </div>

}

export default PionCentral