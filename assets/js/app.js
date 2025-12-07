// En este archivo manejo la lógica básica de la tienda:
// - lista de productos
// - pintar productos en pantalla
// - agregar al carrito
// - mostrar el carrito y el total
// - mostrar galería de imágenes y zoom en el detalle

// Este arreglo representa los productos de la tienda.
// En un sitio real esto vendría de un servidor, pero aquí lo dejamos fijo.
const products = [
  {
    id: 1,
    name: "Polera Negra Gótica",
    price: 19990,
    image: "assets/img/polera1.png", // imagen principal
    images: [
      "assets/img/polera1.png",
      "assets/img/polera2.png",
      "assets/img/polera3.png"
    ],
    description: "Polera negra unisex con estampado gótico blanco. Tela suave y cómoda."
  },
  {
    id: 2,
    name: "Chaqueta de Cuero Sintético",
    price: 34990,
    image: "assets/img/chaqueta1.png",
    images: [
      "assets/img/chaqueta1.png",
      "assets/img/chaqueta2.png",
      "assets/img/chaqueta3.png"
    ],
    description: "Chaqueta estilo alternativo, ideal para noches frías y conciertos."
  },
  {
    id: 3,
    name: "Pantalón Cargo Oscuro",
    price: 27990,
    image: "assets/img/pantalon1.png",
    images: [
      "assets/img/pantalon1.png",
      "assets/img/pantalon2.png",
      "assets/img/pantalon3.png"
    ],
    description: "Pantalón cargo negro con varios bolsillos y calce relajado."
  },
  {
    id: 4,
    name: "Botas Plataforma",
    price: 39990,
    image: "assets/img/bota1.png",
    images: [
      "assets/img/bota1.png",
      "assets/img/bota2.png",
      "assets/img/bota3.png"
    ],
    description: "Botas con plataforma media, cómodas pero con mucha actitud."
  }
];

// Esta función recupera el carrito desde localStorage.
// Si no hay nada guardado, devuelve un arreglo vacío.
function getCart() {
  const cartFromStorage = localStorage.getItem("cart");
  if (cartFromStorage) {
    return JSON.parse(cartFromStorage);
  }
  return [];
}

// Esta función guarda el carrito en localStorage.
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Esta función suma todos los productos del carrito
// y actualiza el numerito rojo del navbar.
function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.querySelector("#cart-count");

  if (badge) {
    badge.textContent = totalItems;
  }
}

// Esta función agrega un producto al carrito usando su id.
function addToCart(productId) {
  const cart = getCart();

  // Buscamos si el producto ya está en el carrito
  const existingItemIndex = cart.findIndex((item) => item.id === productId);

  if (existingItemIndex >= 0) {
    // Si ya está, solo sumamos 1 a la cantidad
    cart[existingItemIndex].quantity += 1;
  } else {
    // Si no está, lo agregamos con cantidad 1
    cart.push({ id: productId, quantity: 1 });
  }

  // Guardamos y actualizamos el contador
  saveCart(cart);
  updateCartCount();
}

