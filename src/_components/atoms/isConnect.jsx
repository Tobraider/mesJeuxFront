import "../../assets/styles/atoms/isConnect.scss";
import { useEffect } from "react";
import { useStore } from "@nanostores/react";
import userStored, {restaured, isConnected, setDisconnect} from "../../assets/scripts/store/user";

const IsConnect = ({leToken}) =>{

    const user = useStore(userStored)
    
    useEffect(()=>{
        restaured()
    },[])

    useEffect(()=>{
        console.log("merdeUn")
        // restaured()
        if(!isConnected()){
            console.log("deco")
            window.location.href ="/login"
        }
        console.log(user)
    },[user])

    const logout = () => {
        console.log("merdeDeux")
        console.log("localStorage.getItem('userMyGamme')")
        console.log(localStorage.getItem("userMyGamme"))
        console.log("sa mere")
        console.log(user)
        console.log("sa mere la")
        console.log(leToken)
        let token = ""
        if (leToken == "salon"){
            console.log("je passe la")
            token = user.tokenSalon
        }else if (leToken == "user"){
            token = user.tokenUser
            console.log("je passe la &")
        }
        console.log(token)
        fetch(`http://localhost:8080/api/auth/disconnect`, {
        // fetch(`http://25.59.231.225:8080/api/auth/disconnect`, {
            method: 'POST', 
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'Authorization': "Bearer "+token
            }, 
            body: JSON.stringify({
                username: user.username,
                token: token
                // tokenSalon: "fijieighrj"
            })
        }).then(response => {
            setDisconnect()
            window.location.href ="/login"
        })
    }

    const acceuil = () => {
        window.location.href = "/"
    }

    return <div className="isConnect">
        <div className="button">
            <button onClick={logout}>logout</button>
            <button onClick={acceuil}>acceuil</button>
        </div>
    </div>
}
export default IsConnect