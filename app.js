"use strict";

/* ========================================
   CONFIGURACIÓN
======================================== */

const CORREO_QUOTIDIANO = "Quotidiano@gmail.com";
const CLAVE_CARRITO = "quotidiano-carrito";

/* ========================================
   PRODUCTOS E IMÁGENES
======================================== */

const productos = [
  {
    id: 0,
    nombre: "Spaghetti",
    detalle: "Pasta larga al huevo",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_0.jpg"
  },
  {
    id: 1,
    nombre: "Ñoquis",
    detalle: "De papa, suaves y frescos",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_1.jpg"
  },
  {
    id: 2,
    nombre: "Ravioles",
    detalle: "Pasta fresca rellena",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_2.jpg"
  },
  {
    id: 3,
    nombre: "Agnolotti",
    detalle: "Pasta fresca rellena",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_3.jpg"
  },
  {
    id: 4,
    nombre: "Tagliatelle",
    detalle: "Cintas finas al huevo",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_4.jpg"
  },
  {
    id: 5,
    nombre: "Pappardelle",
    detalle: "Cintas anchas al huevo",
    categoria: "Pastas frescas",
    imagen: "imagenes/product_5.jpg"
  },
  {
    id: 6,
    nombre: "Pomodoro",
    detalle: "Tomate y albahaca",
    categoria: "Salsas",
    imagen: "imagenes/product_6.jpg"
  },
  {
    id: 7,
    nombre: "Cuatro quesos",
    detalle: "Cremosa y suave",
    categoria: "Salsas",
    imagen: "imagenes/product_7.jpg"
  },
  {
    id: 8,
    nombre: "Pesto",
    detalle: "Albahaca y parmesano",
    categoria: "Salsas",
    imagen: "imagenes/product_8.jpg"
  },
  {
    id: 9,
    nombre: "Funghi",
    detalle: "Hongos y crema",
    categoria: "Salsas",
    imagen: "imagenes/product_9.jpg"
  },
  {
    id: 10,
    nombre: "Bolognesa",
    detalle: "Tomate y ragú de carne",
    categoria: "Salsas",
    imagen: "imagenes/product_10.jpg"
  },
  {
    id: 11,
    nombre: "Crema de parmesano",
    detalle: "Suave e intensa",
    categoria: "Salsas",
    imagen: "imagenes/product_11.jpg"
  },
  {
    id: 12,
    nombre: "Queso rallado",
    detalle: "Parmesano rallado",
    categoria: "Complementos",
    imagen: "imagenes/product_12.jpg"
  },
  {
    id: 13,
    nombre: "Pan blanco",
    detalle: "Corteza dorada y miga suave",
    categoria: "Complementos",
    imagen: "imagenes/product_13.jpg"
  },
  {
    id: 14,
    nombre: "Pan integral",
    detalle: "Con harina integral y semillas",
    categoria: "Complementos",
    imagen: "imagenes/product_14.jpg"
  }
];

const descripciones = {
  "Pastas frescas": "Crudas y listas para cocinar en casa.",
  "Salsas": "Elegí la compañía para tus pastas.",
  "Complementos": "El toque final para compartir la mesa."
};

/* ========================================
   FUNCIONES GENERALES
======================================== */

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function prepararCorreo(asunto, mensaje) {
  const enlace =
    "mailto:" + CORREO_QUOTIDIANO +
    "?subject=" + encodeURIComponent(asunto) +
    "&body=" + encodeURIComponent(mensaje);

  window.location.href = enlace;
}

function leerCarrito() {
  const carritoValido = {};

  try {
    const guardado = JSON.parse(
      localStorage.getItem(CLAVE_CARRITO) || "{}"
    );

    if (
      !guardado ||
      typeof guardado !== "object" ||
      Array.isArray(guardado)
    ) {
      return carritoValido;
    }

    for (const producto of productos) {
      const cantidad = guardado[producto.id];

      if (
        Number.isInteger(cantidad) &&
        cantidad >= 1 &&
        cantidad <= 99
      ) {
        carritoValido[producto.id] = cantidad;
      }
    }
  } catch {
    return carritoValido;
  }

  return carritoValido;
}

/* ========================================
   TIENDA
   Solo se ejecuta en tienda.html.
======================================== */

const catalogo = document.querySelector("#catalogo");

