const Plateau = ({name, numero}) => {

    return <div className={`plateau ${name}`}>
        <img src={`/img/chakra/plateauJ${numero}.png`} alt={`plateau joueur ${numero}`} />
    </div>

}

export default Plateau