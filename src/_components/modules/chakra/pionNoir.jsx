const PionNoir = ({name, isPresent}) => {

    return <div className={`pionNoir ${name}`}>
        {isPresent ? <img src={`/img/chakra/pionnoir.png`} alt={`pions noir`}/>: <div className="choose"></div>}
    </div>

}

export default PionNoir;