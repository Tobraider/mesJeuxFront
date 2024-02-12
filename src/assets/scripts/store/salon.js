import { action, deepMap } from 'nanostores';

const defaultSalon = {
    id:"",
    listJoueur:[],
    connect:[],
    connected:[],
    jeu:{},
    chefGroupe:""
}

let salonStored = deepMap(defaultSalon)

const setupSalon = (data) => {
    salonStored.setKey("id", data.id)
    salonStored.setKey("listJoueur", data.listeJoueur)
    salonStored.setKey("connect", data.connect)
    salonStored.setKey("connected", data.connected)
    salonStored.setKey("jeu", data.jeu)
    salonStored.setKey("chefGroupe", data.chefUsername)
}

const setId = (id) => {
    salonStored.setKey("id", id)
}

const setListJoueur = (listJoueur) => {
    salonStored.setKey("listJoueur", listJoueur)
}

const setJeu = (jeu) => {
    salonStored.setKey("jeu", jeu)
}

export default salonStored
export { setupSalon, setId, setListJoueur, setJeu }