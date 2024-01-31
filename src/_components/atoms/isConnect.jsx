import "../../assets/styles/atoms/isConnect.scss";
import { useEffect } from "react";
import { useStore } from "@nanostores/react";
import userStored, {restaured, isConnected, setDisconnect} from "../../assets/scripts/store/user";

const IsConnect = () =>{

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
        setDisconnect()
        console.log("localStorage.getItem('userMyGamme')")
        console.log(localStorage.getItem("userMyGamme"))
        console.log("sa mere")
        console.log(user)
        console.log("sa mere la")
        window.location.href ="/login"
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