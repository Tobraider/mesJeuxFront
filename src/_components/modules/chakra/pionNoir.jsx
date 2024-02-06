import { useEffect, useRef, useState } from 'react';
const PionNoir = ({name, isPresent, peutPlacer, callBack}) => {

    const [isHovered, setIsHovered] = useState(false)

    return <div className={`pionNoir ${name}`}>
        {isPresent ? <img src={`/img/chakra/pionnoir.png`} alt={`pions noir`}/>: <div className={`choose ${peutPlacer ? "border-peut" : ""} ${peutPlacer && isHovered ? "border-jaune" : ""}`} onMouseOver={()=>setIsHovered(true)} onMouseOut={()=>setIsHovered(false)} onClick={()=>{if(peutPlacer){callBack()}}}></div>}
    </div>

}

export default PionNoir;