// Esta función crea las tarjetas de productos en la página de inicio.
function renderHomeProducts() {
  const container = document.querySelector("#product-list");
  if (!container) return;

  // Limpiamos por si acaso
  container.innerHTML = "";

  products.forEach((product) => {
    // Usamos las clases de Bootstrap para las columnas
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

    // Cada card muestra imagen, nombre, precio, botones, etc.
    col.innerHTML = `
      <article class="card product-card h-100">
        <img
          src="${product.image}"
          class="card-img-top product-image"
          alt="Imagen de ${product.name}"
        >
        <div class="card-body d-flex flex-column">
          <h2 class="card-title h5">${product.name}</h2>
          <!-- Precio con clase .price para que tome el color del CSS -->
          <p class="price mb-2">
            $${product.price.toLocaleString("es-CL")}
          </p>
          <div class="mt-auto d-flex flex-column gap-2">
            <a href="producto.html?id=${product.id}" class="btn btn-outline-light">
              Ver más
            </a>
            <button class="btn btn-danger add-to-cart-btn" data-id="${product.id}">
              Agregar al carrito
            </button>
          </div>
        </div>
      </article>
    `;

    container.appendChild(col);
  });

  // Después de crear las cards, conectamos los botones "Agregar al carrito".
  const buttons = container.querySelectorAll(".add-to-cart-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const id = Number(event.currentTarget.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

// Esta función busca un producto según el id.
function findProductById(id) {
  return products.find((product) => product.id === id);
}

// Esta función arma la página de detalle del producto.
function renderProductDetail() {
  const detailContainer = document.querySelector("#product-detail");
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const idFromUrl = Number(params.get("id"));

  const product = findProductById(idFromUrl);

  // Si no encontramos el producto, mostramos un mensaje simple.
  if (!product) {
    detailContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning" role="alert">
          No encontramos este producto. Vuelve al <a href="index.html" class="alert-link">inicio</a>.
        </div>
      </div>
    `;
    return;
  }

  // Si sí encontramos el producto, lo mostramos con:
  // - imagen grande a la izquierda
  // - zoom a la derecha
  // - miniaturas abajo de la imagen
  detailContainer.innerHTML = `
    <div class="col-12 col-md-6">
      <div class="zoom-layout">
        <!-- Imagen principal -->
        <img
          src="${product.image}"
          alt="Imagen de ${product.name}"
          id="main-product-image"
          class="img-fluid rounded product-image zoom-main-img"
        >
        <!-- Cuadro de zoom a la derecha -->
        <div id="zoom-result" class="zoom-box"></div>
      </div>

      <!-- Miniaturas debajo de la imagen -->
      <div id="thumbs" class="thumb-row mt-3">
        <!-- Aquí se agregan las miniaturas con JS -->
      </div>
    </div>

    <div class="col-12 col-md-6">
      <h1 class="h3 mb-3">${product.name}</h1>
      <p class="fs-5 mb-3 price">
        Precio: <strong>$${product.price.toLocaleString("es-CL")}</strong>
      </p>
      <p class="mb-4">
        ${product.description}
      </p>
      <div class="d-flex flex-column flex-sm-row gap-2">
        <button
          class="btn btn-danger"
          id="detail-add-to-cart"
          data-id="${product.id}"
        >
          Agregar al carrito
        </button>
        <a href="index.html" class="btn btn-outline-light">
          Volver al inicio
        </a>
      </div>
    </div>
  `;

  // Conectamos el botón de "Agregar al carrito" de esta página.
  const addButton = document.querySelector("#detail-add-to-cart");
  if (addButton) {
    addButton.addEventListener("click", () => {
      addToCart(product.id);
    });
  }

  // Armamos la galería y el zoom de las imágenes
  setupImageGallery(product);
}

// Esta función arma la galería de imágenes y el efecto zoom.
function setupImageGallery(product) {
  const mainImg = document.querySelector("#main-product-image");
  const thumbsContainer = document.querySelector("#thumbs");
  const zoomResult = document.querySelector("#zoom-result");

  if (!mainImg || !thumbsContainer || !zoomResult) return;

  // Si por alguna razón el producto no tiene arreglo de imágenes,
  // usamos solo la imagen principal.
  const images = product.images && product.images.length > 0
    ? product.images
    : [product.image];

  // Pintamos las miniaturas (máx 3 para que se vea ordenado)
  thumbsContainer.innerHTML = "";
  images.slice(0, 3).forEach((imgSrc, index) => {
    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = `Vista ${index + 1} de ${product.name}`;
    img.className = "thumb-img";
    if (index === 0) {
      img.classList.add("active-thumb");
    }

    img.addEventListener("click", () => {
      // Cambiamos la imagen principal
      mainImg.src = imgSrc;

      // Actualizamos el fondo del cuadro de zoom
      zoomResult.style.backgroundImage = `url('${imgSrc}')`;

      // Marcamos la miniatura activa
      const allThumbs = thumbsContainer.querySelectorAll(".thumb-img");
      allThumbs.forEach((thumb) => thumb.classList.remove("active-thumb"));
      img.classList.add("active-thumb");
    });

    thumbsContainer.appendChild(img);
  });

  // Configuramos el cuadro de zoom con la imagen actual
  zoomResult.style.backgroundImage = `url('${mainImg.src}')`;
  zoomResult.style.backgroundRepeat = "no-repeat";
  zoomResult.style.backgroundSize = "300% auto"; // zoom 3x

  // Cuando movemos el mouse sobre la imagen principal, se mueve el zoom
  mainImg.addEventListener("mousemove", (event) => {
    const rect = mainImg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    zoomResult.style.backgroundPosition = `${x}% ${y}%`;
  });
}

// Esta función muestra el contenido del carrito en la página carrito.html.
function renderCartPage() {
  const tableBody = document.querySelector("#cart-table-body");
  const totalElement = document.querySelector("#cart-total");
  const clearButton = document.querySelector("#clear-cart");

  // Si no estamos en carrito.html, no hacemos nada.
  if (!tableBody || !totalElement || !clearButton) return;

  const cart = getCart();

  // Si el carrito está vacío mostramos un mensaje amigable.
  if (cart.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center">
          Tu carrito está vacío. Agrega algunas prendas desde la página de inicio.
        </td>
      </tr>
    `;
    totalElement.textContent = "$0";
    return;
  }

  // Si hay productos, armamos las filas.
  tableBody.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    const product = findProductById(item.id);
    if (!product) return;

    const subtotal = product.price * item.quantity;
    total += subtotal;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <strong>${product.name}</strong>
      </td>
      <td class="price">
        $${product.price.toLocaleString("es-CL")}
      </td>
      <td>
        ${item.quantity}
      </td>
      <td class="price">
        $${subtotal.toLocaleString("es-CL")}
      </td>
      <td class="text-center">
        <button class="btn btn-sm btn-outline-danger remove-item-btn" data-id="${product.id}">
          Quitar
        </button>
      </td>
    `;

    tableBody.appendChild(row);
  });

  totalElement.textContent = `$${total.toLocaleString("es-CL")}`;

  // Botones para quitar productos individuales
  const removeButtons = document.querySelectorAll(".remove-item-btn");
  removeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const id = Number(event.currentTarget.getAttribute("data-id"));
      removeItemFromCart(id);
      renderCartPage();
      updateCartCount();
    });
  });

  // Botón para vaciar todo el carrito
  clearButton.addEventListener("click", () => {
    localStorage.removeItem("cart");
    renderCartPage();
    updateCartCount();
  });
}

// Esta función quita un producto completo del carrito (no solo una unidad).
function removeItemFromCart(productId) {
  const cart = getCart();
  const newCart = cart.filter((item) => item.id !== productId);
  saveCart(newCart);
}

// Aquí conectamos todo cuando la página termina de cargar.
document.addEventListener("DOMContentLoaded", () => {
  // Siempre actualizamos el contador del carrito.
  updateCartCount();

  // Si estamos en inicio, mostramos los productos.
  renderHomeProducts();

  // Si estamos en detalle, mostramos el producto.
  renderProductDetail();

  // Si estamos en el carrito, mostramos la tabla.
  renderCartPage();
});

