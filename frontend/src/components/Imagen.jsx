function Imagen({nombre, Archivo}) {
    return(
        <img src={`/assets/${Archivo}`} alt={nombre} />
    )
}

export default Imagen;