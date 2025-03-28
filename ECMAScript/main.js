/*

const suma = (a, b) => a + b;


console.log(suma(5,6)); 

const numeros = [1,2,3,4,5,6,7,8,9];
const nombres = ["Diego", "Ana", "Lalo", "Armando"];

numeros.forEach(function(item, index){ 
    console.log("El numero " + item + " esta en el indice:" + index );
})

nombres.forEach((UserName) => {
    console.log("Hola este es un correo para: " + UserName)
})

const mensajes = nombres.map((userName) => {
    const mensaje = `Hola este es un correo para ${userName}`;
    console.log(mensaje);
    return mensaje; 
})

const nuevosNumeros = numeros.map((number) =>  number*2)

console.log(nuevosNumeros);

console.log(mensajes); 

const elements = mensajes.map((mensaje) => `<h1 class = "message">${mensaje}</h1>`); 

console.log(elements);

const messageContainer= document.querySelector(".message-container"); 

elements.forEach((element) => {
    messageContainer.insertAdjacentHTML("beforeend",element); 
})

const CalculateArea = (width, height) => {

    return width*height
} 


console.log(CalculateArea(5, 10));


const fetchUserData = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ id: 1, name: "Alice" });  // Objeto que simula datos de usuario
      }, 2000);
    });
  };
  
  const getUser = async () => {
  
    const userData = await fetchUserData();  // Espera a que se resuelva la promesa
  
    console.log(userData);  // Muestra el resultado en consola
  
  };
  
  getUser();


class Producto { 
    constructor(nombre, precio, cantidad){
        this.nombre = nombre; 
        this.precio = precio;
        this.cantidad = cantidad; 
    }

    obtenerDetalles(){
        return `Producto: ${this.nombre}, - Precio: ${this.precio}, - Stock: ${this.cantidad}`;
    }

    actualizarStock(cantidad){
       this.cantidad+=cantidad; 
    }
}

const producto1 = new Producto('Laptop',2000, 25);
producto1.actualizarStock(-20);
console.log(producto1.obtenerDetalles()); 

*/

// Array para guardar los destinos
const destinos = [];

// Función para registrar un destino de viaje

function registrarDestino(destino, fecha, transporte) {
    // TODO: Crear un objeto con los datos del destino
    let nuevoViaje = {
        destino: destino,
        fecha: fecha,
        transporte: transporte,
        costo: calcularCosto(destino, transporte)
    };

    destinos.push(nuevoViaje);
}

// Función para calcular el costo del viaje
function calcularCosto(destino, transporte) {
    let costoBase = 0;

    // Costo base por destino
    if (destino === "Paris") {
        costoBase = 500;
    } else if (destino === "Londres") {
        costoBase = 400;
    } else if (destino === "New York") {
        costoBase = 600;
    }

    // Costo adicional por tipo de transporte
    if (transporte === "Avión") {
        costoBase += 200;
    } else if (transporte === "Tren") {
        costoBase += 100;
    }

    return costoBase;
}

// Función para mostrar el itinerario de los viajes registrados
 function mostrarItinerario(){
    // TODO: Recorrer el arreglo de destinos y mostrar la información de cada uno
    for (let i = 0; i < destinos.length; i++) {
        let viaje = destinos[i];
        console.log("Destino: " + viaje.destino);
        console.log("Fecha: " + viaje.fecha);
        console.log("Transporte: " + viaje.transporte);
        console.log("Costo: $" + viaje.costo);
        console.log("---------------------------");
    }
}

function iniciarApp() {


    // Ejemplo de cómo registrar destinos
    registrarDestino("Paris", "2024-06-15", "Avión");
    registrarDestino("Londres", "2024-07-01", "Tren");

    // Mostrar el itinerario de los viajes
    mostrarItinerario();
}


// Ejecutar la aplicación
iniciarApp();