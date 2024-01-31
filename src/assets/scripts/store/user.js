import { action, map } from 'nanostores';

const UserDefault = {
    connect: false,
    token:"",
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
        userStored.setKey("token", userLocal.token)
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
    userStored.setKey("token", data["token"])
    userStored.setKey("username", data["username"])
    userStored.setKey("chakra_profile", data["chakra_profile"])
    console.log(userStored)
    const userLocal = JSON.stringify(userStored.value);
    localStorage.setItem("userMyGamme", userLocal)
    console.log(localStorage.getItem("userMyGamme"))
}

export const setToken = (token) => {
    userStored.setKey("token", token)
    const userLocal = JSON.stringify(userStored.value);
    localStorage.setItem("userMyGamme", userLocal)
}


export const setDisconnect = () => {
    localStorage.removeItem("userMyGamme")
    userStored = map(UserDefault)
    console.log("userStored")
    console.log(userStored)
}

export default userStored