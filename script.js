// Bienvenida
console.log("¡Bienvenidos a Vero Beauty!");

// Seleccionamos los elementos del HTML
const botones = document.querySelectorAll(".agregar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");

// Creamos el carrito
let carrito = [];

// Función para mostrar los productos
function mostrarCarrito() {
    listaCarrito.innerHTML = "";

    let total = 0;

    carrito.forEach((producto, indice) => {
        const elemento = document.createElement("li");

        elemento.textContent = producto.nombre + " - " + producto.precio.toFixed(2) + " € ";

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";

        botonEliminar.addEventListener("click", () => {
            carrito.splice(indice, 1);
            mostrarCarrito();
        });

        elemento.appendChild(botonEliminar);
        listaCarrito.appendChild(elemento);

        total += producto.precio;
    });

    totalElemento.textContent = total.toFixed(2);
}

// Agregar productos al carrito
botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        carrito.push({ nombre, precio });

        mostrarCarrito();
    });
});