if (catalogo) {
  const buscar = document.querySelector("#buscar");
  const categoria = document.querySelector("#categoria");
  const contador = document.querySelector("#cantidad-carrito");
  const resultadoBusqueda = document.querySelector("#resultado-busqueda");

  const dialogo = document.querySelector("#carrito");
  const abrirCarrito = document.querySelector("#abrir-carrito");
  const cerrarCarrito = document.querySelector("#cerrar-carrito");

  const lineasCarrito = document.querySelector("#lineas-carrito");
  const botonPedido = document.querySelector("#consultar-pedido");
  const estadoPedido = document.querySelector("#estado-pedido");
  const aviso = document.querySelector("#aviso");

  let carrito = leerCarrito();
  let temporizadorAviso;

  function mostrarAviso(mensaje) {
    aviso.textContent = mensaje;

    clearTimeout(temporizadorAviso);

    temporizadorAviso = setTimeout(() => {
      aviso.textContent = "";
    }, 3500);
  }

  function guardarCarrito() {
    try {
      localStorage.setItem(
        CLAVE_CARRITO,
        JSON.stringify(carrito)
      );
    } catch {
      // Si el navegador bloquea el almacenamiento,
      // el carrito sigue funcionando durante esta visita.
    }

    estadoPedido.textContent = "";
    actualizarCarrito();
  }

  function agregarProducto(producto) {
    const cantidadActual = carrito[producto.id] || 0;

    if (cantidadActual >= 99) {
      mostrarAviso("El máximo es 99 unidades por producto.");
      return;
    }

    carrito[producto.id] = cantidadActual + 1;

    guardarCarrito();
    mostrarAviso(producto.nombre + " agregado al carrito.");
  }

  function crearTarjeta(producto) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "producto";

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.loading = "lazy";

    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    const detalle = document.createElement("p");
    detalle.textContent = producto.detalle;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = "Agregar al carrito";

    boton.setAttribute(
      "aria-label",
      "Agregar " + producto.nombre + " al carrito"
    );

    boton.addEventListener("click", () => {
      agregarProducto(producto);
    });

    tarjeta.append(imagen, nombre, detalle, boton);

    return tarjeta;
  }

  function mostrarProductos() {
    catalogo.replaceChildren();

    const consulta = normalizar(buscar.value.trim());
    const categoriaElegida = categoria.value;

    const categorias = [
      "Pastas frescas",
      "Salsas",
      "Complementos"
    ];

    let totalResultados = 0;

    for (const nombreCategoria of categorias) {
      const encontrados = productos.filter((producto) => {
        const coincideGrupo =
          producto.categoria === nombreCategoria;

        const coincideCategoria =
          !categoriaElegida ||
          producto.categoria === categoriaElegida;

        const textoProducto = normalizar(
          producto.nombre + " " + producto.detalle
        );

        const coincideBusqueda =
          textoProducto.includes(consulta);

        return (
          coincideGrupo &&
          coincideCategoria &&
          coincideBusqueda
        );
      });

      if (encontrados.length === 0) {
        continue;
      }

      totalResultados += encontrados.length;

      const seccion = document.createElement("section");

      const titulo = document.createElement("h2");
      titulo.textContent = nombreCategoria;

      const descripcion = document.createElement("p");
      descripcion.className = "descripcion-categoria";
      descripcion.textContent = descripciones[nombreCategoria];

      const grilla = document.createElement("div");
      grilla.className = "productos";

      for (const producto of encontrados) {
        grilla.append(crearTarjeta(producto));
      }

      seccion.append(titulo, descripcion, grilla);
      catalogo.append(seccion);
    }

    resultadoBusqueda.textContent =
      totalResultados === 1
        ? "1 producto"
        : totalResultados + " productos";

    if (totalResultados === 0) {
      const mensaje = document.createElement("p");

      mensaje.textContent =
        "No encontramos productos. Probá con otro nombre o categoría.";

      catalogo.append(mensaje);
    }
  }

  function crearBotonCarrito(texto, descripcion, accion, clave) {
    const boton = document.createElement("button");

    boton.type = "button";
    boton.textContent = texto;
    boton.dataset.clave = clave;
    boton.setAttribute("aria-label", descripcion);

    boton.addEventListener("click", () => {
      accion();

      const reemplazo = Array.from(
        lineasCarrito.querySelectorAll("button")
      ).find((elemento) => elemento.dataset.clave === clave);

      // Recuperar el foco luego de actualizar las cantidades.
      if (reemplazo && !reemplazo.disabled) {
        reemplazo.focus();
      } else {
        cerrarCarrito.focus();
      }
    });

    return boton;
  }

  function actualizarCarrito() {
    const total = Object.values(carrito).reduce(
      (suma, cantidad) => suma + cantidad,
      0
    );

    contador.textContent = total;
    lineasCarrito.replaceChildren();

    for (const producto of productos) {
      const cantidad = carrito[producto.id];

      if (!cantidad) {
        continue;
      }

      const fila = document.createElement("div");
      fila.className = "linea-carrito";

      const nombre = document.createElement("strong");
      nombre.textContent = producto.nombre;

      const restar = crearBotonCarrito(
        "−",
        "Restar una unidad de " + producto.nombre,
        () => {
          if (carrito[producto.id] > 1) {
            carrito[producto.id]--;
          } else {
            delete carrito[producto.id];
          }

          guardarCarrito();
        },
        "restar-" + producto.id
      );

      const numero = document.createElement("span");
      numero.className = "cantidad-producto";
      numero.textContent = cantidad;
      numero.setAttribute(
        "aria-label",
        cantidad + " unidades"
      );

      const sumar = crearBotonCarrito(
        "+",
        "Sumar una unidad de " + producto.nombre,
        () => {
          carrito[producto.id] = Math.min(
            99,
            carrito[producto.id] + 1
          );

          guardarCarrito();
        },
        "sumar-" + producto.id
      );

      sumar.disabled = cantidad >= 99;

      const quitar = crearBotonCarrito(
        "Quitar",
        "Quitar " + producto.nombre + " del carrito",
        () => {
          delete carrito[producto.id];
          guardarCarrito();
        },
        "quitar-" + producto.id
      );

      fila.append(
        nombre,
        restar,
        numero,
        sumar,
        quitar
      );

      lineasCarrito.append(fila);
    }

    botonPedido.disabled = total === 0;

    if (total === 0) {
      const mensaje = document.createElement("p");
      mensaje.textContent = "Tu carrito está vacío.";
      lineasCarrito.append(mensaje);
    }
  }

  abrirCarrito.addEventListener("click", () => {
    actualizarCarrito();
    dialogo.showModal();
  });

  cerrarCarrito.addEventListener("click", () => {
    dialogo.close();
  });

  dialogo.addEventListener("close", () => {
    abrirCarrito.focus();
  });

  botonPedido.addEventListener("click", () => {
    const seleccionados = productos.filter(
      (producto) => carrito[producto.id]
    );

    if (seleccionados.length === 0) {
      return;
    }

    const resumen = seleccionados
      .map((producto) => {
        return (
          producto.nombre +
          " × " +
          carrito[producto.id]
        );
      })
      .join("\n");

    estadoPedido.textContent =
      "Se abrirá tu aplicación de correo. Revisá y enviá la consulta desde allí.";

    prepararCorreo(
      "Consulta de pedido — Quotidiano",
      "Hola, quisiera consultar precios y disponibilidad de:\n\n" +
      resumen +
      "\n\nQuedo a la espera de confirmación. Gracias."
    );
  });

  buscar.addEventListener("input", mostrarProductos);
  categoria.addEventListener("change", mostrarProductos);

  // Actualizar si el carrito cambia en otra pestaña.
  window.addEventListener("storage", (evento) => {
    if (evento.key === CLAVE_CARRITO || evento.key === null) {
      carrito = leerCarrito();
      actualizarCarrito();
    }
  });

  mostrarProductos();
  actualizarCarrito();
}

