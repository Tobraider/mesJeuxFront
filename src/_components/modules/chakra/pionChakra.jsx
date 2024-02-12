import { useState } from 'react';
const PionChakra = ({name, numero, actif, selectionned, callBack}) => {

    const [isHovered, setIsHovered] = useState(false)

    return <div className={`pionChakra ${name} ${actif && (isHovered || selectionned ) ? "border-jaune" : ""}`} onMouseOver={()=>{setIsHovered(true);console.log("surpasse")}} onMouseOut={()=>setIsHovered(false)} onClick={()=>{if(actif){callBack()}}}>
        {/* {numero != null ? <img src={`/img/chakra/pionChakra${numero}.png`} alt={`pion ${numero}`} />: <img src={`/img/chakra/pionChakra${0}.png`} alt={`pion ${0}`} />} */}
        {numero != null ? <img src={`/img/chakra/pionChakra${numero}.png`} alt={`pion ${numero}`} />: ""}
    </div>

}

export default PionChakra