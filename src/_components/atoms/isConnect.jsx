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

    return <div>
        <button onClick={logout}>logout</button>
    </div>
}
export default IsConnect