async function getPrimerUsuario() {
    const response = await fetch("http://localhost:3000/api/usuarios", {
        method: "GET",
    });
    const { data } = await response.json();
    const [primerUsuario] = data;
    const { nombre } = primerUsuario;
    console.log(nombre);
    return nombre;
}

export {
    getPrimerUsuario
}
