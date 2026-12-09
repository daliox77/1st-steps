const selectMarca=document.querySelector("#marca")
    fetch("base_autos.json").then(response=>response.json())
    .then(data=>{
        data.forEach(element => {
            const informacion=document.createElement("option");
            informacion.textContent=element.marca;
            selectMarca.appendChild(informacion)
        });

    })
const selectModelo=document.querySelector("#modelo")
    fetch("base_autos.json").then(response=>response.json())
    .then(data=>{
        data.forEach(element => {
            const informacion=document.createElement("option");
            informacion.textContent=element.modelo;
            selectModelo.appendChild(informacion)
        });

    })
const selectPrecio=document.querySelector("#precio")
    fetch("base_autos.json").then(response=>response.json())
    .then(data=>{
        data.forEach(element => {
            const informacion=document.createElement("option");
            informacion.textContent=element.precio;
            selectPrecio.appendChild(informacion)
        });

    })