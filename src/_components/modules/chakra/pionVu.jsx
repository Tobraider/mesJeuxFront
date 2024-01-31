const PionVu = ({name, numero, isOK}) => {

    return <div className={`pionVu ${name}`}>
        {isOK ? <img src={`/img/chakra/pionVu${numero}.png`} alt={`pion vu ${numero}`} />: ""}
    </div>

}
export default PionVu;