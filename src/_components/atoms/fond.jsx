import "../../assets/styles/atoms/fond.scss"
import { useEffect, useRef} from 'react';
import { gsap } from "gsap";

const Fond = ({anime}) => {

    const refFond = useRef()
    const divRef = useRef()

    function bougeImage(){
        const fond = refFond.current;
        fond.style.marginTop = `${window.innerHeight - fond.offsetHeight + 5}px`
    }

    useEffect(() => {
        bougeImage();
        window.onresize = bougeImage
        if (anime){
            gsap.fromTo(".divImg",{opacity:0},{opacity:1,duration:10})
        }else{
            const div = divRef.current;
            div.style.opacity = 1
        }
    },[])

    return <div ref={divRef} className="divImg">
        <img ref={refFond} src="/img/fond_connection.jpg" alt="" />
    </div>
}

export default Fond