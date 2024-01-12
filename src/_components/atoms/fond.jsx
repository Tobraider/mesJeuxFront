import "../../assets/styles/atoms/fond.scss"
import { useEffect, useRef} from 'react';
import { gsap } from "gsap";

const Fond = ({anime}) => {

    const refFond = useRef()
    const divRef = useRef()

    function bougeImage(){
        console.log("je passe aussi ici")
        const div = divRef.current;
        if (document.body.offsetHeight > window.innerHeight){
            // fond.style.top = `${window.innerHeight - fond.offsetHeight + 5}px`
            console.log("je passe la pd")
            console.log(div.offsetHeight)
            div.style.position = "sticky"
            div.style.marginTop = `-${div.offsetHeight}px`
            // div.style.marginTop = "-724px"
            // div.style.bottom = "0px"
        }else{
            div.style.position = "absolute"
            // console.log()
            // div.style.top = `${window.innerHeight - div.offsetHeight}px`
            // console.log("je passe la")
            // console.log(`-${window.innerHeight - document.body.offsetHeight}`)
            // div.style.marginTop = `${window.innerHeight - document.body.offsetHeight}px`
            // if (window.innerHeight - document.body.offsetHeight > 0){
            //     console.log("je passe la enfaite")
            //     console.log(window.innerHeight)
            //     console.log(document.body.offsetHeight)
            //     div.style.marginTop = `${div.style.marginTop + window.innerHeight - document.body.offsetHeight}px`
            // }
        }
        if (window.innerHeight < 1279){
            const fond = refFond.current
            fond.style.marginLeft = `-${fond.clientWidth/2 - window.innerWidth/2}px`
        }
    }

    useEffect(() => {
        bougeImage();
        window.addEventListener('resize',bougeImage)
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