/* ========================================
   CONTACTO
   Solo se ejecuta en contacto.html.
======================================== */

const formulario = document.querySelector("#formulario-contacto");

if (formulario) {
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombre = formulario.elements.nombre;
    const mensaje = formulario.elements.mensaje;

    nombre.setCustomValidity(
      nombre.value.trim()
        ? ""
        : "Escribí tu nombre."
    );

    mensaje.setCustomValidity(
      mensaje.value.trim().length >= 10
        ? ""
        : "Escribí un mensaje de al menos 10 caracteres."
    );

    if (!formulario.reportValidity()) {
      return;
    }

    const datos = new FormData(formulario);

    const cuerpo =
      "Nombre: " + String(datos.get("nombre")).trim() +
      "\nCorreo: " + datos.get("correo") +
      "\nTeléfono: " + (datos.get("telefono") || "No indicado") +
      "\n\n" + String(datos.get("mensaje")).trim();

    document.querySelector("#estado-formulario").textContent =
      "El mensaje está preparado. Revisalo y envialo desde tu aplicación de correo.";

    prepararCorreo(
      datos.get("motivo") + " — Quotidiano",
      cuerpo
    );
  });

  // Limpiar avisos de validación cuando se corrige un campo.
  formulario.addEventListener("input", (evento) => {
    if (typeof evento.target.setCustomValidity === "function") {
      evento.target.setCustomValidity("");
    }
  });
}