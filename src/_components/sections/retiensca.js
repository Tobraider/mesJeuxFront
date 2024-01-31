const [joueur, setJoueur] = useState()
    const [actions, setActions] = useState()
    const [listPions, setListPions] = useState()

    useEffect(()=>{
        setJoueur(moi)
    },[moi])

    function testChamp(champLock, listChamps, monterMax, DescenteMax){
        const listAct = [
            {possible:{qui:[], comment:[]},pionNoir:{qui:[], comment:[]}},  //triple descente
            {possible:{qui:[], comment:[]},pionNoir:{qui:[], comment:[]}},  //double descente
            {possible:{qui:[], comment:[]},pionNoir:{qui:[], comment:[]}},  //une descente
            {possible:{qui:[], comment:[]},pionNoir:{qui:[], comment:[]}},  //une monte
            {possible:{qui:[], comment:[]},pionNoir:{qui:[], comment:[]}},  //deux monte
        ]
        for (let i = 0; i < 8; i++){
            possibleLa = false
            if(i == 0){
                possibleLa=true
            // }else if (!joueur.plateauJoueur.champLock){
            }else if(!champLock[i-1]){
                possibleLa=true
            }
            if (possibleLa){
                listResulAtc = testChamp(i, listChamps, champLock, monterMax, DescenteMax)
                for(let j = 0; j < 5; j++){
                    if (listResulAtc[j].ok == 1){
                        listAct[j].possible.qui.push(listResulAtc[j].champ)
                        listAct[j].possible.comment.push(listResulAtc[j])
                    }else if(listResulAtc[j].ok == 2){
                        listAct[j].pionNoir.qui.push(listResulAtc[j].champ)
                        listAct[j].pionNoir.comment.push(listResulAtc[j])
                    }
                }
            }
        }
        return listAct
        // setListPions(listAct)
    }

    function testChamp(champ, listChamps, champLock, monterMax, descenteMax){
        resul = [null, null, null, null, null]
        posFinal = champ
        havePionNoir = false
        let i = 0
        while(i<3){
            if (listChamps[champ][i]==7){
                havePionNoir = true
                i=2
            }
            i++
        }
        let j = 0
        for (let i = 2; i >= 0; i--){
            if(i>=3-descenteMax){
                posFinal += 1
                if (posFinal == 8 && havePionNoir){
                    resul[i] = {ok: 2, depart:champ, arrive: 8, action:i}
                }else if (posFinal >= 8){
                    resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                }else{
                    let lock = false
                    if(posFinal-1 < champLock.length){
                        lock = champLock[posFinal-1]
                    }
                    while (lock){
                        posFinal +=1
                        lock = false
                        if(posFinal-1 < champLock.length){
                            lock = champLock[posFinal-1]
                        }
                    }
                    if (posFinal-1 == champLock.length && havePionNoir){
                        resul[i] = {ok: 2, depart:champ, arrive: 8, action:i}
                    }else if(posFinal-1 >= champLock.length){
                        resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                    }
                    else{
                        if(j<4){
                            j = 0;
                            while (j < 3){
                                if (listChamps[posFinal][j] == null){
                                    j = 3
                                    resul[i] = {ok: 1, depart:champ, arrive: posFinal, action:i}
                                }
                                j++
                            }
                            if (j==3){
                                resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                            }
                        }else{
                            resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                        }
                    }
                }
            }else{
                resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
            }
        }
        posFinal = champ
        j = 0
        for(let i=3; i < 5; i++){
            if(i<=2+monterMax){
                posFinal += -1
                if (posFinal <= 0){
                    resul[i] = {ok: 0, depart:null, arrive: null, action:i}
                }else{
                    let lock = false
                    if(posFinal-1 > -1){
                        lock = champLock[posFinal-1]
                    }
                    while (lock){
                        posFinal += -1
                        lock = false
                        if(posFinal-1 > -1){
                            lock = champLock[posFinal-1]
                        }
                    }
                    if(posFinal-1 <= -1){
                        resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                    }
                    else{
                        if(j<4){
                            j = 0;
                            while (j < 3){
                                if (listChamps[posFinal][j] == null){
                                    j = 3
                                    resul[i] = {ok: 1, depart:champ, arrive: posFinal, action:i}
                                }
                                j++
                            }
                            if (j==3){
                                resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                            }
                        }else{
                            resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
                        }
                    }
                }
            }else{
                resul[i] =  {ok: 0, depart:null, arrive: null, action:i}
            }
        }
        return resul
    }

    function quiPeutQuoi(joueur){
        const posInit = testChamp(joueur.plateauJoueur.champLock, joueur.plateauJoueur.champs, 3, 2)
        const actionPos = {
            tripleDescente:tripeDescenteCrea(posInit[0]),
            tripleUneDescente:null,
            doubleEtUneDescente:null,
            doubleMonte:doubleMonte(posInit[4]),
            deuxUneMonte:null,
            monteDescend:null,
            monteOuDescend:monteOuDescend(posInit[2],posInit[3]),
            getChakra:null
        }
        resultsDesc = testLesDescente(posInit, joueur.plateauJoueur.champs, joueur.plateauJoueur.champLock)
        actionPos.tripleUneDescente = resultsDesc[0]
        actionPos.doubleEtUneDescente = resultsDesc[1]
        resultsMont = testLesMonte(posInit)
        actionPos.deuxUneMonte = resultsMont[0]
        actionPos.monteDescend = regroupeResult(resultsDesc[2], resultsMont[1])
        const i = 0
        while (i<3){
            if (joueur.plateauJoueur.champs[9][i] && jetonInSac){
                actionPos.getChakra = true
            }
            i++
        }
    }

    function tripeDescenteCrea(pos){
        const tripleDescente = {
            possible: false,
            pionNoir: false,
            champ: [null, null, null, null, null, null, null, null],
            champPionNoir: [null, null, null, null, null, null, null, null]
        }
        if (pos.possible.length){
            tripleDescente.possible = true
            posInit.possible.forEach(champ => {
                tripleDescente.champ[champ.depart] = {arrive: champ.arrive}
            });
        }else if(pos.pionNoir.length){
            tripleDescente.possible = true
            tripleDescente.pionNoir = true
            posInit.pionNoir.forEach(champ => {
                tripleDescente.champ[champ.depart] = {arrive: champ.arrive}
            });
        }
        return tripleDescente;
    }

    function doubleMonte(pos){
        const doubleMonte = {
            possible: false,
            pionNoir: false,
            champ: [null, null, null, null, null, null, null, null],
            champPionNoir: [null, null, null, null, null, null, null, null]
        }
        if (pos.possible.length){
            doubleMonte.possible = true
            posInit.possible.forEach(champ => {
                doubleMonte.champ[champ.depart] = {arrive: champ.arrive}
            });
        }
    }

    function monteOuDescend(descenteUn, monteUn){
        const doubleMonte = {
            possible: false,
            pionNoir: false,
            champ: [[], [], [], [], [], [], [], []],
            champPionNoir: [null, null, null, null, null, null, null, null]
        }
        if (pos.possible.length){
            doubleMonte.possible = true
            posInit.possible.forEach(champ => {
                doubleMonte.champ[champ.depart].push({arrive: champ.arrive})
            });
        }
        if (pos.possible.length){
            tripleDescente.possible = true
            posInit.possible.forEach(champ => {
                tripleDescente.champ[champ.depart].push({arrive: champ.arrive})
            });
        }else if(pos.pionNoir.length){
            tripleDescente.possible = true
            tripleDescente.pionNoir = true
            posInit.pionNoir.forEach(champ => {
                tripleDescente.champ[champ.depart] = {arrive: champ.arrive}
            });
        }
    }

    function testLesDescente(posInit, listChamps, champLock){
        const result = []
        pas1 = true
        let lesPos1 = []
        posInit[2].possible.forEach(possibilite =>{ //pas un
            let champTest = null
            for(let i = 0; i < 3; i++){
                if(listChamps[possibilite.depart][i]!=null){
                    champTest = Array.from(listChamps)
                    champLockTest = Array.from(champLock)
                    let j = 0
                    lock = true
                    while (j < 3){
                        if (champTest[possibilite.arrive][j] != possibilite.arrive - 1){
                            lock = false
                        }
                        if (champTest[possibilite.arrive][j] == null){
                            champTest[possibilite.arrive][j] = listChamps[possibilite.depart][i]
                            if (listChamps[possibilite.depart][i] != possibilite.arrive - 1){
                                j = 3
                            }
                        }
                        j++
                    }
                    if(lock){
                        champLockTest[possibilite.arrive-1] = true
                    }
                    lesPos1.push({champs:Array.from(champTest), champsLock:Array.from(champLockTest), pos:testChamp(champLockTest, champTest, 1, 2)})
                }
            }
        })
        if (lesPos1.length == 0){
            pasun = false
        }
        pasdeux = false
        if (pasun){
            pasdeux = true
            //pas 2 donc +1, +2 et -1
        }
        if(pasdeux){
            //pas 3
        }
        //faire le pas +2 puis le pas +1
        return result
    }