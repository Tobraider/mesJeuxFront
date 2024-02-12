import { action, map } from 'nanostores';

const UserDefault = {
    connect: false,
    tokenUser:"",
    tokenSalon:"",
    username: "",
    chakra_profile: {}
}

export const restaured = () => {
    let userLocal = localStorage.getItem("userMyGamme")
    console.log(userLocal)
    console.log(typeof userLocal)
    if (userLocal !== "undefined" && userLocal){
        userLocal = JSON.parse(userLocal)
        userStored.setKey("connect", true)
        userStored.setKey("tokenUser", userLocal.tokenUser)
        userStored.setKey("tokenSalon", userLocal.tokenSalon)
        userStored.setKey("username", userLocal.username)
        userStored.setKey("chakra_profile", userLocal.chakra_profile)
    }
}

let userStored = map(UserDefault)

export const isConnected = () => {
    return userStored.value.connect
}

export const setConnect = (data) => {
    userStored.setKey("connect", true)
    userStored.setKey("tokenUser", data["token"])
    userStored.setKey("tokenSalon", "")
    userStored.setKey("username", data["username"])
    userStored.setKey("chakra_profile", data["chakra_profile"])
    console.log(userStored)
    const userLocal = JSON.stringify(userStored.value);
    localStorage.setItem("userMyGamme", userLocal)
    console.log(userLocal)
    console.log(localStorage.getItem("userMyGamme"))
}

export const setTokenSalon = (token) => {
    userStored.setKey("tokenSalon", token)
    const userLocal = JSON.stringify(userStored.value);
    console.log(userLocal)
    localStorage.setItem("userMyGamme", userLocal)
}

export const setTokenUser = (token) => {
    userStored.setKey("tokenUser", token)
    const userLocal = JSON.stringify(userStored.value);
    console.log(userLocal)
    localStorage.setItem("userMyGamme", userLocal)
}


export const setDisconnect = () => {
    localStorage.removeItem("userMyGamme")
    userStored = map(UserDefault)
    console.log("userStored")
    console.log(userStored)
}

export default userStored