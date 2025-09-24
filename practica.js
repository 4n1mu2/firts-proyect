
/*function factorial(numero){
    let  resultado = 1
    for(let i= 1; i <= numero; i++){
        resultado += resultado * i
    }
    return resultado
}
const fac = factorial(6)
console.log(fac)
console.log("otra vez: ", fac)*/

const factorial = (numero) => {
    let  resultado = 1
    for(let i= 1; i <= numero; i++){
        resultado = resultado * i
    }
    return resultado
}
const fac = factorial(6)
console.log(fac)
console.log("otra vez: ", fac)

const resetas = [
    {
        nombre: "pan",
        ingredientes:["azucar","harina ","agua"],
        precio: 45000,
        peso: 93.5
    },

    {
        nombre: "bandeja paisa",
        ingredientes:["huevo","chicharron","arroz","frijolada"],
        precio: 60000,
        peso: 8000.634
    }
]

resetas.forEach(function(reseta){
    console.log(`
        nombre de la reseta: ${reseta.nombre}
        precio: ${reseta.precio}
        ingredientes: \n ${reseta.ingredientes.map((ingrediente, i)=> `${i+1}:${ingrediente}\n`).join("-")
    }
        `)
})