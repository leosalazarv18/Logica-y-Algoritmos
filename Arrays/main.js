const persona = {
    nombre: "Diego",
    edad: 21, 
    esMayorEdad: true, 
    saludar: function() {
        console.log(`Hola me llamo: ${this.nombre}`)
    }
}

persona.saludar();

console.log(persona);

const persona2 = Object.create(persona);
console.log(persona2);
persona2.saludar();

const persona3 = Object.assign(persona);
console.log(persona3);

const numbers = [1,2,3,4,5,6];
console.log(numbers);

const newNumbers = Array.from(numbers);
console.log(newNumbers);

const frutas = ["Kiwi", "Platano", "Manzana"];
console.log(frutas);

frutas.shift()

console.log(frutas);

frutas.unshift("Pera")

console.log(frutas);

frutas.pop();
console.log(frutas);

frutas.push("Mango");
console.log(frutas); 

console.log(frutas.length)



const grupo = [

    {
        nombre : "Diego"
    },


    {
        nombre : "Ana"
    },


    {
        nombre : "Marian"
    },

    {
        nombre : "Angel"
    },

    {
        nombre : "Hannah"
    }
]

let busquedaUsuario = "Ana"

const target = grupo.find((integrante) => integrante.nombre === busquedaUsuario );

console.log(target);

const mensajes = grupo.map((elemento,i, arr) => {
    console.log(arr[i]);
        return `El nombre de ${elemento.nombre} esta guardado en el orden ${i+1}`;
})

console.log(mensajes);


const invitados = grupo.filter((persona) => persona.nombre != ("Diego")); 

console.log(invitados);



grupo.forEach((persona) => console.log(persona.nombre)); 


const numeros = [ 100, 200, 19, 30, 20, 18, 94]

console.log(numeros.sort()); 


////////////////////////Entregable///////////


const ListaDeCompras = [];

// function agregarProducto with arrow


const agregarProducto = (arr, producto) => {
    if (!arr.includes(producto)) arr.push(producto); // if producto is not included in arr, push this product
    return arr;
  };

function eliminarProducto(producto){ 

    ListaDeCompras.pop(producto)
}; 

agregarProducto(ListaDeCompras, 1); // Adds 1 
agregarProducto(ListaDeCompras, 2); // Adds 2
agregarProducto(ListaDeCompras, 3); // Adds 3
agregarProducto(ListaDeCompras, 2); // No change

// function mostrarItems with forEach

ListaDeCompras.forEach(function(items){
    console.log(items);

});