console.log("¡Bienvenidos a Vero Beauty!");

const botones = document.querySelectorAll(".agregar-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const contador = document.getElementById("contador-carrito");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

carrito = carrito.map(producto => ({
    ...producto,
    cantidad: producto.cantidad || 1
}));

function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((producto, indice) => {
        const elemento = document.createElement("li");

        elemento.textContent =
            `${producto.nombre} - ${producto.precio.toFixed(2)} € `;

        const menos = document.createElement("button");
        menos.textContent = "-";
        menos.addEventListener("click", () => {
            producto.cantidad--;

            if (producto.cantidad <= 0) {
                carrito.splice(indice, 1);
            }

            mostrarCarrito();
        });

        const unidades = document.createElement("span");
        unidades.textContent = ` ${producto.cantidad} `;

        const mas = document.createElement("button");
        mas.textContent = "+";
        mas.addEventListener("click", () => {
            producto.cantidad++;
            mostrarCarrito();
        });

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";
        eliminar.addEventListener("click", () => {
            carrito.splice(indice, 1);
            mostrarCarrito();
        });

        elemento.append(menos, unidades, mas, eliminar);
        listaCarrito.appendChild(elemento);

        total += producto.precio * producto.cantidad;
        cantidadTotal += producto.cantidad;
    });

    totalElemento.textContent = total.toFixed(2);
    contador.textContent = cantidadTotal;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const nombre = boton.dataset.nombre;
        const precio = Number(boton.dataset.precio);

        const existente = carrito.find(producto => producto.nombre === nombre);

        if (existente) {
            existente.cantidad++;
        } else {
            carrito.push({ nombre, precio, cantidad: 1 });
        }

        mostrarCarrito();
    });
});

mostrarCarrito();