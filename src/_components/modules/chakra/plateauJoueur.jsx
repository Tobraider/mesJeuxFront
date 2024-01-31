import PionChakra from "./pionChakra.jsx";
import Plateau from "./plateau.jsx";
import PionVu from "./pionVu.jsx";
import PionNoir from "./pionNoir.jsx";

import { useEffect, useRef, useState } from 'react';

const PlateauJoueur = ({moi, name, amoi, actions}) => {

    return <div className={`plateauJoueur ${name}`}>
        <Plateau name={moi.username} numero={moi.plateauJoueur.color} />
        {/* <Plateau name={moi.username} numero={2} /> */}
        <div className={`surimage plateau${moi.plateauJoueur.color}`}>
        {/* <div className={`surimage plateau${2}`}> */}
            <div className="choixAction">
                <div className="choix un">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[0]} />
                </div>
                <div className="choix deux">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[1]} />
                </div>
                <div className="choix trois">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[2]} />
                </div>
                <div className="choix quatre">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[3]} />
                </div>
                <div className="choix cinq">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[4]} />
                </div>
                <div className="choix six">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[5]} />
                </div>
                <div className="choix sept">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[6]} />
                </div>
                <div className="choix huit">
                    <PionNoir name="pionnoir" isPresent={moi.plateauJoueur.actions[7]} />
                </div>
            </div>
            <div className="pionsVu">
                <PionVu name="pion0" numero={0} isOK={moi.pionsVu[0]}/>
                <PionVu name="pion1" numero={1} isOK={moi.pionsVu[1]}/>
                <PionVu name="pion2" numero={2} isOK={moi.pionsVu[2]}/>
                <PionVu name="pion3" numero={3} isOK={moi.pionsVu[3]}/>
                <PionVu name="pion4" numero={4} isOK={moi.pionsVu[4]}/>
                <PionVu name="pion5" numero={5} isOK={moi.pionsVu[5]}/>
                <PionVu name="pion6" numero={6} isOK={moi.pionsVu[6]}/>
                {/* <PionVu name="pion0" numero={0} isOK={true}/>
                <PionVu name="pion1" numero={1} isOK={true}/>
                <PionVu name="pion2" numero={2} isOK={true}/>
                <PionVu name="pion3" numero={3} isOK={true}/>
                <PionVu name="pion4" numero={4} isOK={true}/>
                <PionVu name="pion5" numero={5} isOK={true}/>
                <PionVu name="pion6" numero={6} isOK={true}/> */}
            </div>
            <div className="pions">
                <div className="pos0">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[0][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[0][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[0][2]} />
                </div>
                <div className="pos1 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[1][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[1][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[1][2]} />
                </div>
                <div className="pos2 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[2][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[2][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[2][2]} />
                </div>
                <div className="pos3 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[3][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[3][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[3][2]} />
                </div>
                <div className="pos4 paquet2">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[4][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[4][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[4][2]} />
                </div>
                <div className="pos5 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[5][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[5][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[5][2]} />
                </div>
                <div className="pos6 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[6][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[6][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[6][2]} />
                </div>
                <div className="pos7 paquet">
                    <PionChakra name="pion1" numero={moi.plateauJoueur.champs[7][0]} />
                    <PionChakra name="pion2" numero={moi.plateauJoueur.champs[7][1]} />
                    <PionChakra name="pion3" numero={moi.plateauJoueur.champs[7][2]} />
                </div>
                <div className="pos8">
                    <div className="champ">
                        {moi.plateauJoueur.champNoir ? <div className="info"><p>{moi.plateauJoueur.champNoir}</p><PionChakra name="pionNoir" numero={7} /></div>:""}
                        {/* {true ? <div className="info"><p>{1}</p><PionChakra name="pionNoir" numero={7} /></div>:""} */}
                    </div>
                </div>
            </div>
            <div className="pionsNoir">
                <PionNoir name="pion0" isPresent={moi.plateauJoueur.pionsChamps[0]} />
                <PionNoir name="pion1" isPresent={moi.plateauJoueur.pionsChamps[1]} />
                <PionNoir name="pion2" isPresent={moi.plateauJoueur.pionsChamps[2]} />
                <PionNoir name="pion3" isPresent={moi.plateauJoueur.pionsChamps[3]} />
                <PionNoir name="pion4" isPresent={moi.plateauJoueur.pionsChamps[4]} />
                <PionNoir name="pion5" isPresent={moi.plateauJoueur.pionsChamps[5]} />
                <PionNoir name="pion6" isPresent={moi.plateauJoueur.pionsChamps[6]} />
                {/* <PionNoir name="pion0" isPresent={true} />
                <PionNoir name="pion1" isPresent={false} />
                <PionNoir name="pion2" isPresent={true} />
                <PionNoir name="pion3" isPresent={false} />
                <PionNoir name="pion4" isPresent={true} />
                <PionNoir name="pion5" isPresent={true} />
                <PionNoir name="pion6" isPresent={true} /> */}
            </div>
        </div>
    </div>

}

export default PlateauJoueur