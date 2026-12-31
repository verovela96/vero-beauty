console.log("¡Bienvenidos a Vero Beauty!");

const API_URL = "https://dummyjson.com" + "/products/category/beauty";

const productosRespaldo = [
    {
        title: "Sérum Facial",
        description: "Hidratación y luminosidad para tu piel.",
        price: 18.99,
        thumbnail: "img/cosmeticos.jpg"
    },
    {
        title: "Crema Hidratante",
        description: "Nutrición y suavidad para una piel radiante.",
        price: 22.99,
        thumbnail: "img/cosmeticos.jpg"
    },
    {
        title: "Gloss Labial",
        description: "Brillo y color para completar tu look.",
        price: 12.99,
        thumbnail: "img/cosmeticos.jpg"
    }
];

const contenedorProductos = document.getElementById("productos-container");
const estadoProductos = document.getElementById("estado-productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalElemento = document.getElementById("total");
const contador = document.getElementById("contador-carrito");
const vaciarBtn = document.getElementById("vaciar-carrito");
const finalizarBtn = document.getElementById("finalizar-compra");
const mensajeCarrito = document.getElementById("mensaje-carrito");
const formContacto = document.getElementById("form-contacto");
const mensajeFormulario = document.getElementById("mensaje-formulario");

let carrito = (JSON.parse(localStorage.getItem("carrito")) || [])
    .map(producto => ({
        ...producto,
        precio: Number(String(producto.precio).replace(",", ".")) || 0,
        cantidad: Number(producto.cantidad) || 1
    }))
    .filter(producto => producto.nombre);

function renderizarProductos(productos) {
    contenedorProductos.innerHTML = "";

    productos.forEach(item => {
        const card = document.createElement("article");
        card.className = "producto-card";

        const img = document.createElement("img");
        img.src = item.thumbnail;
        img.alt = item.title;

        const titulo = document.createElement("h3");
        titulo.textContent = item.title;

        const descripcion = document.createElement("p");
        descripcion.textContent = item.description;

        const precio = document.createElement("p");
        precio.className = "precio";
        precio.textContent = `${Number(item.price).toFixed(2)} €`;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "agregar-carrito";
        boton.textContent = "Agregar al carrito";
        boton.addEventListener("click", () => {
            agregarAlCarrito(item.title, Number(item.price));
        });

        card.append(img, titulo, descripcion, precio, boton);
        contenedorProductos.appendChild(card);
    });
}

async function cargarProductos() {
    estadoProductos.textContent = "Cargando productos...";

    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        renderizarProductos(datos.products);
        estadoProductos.textContent = "";
    } catch (error) {
        console.error("No se pudo conectar con la API:", error);
        renderizarProductos(productosRespaldo);
        estadoProductos.textContent = "Mostrando el catálogo local.";
    }
}

function agregarAlCarrito(nombre, precio) {
    const existente = carrito.find(producto => producto.nombre === nombre);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }

    mensajeCarrito.textContent = `Se agregó "${nombre}" al carrito.`;
    mostrarCarrito();
}

function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    let total = 0;
    let cantidadTotal = 0;

    carrito.forEach((producto, indice) => {
        const elemento = document.createElement("li");
        const subtotal = producto.precio * producto.cantidad;

        const texto = document.createElement("span");
        texto.textContent = `${producto.nombre} - ${producto.precio.toFixed(2)} € c/u (Subtotal: ${subtotal.toFixed(2)} €) `;

        const menos = document.createElement("button");
        menos.type = "button";
        menos.textContent = "-";
        menos.setAttribute("aria-label", `Restar una unidad de ${producto.nombre}`);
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
        mas.type = "button";
        mas.textContent = "+";
        mas.setAttribute("aria-label", `Sumar una unidad de ${producto.nombre}`);
        mas.addEventListener("click", () => {
            producto.cantidad++;
            mostrarCarrito();
        });

        const eliminar = document.createElement("button");
        eliminar.type = "button";
        eliminar.textContent = "Eliminar";
        eliminar.addEventListener("click", () => {
            carrito.splice(indice, 1);
            mostrarCarrito();
        });

        elemento.append(texto, menos, unidades, mas, eliminar);
        listaCarrito.appendChild(elemento);

        total += subtotal;
        cantidadTotal += producto.cantidad;
    });

    totalElemento.textContent = total.toFixed(2);
    contador.textContent = cantidadTotal;
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

vaciarBtn.addEventListener("click", () => {
    carrito = [];
    mensajeCarrito.textContent = "Carrito vaciado.";
    mostrarCarrito();
});

finalizarBtn.addEventListener("click", () => {
    if (carrito.length === 0) {
        mensajeCarrito.textContent = "Tu carrito está vacío. Agrega un producto primero.";
        return;
    }

    const totalPedido = totalElemento.textContent;
    carrito = [];
    mostrarCarrito();
    mensajeCarrito.textContent = `¡Gracias por tu compra! Pedido simulado por ${totalPedido} €.`;
});

formContacto.addEventListener("submit", evento => {
    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre || !email || !mensaje) {
        evento.preventDefault();
        mensajeFormulario.textContent = "Por favor, completa todos los campos obligatorios.";
        return;
    }

    if (!correoValido.test(email)) {
        evento.preventDefault();
        mensajeFormulario.textContent = "Ingresa un correo electrónico válido.";
        return;
    }

    mensajeFormulario.textContent = "Enviando mensaje...";
});

mostrarCarrito();
cargarProductos();

