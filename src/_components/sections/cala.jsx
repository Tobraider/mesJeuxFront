                <div className="plateauJoueur">
                    <Plateau name={user.username} numero={moi.plateauJoueur.color} />
                    {/* <Plateau name={user.username} numero={2} /> */}
                    <div className={`surimage plateau${moi.plateauJoueur.color}`}>
                    {/* <div className={`surimage plateau${2}`}> */}
                        <div className="choixAction">
                            <div className="choix un" />
                            <div className="choix deux" />
                            <div className="choix trois" />
                            <div className="choix quatre" />
                            <div className="choix cinq" />
                            <div className="choix six" />
                            <div className="choix sept" />
                            <div className="choix huit" />
                        </div>
                        <div className="pionsVu">
                            <PionVu name="pion0" numero={0} isOK={moi.pionsVu[0]}/>
                            <PionVu name="pion1" numero={1} isOK={moi.pionsVu[1]}/>
                            <PionVu name="pion2" numero={2} isOK={moi.pionsVu[2]}/>
                            <PionVu name="pion3" numero={3} isOK={moi.pionsVu[3]}/>
                            <PionVu name="pion4" numero={4} isOK={moi.pionsVu[4]}/>
                            <PionVu name="pion5" numero={5} isOK={moi.pionsVu[5]}/>
                            <PionVu name="pion6" numero={6} isOK={moi.pionsVu[6]}/>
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

    // function testActionsGene(champ, cb, action){
    //     posFinal = champ
    //     for (let i = 0; i < cb; i++){
    //         posFinal += 1
    //         while (joueur.plateauJoueur.champLock[posFinal]){
    //             posFinal +=1
    //         }
    //         let j = 0;
    //         while (j < 3){
    //             if (joueur.plateauJoueur.champs[posFinal][j] == null){
    //                 j = 3
    //             }
    //             j++
    //         }
    //         if (j==3){
    //             impossible=true
    //         }
    //     }
    //     if (impossible){
    //         return {ok: 3, depart:champ, arrive: posFinal, action:action}
    //     }
    //     if(posFinal < 8 && posFinal > 0){
    //         for (let i = 0; i < 3; i++){
    //             if (joueur.plateauJoueur.champs[posFinal][i] == null){
    //                 return {ok: 1, depart:champ, arrive: posFinal, action:action}
    //             }
    //         }
    //         return {ok: 3, depart:champ, arrive: posFinal, action:action}
    //     }
    //     if(posFinal == 8){
    //         return {ok: 2, depart:champ, arrive: 8, action:action}
    //     }else{
    //         return {ok: 0, depart:null, arrive: null, action:action}
    //     }
    // }

    // function actionPossible(){
    //     actions = {
    //         tripleDescente:{
    //             possible: false,
    //             pionsPossible:[],
    //             test:0
    //         },
    //         tripleDescenteDeUn:{
    //             possible: false,
    //             pionsPossible:[],
    //             test:0
    //         },
    //         deuxDescenteUneDescente:{
    //             possible: false,
    //             pionsPossible:{uneDescente:[],deuxDescente:[]},
    //             test:0
    //         },
    //     }
    //     listActionPossible = []
    //     c = true
    //     descentePossible = true
    //     montePossible = true
    //     i = 0
    //     j = 0
    //     while (c){
    //         if (descentePossible){
    //             listResult = testDescente(moi, listActionPossible)
    //             descentePossible = listResult[0]
    //             listActionPossible = listResult[1]
    //         }
    //         if (listActionPossible.length == 7){
    //             c = false
    //         }
    //         j++
    //         if (j==4){
    //             i++
    //             if(i==8){
    //                 c = false
    //             }
    //         }
    //     }
        // commencer par tester une descente, puis triple en repartant de la ou en etait 1 descente
        // puis test un et deux en reprennant les triple + ela ou en etait le triple puis faire 3 descente avec le deux et tout ce qui a apres...
        // faire la meme avec la monter
        // prends pion noir suffit de tester s'il y en a un en bas et s'il y a de la place en haut en legende
        // au moment ou je choisie je teste la suite dezs possiblité qu'il existe. en gros quand je parcours
        // les jeton j'essaye de les parcourir qu'une fois en leurs soumettant tout les test pas encore resolu
        // et ceux qui en inclue d'auter comme la descente de trois implique que le jeton peut descendre de 2 et de 1
    // }

    function testActionUn(){} // retenir la pos pour ne pas a avoir a la recalculer et save la ou on en est, ca fera gagner du temps
    //...