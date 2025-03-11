import "../../assets/styles/sections/signup.scss"
import React, { useEffect, useRef, useState } from 'react';
// import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import { useStore } from "@nanostores/react";
import userStored, {setConnect} from "../../assets/scripts/store/user";
import Fond from "../atoms/fond.jsx"

const Signup = ({location}) =>{

    const user = useStore(userStored)
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error,setError] = useState("")
    const [submit, setSubmit] = useState(false)

    // const refFond = useRef()

    // function bougeImage(){
    //     const fond = refFond.current;
    //     fond.style.marginTop = `${window.innerHeight - fond.offsetHeight + 5}px`
    // }

    // useEffect(() => {
    //     console.log("test un")
    //     console.log(user)
    //     // console.log(user.get()["connect"])
    //     bougeImage();
    //     window.onresize = bougeImage
    //     gsap.fromTo(".divImg",{opacity:0},{opacity:1,duration:10})
    // },[])

    const signup = (e) => {
        setSubmit(true)
        e.preventDefault();
        // fetch(`http://25.59.231.225:8080/api/auth/signup`, {
        fetch(`http://localhost:8080/api/auth/signup`, {
            method: 'POST', 
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }, 
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        .catch((error)=>{
            setError("Serveur injoinglable")
            setSubmit(false)
        })
        .then(response => {
            console.log("OUI")
            if (response.ok){
                setError("")
                return response.json()
            }else if (response.status === 400){
                setError(response.error)
            }
            setError("Error")
            setSubmit(false)
            return ""
        })
        .then((data)=>{
            console.log("AHAHAHA")
            if (error===""){
                console.log("ENCORE")
                console.log(data)
                setConnect(data)
                console.log("JE SWITCH LA")
                window.location.href ="/"
            }
        })
    }

    return <div className='signup'>
        <div className="form">
            <h1 className='titre'>Ma lib de jeu</h1>
            <p className="error redtext">{error}</p>
            <form method="post" action="">
                <input className={`pseudo ${username!=="" ? "green" : "red"}`} type="text" placeholder='Pseudo' onChange={(e) => setUsername(e.target.value)} />
                <input className={`password ${password!=="" ? "green" : "red"}`} type="password" placeholder='Mot de passe' onChange={(e) => setPassword(e.target.value)} />
                <input className={`password ${password===confirmPassword&&confirmPassword!=="" ? "green" : "red"}`} type="password" placeholder='Confirmé mot de passe' onChange={(e) => setConfirmPassword(e.target.value)} />
                <button onClick={signup} className={`${password===confirmPassword&&confirmPassword!==""&&username!==""&&!submit ? "submit" : "hidden"}`}>S'inscrire</button>
            </form>
            <p className={`${submit ? "info" : "hidden"}`}>Inscription...</p>
            <a href="login">Connexion</a>
        </div>
        <Fond anime={true} />
        {/* <div className="divImg">
            <img ref={refFond} src="/img/fond_connection.jpg" alt="" />
        </div> */}
    </div>
}
export default Signup