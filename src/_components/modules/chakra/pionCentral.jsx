const PionCentral = ({name, numero}) => {

    return <div className={`pionCentral ${name}`}>
        {numero ? <img src={`/img/chakra/pionCentral${numero}.png`} alt={`pions ${numero}`}/>: <img src="/img/chakra/pionCentralDos.png" alt="pion cacher"/>}
    </div>

}

export default PionCentral