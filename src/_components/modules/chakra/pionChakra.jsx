const PionChakra = ({name, numero}) => {

    return <div className={`pionChakra ${name}`}>
        {/* {numero != null ? <img src={`/img/chakra/pionChakra${numero}.png`} alt={`pion ${numero}`} />: <img src={`/img/chakra/pionChakra${0}.png`} alt={`pion ${0}`} />} */}
        {numero != null ? <img src={`/img/chakra/pionChakra${numero}.png`} alt={`pion ${numero}`} />: ""}
    </div>

}

export default PionChakra