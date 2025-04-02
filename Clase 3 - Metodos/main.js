
/* 

let numbers = [];
let count = parseInt(prompt("How many numbers do you want to enter?"), 10);

for (let i = 0; i < count; i++) {
  numbers[i] = prompt(`Introduce the number ${i+1}`);
}

console.log(numbers);


numbers.sort((a,b) => a - b );

console.log(numbers);


*/ 



const letras = ["H", "o", "l", "a"];

const mensaje = letras.reduce((palabra, letra) => palabra + letra);

console.log(letras[0] + letras[1] + letras[2] + letras[3]);
console.log(letras);
console.log(mensaje);


const tareas = [

{
    estado: "completado",
},

{   
    estado: "completado",
},

{   
    estado: "completado",
},

{   
    estado: "pendiente",
}

]

const verificarTareas = tareas.every((tarea) => tarea.estado === "completado"); 

console.log(verificarTareas); 


const numeros = [1,2,3,4,5,6,7];

const incluyeOcho = numeros.includes(8);

console.log(incluyeOcho);

const incluyeTarea = tareas.some((tarea) => tarea.estado === "pendiente");

console.log(incluyeTarea);



const objetoRaro = {

    arreglo: [
    
    [ 
        {
            nombre : "Leonardo",
        },

        {
            nombre : " Angelica"
        }

    ],

    [ 
        {
            nombre : "Renato",
        },

        {
            nombre : " Manizha"
        }

    ],

    [ 
        {
            nombre : "Vika",
        },

        {
            nombre : " Nour"
        }

    ],

    ]
}

console.log(objetoRaro.arreglo[2][0].nombre);

/* Objeto */ 

const carritoCompras = {

    productos : [],


    agregarProducto: function(producto){
        this.productos.push(producto.toLowerCase());
    },

    eliminarProducto: function(product){
        const indiceProducto = this.productos.indexOf(product.toLowerCase());
        if(indiceProducto === -1){
            console.log (`No se encontro el producto ${product}`);
            return; 
        }

        this.productos.splice(indiceProducto, 1); 
    },

    mostrarProductos: function(){
        console.log(this.productos);
    }

}


carritoCompras.agregarProducto("Kiwi");

carritoCompras.agregarProducto("Fresa");

carritoCompras.agregarProducto("Manzana");

carritoCompras.mostrarProductos();

carritoCompras.eliminarProducto("FRESA");

carritoCompras.mostrarProductos();





const items = [
    { nombre: "Camiseta", precio: 15, categoria: "Ropa" },
    { nombre: "Laptop", precio: 800, categoria: "Electrónica" },
    { nombre: "Libro", precio: 12, categoria: "Educación" },
    { nombre: "Zapatos", precio: 50, categoria: "Ropa" },
    { nombre: "Celular", precio: 600, categoria: "Electrónica" },
];



const filtrar = items.filter(num => num.precio < 100);

console.log(filtrar);


items.sort((a, b) => a.nombre.localeCompare(b.nombre));

console.log(items);


const SoloNombres = items.map(num =>num.nombre);

console.log(SoloNombres)


const SumadePrecios = items.reduce((acumulador, num) => acumulador+ num.precio, 0);

console.log(SumadePrecios);

const sonPares = items.every(num => num.precio % 2 === 0 );

console.log(sonPares); 


const IncluyeenLista = items.some((item) => item.nombre === "Camiseta");

console.log(IncluyeenLista);

const encontrar = items.find(num => num.precio > 40);

console.log(encontrar);

const hasLaptop = items.some(item => item.nombre.includes("Laptop"));
console.log(hasLaptop);






