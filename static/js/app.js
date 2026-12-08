
/* =========================================================
   NEXTCOMPUTACIÓN — CATÁLOGO GENERAL
   Archivo: static/js/app.js
   Imágenes remotas: Wikimedia Commons
   No requiere descargar fotografías.
========================================================= */

"use strict";

/* ================= CONFIGURACIÓN ================= */

const WHATSAPP_NUMBER = ""; // Ejemplo: 5493794000000

const CATEGORIAS = [
    "Todas",
    "Procesadores",
    "Placas de video",
    "Motherboards",
    "Memorias RAM",
    "Almacenamiento",
    "Fuentes",
    "Gabinetes",
    "Refrigeración",
    "Monitores",
    "Teclados",
    "Mouse",
    "Auriculares"
];

/* ================= CATÁLOGO ================= */

const PRODUCTOS = [

    // INTEL CORE
    ...[
        "Intel Core i3-2100", "Intel Core i3-3220",
        "Intel Core i3-4130", "Intel Core i3-6100",
        "Intel Core i3-7100", "Intel Core i3-8100",
        "Intel Core i3-9100F", "Intel Core i3-10100F",
        "Intel Core i3-12100F", "Intel Core i3-13100F",
        "Intel Core i3-14100F",

        "Intel Core i5-2400", "Intel Core i5-3470",
        "Intel Core i5-4460", "Intel Core i5-6500",
        "Intel Core i5-7400", "Intel Core i5-8400",
        "Intel Core i5-9400F", "Intel Core i5-10400F",
        "Intel Core i5-11400F", "Intel Core i5-12400F",
        "Intel Core i5-13400F", "Intel Core i5-14400F",

        "Intel Core i7-2600", "Intel Core i7-3770",
        "Intel Core i7-4770", "Intel Core i7-6700",
        "Intel Core i7-7700", "Intel Core i7-8700",
        "Intel Core i7-9700K", "Intel Core i7-10700K",
        "Intel Core i7-11700K", "Intel Core i7-12700K",
        "Intel Core i7-13700K", "Intel Core i7-14700K",

        "Intel Core i9-9900K", "Intel Core i9-10900K",
        "Intel Core i9-11900K", "Intel Core i9-12900K",
        "Intel Core i9-13900K", "Intel Core i9-14900K",

        "Intel Core Ultra 5 125H", "Intel Core Ultra 5 245K",
        "Intel Core Ultra 7 155H", "Intel Core Ultra 7 265K",
        "Intel Core Ultra 9 185H", "Intel Core Ultra 9 285K"
    ].map(nombre => crearProducto(nombre, "Intel", "Procesadores")),

    // INTEL XEON
    ...[
        "Intel Xeon E3-1230 V2",
        "Intel Xeon E3-1240 V3",
        "Intel Xeon E3-1230 V5",
        "Intel Xeon E3-1240 V6",
        "Intel Xeon E5-2620 V2",
        "Intel Xeon E5-2670 V2",
        "Intel Xeon E5-2680 V3",
        "Intel Xeon E5-2690 V4",
        "Intel Xeon E-2136",
        "Intel Xeon E-2288G",
        "Intel Xeon Silver 4210",
        "Intel Xeon Silver 4314",
        "Intel Xeon Gold 5218",
        "Intel Xeon Gold 6338",
        "Intel Xeon Platinum 8280",
        "Intel Xeon Platinum 8480+"
    ].map(nombre => crearProducto(nombre, "Intel", "Procesadores")),

    // AMD RYZEN
    ...[
        "AMD Ryzen 3 1200", "AMD Ryzen 3 2200G",
        "AMD Ryzen 3 3100", "AMD Ryzen 3 3200G",
        "AMD Ryzen 3 4100", "AMD Ryzen 3 5300G",
        "AMD Ryzen 3 8300G",

        "AMD Ryzen 5 1600", "AMD Ryzen 5 2600",
        "AMD Ryzen 5 3600", "AMD Ryzen 5 4500",
        "AMD Ryzen 5 5500", "AMD Ryzen 5 5600",
        "AMD Ryzen 5 5600G", "AMD Ryzen 5 5600X",
        "AMD Ryzen 5 7500F", "AMD Ryzen 5 7600",
        "AMD Ryzen 5 7600X", "AMD Ryzen 5 8400F",
        "AMD Ryzen 5 8600G", "AMD Ryzen 5 9600X",

        "AMD Ryzen 7 1700", "AMD Ryzen 7 2700X",
        "AMD Ryzen 7 3700X", "AMD Ryzen 7 5700X",
        "AMD Ryzen 7 5700G", "AMD Ryzen 7 5800X",
        "AMD Ryzen 7 5800X3D", "AMD Ryzen 7 7700",
        "AMD Ryzen 7 7800X3D", "AMD Ryzen 7 8700G",
        "AMD Ryzen 7 9700X", "AMD Ryzen 7 9800X3D",

        "AMD Ryzen 9 3900X", "AMD Ryzen 9 3950X",
        "AMD Ryzen 9 5900X", "AMD Ryzen 9 5950X",
        "AMD Ryzen 9 7900", "AMD Ryzen 9 7900X",
        "AMD Ryzen 9 7950X", "AMD Ryzen 9 7950X3D",
        "AMD Ryzen 9 9900X", "AMD Ryzen 9 9950X"
    ].map(nombre => crearProducto(nombre, "AMD", "Procesadores")),

    // AMD PROFESIONALES
    ...[
        "AMD Ryzen Threadripper 1950X",
        "AMD Ryzen Threadripper 2990WX",
        "AMD Ryzen Threadripper 3960X",
        "AMD Ryzen Threadripper 3970X",
        "AMD Ryzen Threadripper 3990X",
        "AMD Ryzen Threadripper 7970X",
        "AMD Ryzen Threadripper 7980X",
        "AMD EPYC 7302",
        "AMD EPYC 7742",
        "AMD EPYC 7763",
        "AMD EPYC 9654",
        "AMD Athlon 3000G",
        "AMD Athlon 200GE",
        "AMD FX-6300",
        "AMD FX-8350"
    ].map(nombre => crearProducto(nombre, "AMD", "Procesadores")),

    // NVIDIA GEFORCE
    ...[
        "NVIDIA GeForce GTX 750 Ti",
        "NVIDIA GeForce GTX 950",
        "NVIDIA GeForce GTX 960",
        "NVIDIA GeForce GTX 970",
        "NVIDIA GeForce GTX 980",
        "NVIDIA GeForce GTX 1050",
        "NVIDIA GeForce GTX 1050 Ti",
        "NVIDIA GeForce GTX 1060",
        "NVIDIA GeForce GTX 1070",
        "NVIDIA GeForce GTX 1080",
        "NVIDIA GeForce GTX 1650",
        "NVIDIA GeForce GTX 1660",
        "NVIDIA GeForce GTX 1660 Super",

        "NVIDIA GeForce RTX 2060",
        "NVIDIA GeForce RTX 2070",
        "NVIDIA GeForce RTX 2080",
        "NVIDIA GeForce RTX 3050",
        "NVIDIA GeForce RTX 3060",
        "NVIDIA GeForce RTX 3060 Ti",
        "NVIDIA GeForce RTX 3070",
        "NVIDIA GeForce RTX 3080",
        "NVIDIA GeForce RTX 3090",
        "NVIDIA GeForce RTX 4060",
        "NVIDIA GeForce RTX 4060 Ti",
        "NVIDIA GeForce RTX 4070",
        "NVIDIA GeForce RTX 4070 Super",
        "NVIDIA GeForce RTX 4070 Ti Super",
        "NVIDIA GeForce RTX 4080",
        "NVIDIA GeForce RTX 4080 Super",
        "NVIDIA GeForce RTX 4090",
        "NVIDIA GeForce RTX 5050",
        "NVIDIA GeForce RTX 5060",
        "NVIDIA GeForce RTX 5060 Ti",
        "NVIDIA GeForce RTX 5070",
        "NVIDIA GeForce RTX 5070 Ti",
        "NVIDIA GeForce RTX 5080",
        "NVIDIA GeForce RTX 5090"
    ].map(nombre => crearProducto(nombre, "NVIDIA", "Placas de video")),

    // NVIDIA PROFESIONAL
    ...[
        "NVIDIA Quadro P400",
        "NVIDIA Quadro P1000",
        "NVIDIA Quadro P2000",
        "NVIDIA Quadro P4000",
        "NVIDIA Quadro RTX 4000",
        "NVIDIA Quadro RTX 5000",
        "NVIDIA RTX A2000",
        "NVIDIA RTX A4000",
        "NVIDIA RTX A5000",
        "NVIDIA RTX A6000",
        "NVIDIA RTX 6000 Ada"
    ].map(nombre => crearProducto(nombre, "NVIDIA", "Placas de video")),

    // AMD RADEON
    ...[
        "AMD Radeon HD 5450",
        "AMD Radeon HD 7770",
        "AMD Radeon R7 250",
        "AMD Radeon R7 260X",
        "AMD Radeon R9 270X",
        "AMD Radeon R9 280X",
        "AMD Radeon R9 390",
        "AMD Radeon RX 460",
        "AMD Radeon RX 470",
        "AMD Radeon RX 480",
        "AMD Radeon RX 550",
        "AMD Radeon RX 560",
        "AMD Radeon RX 570",
        "AMD Radeon RX 580",
        "AMD Radeon RX 590",
        "AMD Radeon RX 5500 XT",
        "AMD Radeon RX 5600 XT",
        "AMD Radeon RX 5700 XT",
        "AMD Radeon RX 6400",
        "AMD Radeon RX 6500 XT",
        "AMD Radeon RX 6600",
        "AMD Radeon RX 6600 XT",
        "AMD Radeon RX 6650 XT",
        "AMD Radeon RX 6700 XT",
        "AMD Radeon RX 6750 XT",
        "AMD Radeon RX 6800",
        "AMD Radeon RX 6800 XT",
        "AMD Radeon RX 6900 XT",
        "AMD Radeon RX 7600",
        "AMD Radeon RX 7600 XT",
        "AMD Radeon RX 7700 XT",
        "AMD Radeon RX 7800 XT",
        "AMD Radeon RX 7900 GRE",
        "AMD Radeon RX 7900 XT",
        "AMD Radeon RX 7900 XTX",
        "AMD Radeon RX 9060 XT",
        "AMD Radeon RX 9070",
        "AMD Radeon RX 9070 XT"
    ].map(nombre => crearProducto(nombre, "AMD", "Placas de video")),

    // MOTHERBOARDS
    ...[
        "ASUS ROG Maximus Z790 Hero",
        "ASUS TUF Gaming B650-PLUS",
        "ASUS PRIME B550M-A",
        "MSI MAG B550 Tomahawk",
        "MSI PRO B650M-A WiFi",
        "MSI MAG Z790 Tomahawk",
        "Gigabyte B450M DS3H",
        "Gigabyte B550 AORUS Elite",
        "Gigabyte B650 AORUS Elite AX",
        "Gigabyte Z790 AORUS Elite",
        "ASRock B450M Pro4",
        "ASRock B550 Steel Legend",
        "ASRock X670E Steel Legend",
        "ASUS PRIME H610M-E",
        "MSI PRO H610M-G",
        "Gigabyte H510M H",
        "ASUS PRIME H510M-K",
        "ASUS PRIME H410M-E",
        "Gigabyte H310M H",
        "MSI B760 Gaming Plus WiFi"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Motherboards")),

    // MEMORIAS RAM
    ...[
        "Kingston Fury Beast DDR3 8GB",
        "Kingston Fury Beast DDR4 8GB",
        "Kingston Fury Beast DDR4 16GB",
        "Kingston Fury Beast DDR4 32GB",
        "Kingston Fury Beast DDR5 16GB",
        "Kingston Fury Beast DDR5 32GB",
        "Corsair Vengeance LPX DDR4 16GB",
        "Corsair Vengeance RGB DDR5 32GB",
        "Corsair Dominator Platinum DDR5 32GB",
        "Crucial DDR4 8GB",
        "Crucial DDR4 16GB",
        "Crucial DDR5 16GB",
        "G.Skill Trident Z RGB DDR4 16GB",
        "G.Skill Trident Z5 DDR5 32GB",
        "ADATA XPG Spectrix D50 DDR4 16GB",
        "TeamGroup T-Force Delta RGB DDR5 32GB"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Memorias RAM")),

    // ALMACENAMIENTO
    ...[
        "Kingston A400 240GB SSD",
        "Kingston NV2 500GB NVMe",
        "Kingston NV2 1TB NVMe",
        "Kingston KC3000 1TB NVMe",
        "Samsung 870 EVO 500GB SSD",
        "Samsung 980 1TB NVMe",
        "Samsung 990 PRO 2TB NVMe",
        "WD Blue SN580 1TB NVMe",
        "WD Black SN850X 2TB NVMe",
        "Crucial MX500 1TB SSD",
        "Crucial P3 Plus 1TB NVMe",
        "Seagate Barracuda 1TB HDD",
        "Seagate Barracuda 2TB HDD",
        "Western Digital Blue 1TB HDD",
        "Western Digital Purple 2TB HDD"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Almacenamiento")),

    // FUENTES
    ...[
        "Corsair CV550 550W",
        "Corsair CX650 650W",
        "Corsair RM750e 750W",
        "Corsair RM850x 850W",
        "EVGA 500 W1 500W",
        "EVGA 600 BR 600W",
        "Cooler Master MWE 550 Bronze",
        "Cooler Master MWE 650 Gold",
        "XPG Pylon 650W",
        "XPG Core Reactor 750W",
        "Seasonic Focus GX-750",
        "Thermaltake Smart 600W",
        "Gigabyte UD750GM 750W"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Fuentes")),

    // GABINETES
    ...[
        "Corsair 4000D Airflow",
        "Corsair 5000D Airflow",
        "NZXT H5 Flow",
        "NZXT H7 Flow",
        "Cooler Master MasterBox Q300L",
        "Cooler Master TD500 Mesh",
        "DeepCool CC560",
        "DeepCool CH560",
        "Lian Li Lancool 216",
        "Thermaltake Versa H18",
        "Thermaltake View 270",
        "Antec NX410",
        "XPG Valor Air"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Gabinetes")),

    // REFRIGERACIÓN
    ...[
        "Cooler Master Hyper 212",
        "DeepCool AK400",
        "DeepCool AK620",
        "Noctua NH-D15",
        "be quiet! Dark Rock Pro 5",
        "Thermalright Peerless Assassin 120",
        "Corsair iCUE H100i",
        "Corsair iCUE H150i",
        "NZXT Kraken 240",
        "NZXT Kraken 360",
        "Arctic Liquid Freezer III 360",
        "DeepCool LS720"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Refrigeración")),

    // MONITORES
    ...[
        "Samsung Odyssey G3 24 pulgadas",
        "Samsung Odyssey G5 27 pulgadas",
        "LG UltraGear 24GN600",
        "LG UltraGear 27GP850",
        "ASUS TUF Gaming VG249Q1A",
        "ASUS TUF Gaming VG27AQ",
        "AOC 24G2",
        "AOC C24G2",
        "Gigabyte G24F",
        "Gigabyte M27Q",
        "MSI G244F",
        "MSI MAG 274QRF"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Monitores")),

    // TECLADOS
    ...[
        "Logitech G213 Prodigy",
        "Logitech G413",
        "Logitech G512",
        "HyperX Alloy Origins",
        "HyperX Alloy Core RGB",
        "Redragon Kumara K552",
        "Redragon K617 Fizz",
        "Corsair K55 RGB",
        "Corsair K70 RGB"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Teclados")),

    // MOUSE
    ...[
        "Logitech G203 Lightsync",
        "Logitech G502 Hero",
        "Logitech G Pro X Superlight",
        "Razer DeathAdder Essential",
        "Razer Viper Mini",
        "Razer Basilisk V3",
        "HyperX Pulsefire Haste",
        "Redragon Cobra M711",
        "Corsair Harpoon RGB"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Mouse")),

    // AURICULARES
    ...[
        "HyperX Cloud II",
        "HyperX Cloud Alpha",
        "Logitech G432",
        "Logitech G733",
        "Razer BlackShark V2",
        "Razer Kraken X",
        "Corsair HS55",
        "Corsair HS80 RGB",
        "Redragon Zeus X",
        "SteelSeries Arctis Nova 7"
    ].map(nombre => crearProducto(nombre, marcaDe(nombre), "Auriculares"))
];

/* ================= GENERADORES ================= */

function crearProducto(nombre, marca, categoria) {
    return {
        id: normalizar(nombre).replace(/[^a-z0-9]+/g, "-"),
        nombre,
        marca,
        categoria
    };
}

function marcaDe(nombre) {
    const marcas = [
        "Kingston", "Corsair", "Samsung", "Western Digital",
        "WD", "Seagate", "Crucial", "G.Skill", "ADATA",
        "TeamGroup", "ASUS", "MSI", "Gigabyte", "ASRock",
        "EVGA", "Cooler Master", "XPG", "Seasonic",
        "Thermaltake", "NZXT", "DeepCool", "Lian Li",
        "Antec", "Noctua", "be quiet!", "Thermalright",
        "Arctic", "LG", "AOC", "Logitech", "HyperX",
        "Redragon", "Razer", "SteelSeries"
    ];

    return marcas.find(marca =>
        nombre.toLowerCase().startsWith(marca.toLowerCase())
    ) || "Hardware";
}

/* ================= UTILIDADES ================= */

function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caracter]);
}

function urlBusquedaImagen(producto) {
    return "https://www.google.com/search?tbm=isch&q=" +
        encodeURIComponent(producto.nombre);
}

function urlConsulta(producto) {
    const mensaje = `Hola, quisiera consultar por ${producto.nombre}.`;

    if (WHATSAPP_NUMBER) {
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
    }

    return `https://www.google.com/search?q=${encodeURIComponent(producto.nombre)}`;
}

/* ================= ELEMENTOS HTML ================= */

const elementos = {
    total: document.getElementById("total"),
    search: document.getElementById("search"),
    searchButton: document.getElementById("searchButton"),
    categories: document.getElementById("categories"),
    products: document.getElementById("products"),
    brandFilter: document.getElementById("brandFilter"),
    sortFilter: document.getElementById("sortFilter"),
    clearFilters: document.getElementById("clearFilters"),
    noResults: document.getElementById("noResults"),
    catalogTitle: document.getElementById("catalogTitle"),
    catalogDescription: document.getElementById("catalogDescription")
};

let categoriaActual = "Todas";
let busquedaActual = "";
let marcaActual = "Todas";
let ordenActual = "nombre";

/* ================= BÚSQUEDA DE IMÁGENES ================= */

const cacheImagenes = new Map();

async function buscarImagenProducto(producto) {
    if (cacheImagenes.has(producto.id)) {
        return cacheImagenes.get(producto.id);
    }

    const consulta = encodeURIComponent(producto.nombre);

    const url =
        "https://commons.wikimedia.org/w/api.php" +
        "?action=query&generator=search" +
        "&gsrsearch=" + consulta +
        "&gsrnamespace=6&gsrlimit=10" +
        "&prop=imageinfo&iiprop=url" +
        "&iiurlwidth=600&format=json&origin=*";

    try {
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al consultar imágenes");
        }

        const datos = await respuesta.json();
        const paginas = Object.values(datos.query?.pages || {});

        const palabras = normalizar(producto.nombre)
            .split(/[\s-]+/)
            .filter(palabra => palabra.length >= 3);

        const candidatos = paginas.map(pagina => {
            const titulo = normalizar(pagina.title);

            const coincidencias = palabras.filter(palabra =>
                titulo.includes(palabra)
            ).length;

            return {
                imagen: pagina.imageinfo?.[0]?.thumburl,
                fuente: pagina.imageinfo?.[0]?.descriptionurl,
                coincidencias
            };
        }).filter(item =>
            item.imagen &&
            item.coincidencias >= Math.min(2, palabras.length)
        );

        candidatos.sort((a, b) =>
            b.coincidencias - a.coincidencias
        );

        const resultado = candidatos[0] || null;
        cacheImagenes.set(producto.id, resultado);

        return resultado;

    } catch (error) {
        console.warn("No se pudo buscar la imagen:", producto.nombre);
        return null;
    }
}

/* ================= TARJETAS ================= */

function crearTarjeta(producto) {
    const detalles = [
        producto.familia,
        producto.socket,
        producto.capacidad,
        producto.tipo,
        producto.potencia
    ].filter(Boolean);

    return `
        <article class="product" data-product-id="${escaparHTML(producto.id)}">

            <div class="product-image">
                <img
                    class="product-photo"
                    alt="${escaparHTML(producto.nombre)}"
                    loading="lazy"
                    hidden
                >

                <div class="image-missing">
                    <span>Buscando fotografía...</span>
                </div>
            </div>

            <div class="product-info">
                <span class="product-brand">
                    ${escaparHTML(producto.marca)}
                </span>

                <h3>${escaparHTML(producto.nombre)}</h3>

                <p class="product-description">
                    ${escaparHTML(producto.categoria)}
                    ${detalles.length ? " · " + detalles.map(escaparHTML).join(" · ") : ""}
                </p>

                <div class="product-bottom">
                    <span class="price">Consultar precio</span>

                    <a
                        class="consult"
                        href="${urlConsulta(producto)}"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Consultar
                    </a>
                </div>
            </div>
        </article>
    `;
}

/* ================= CARGA AUTOMÁTICA DE FOTOS ================= */

function cargarImagenesVisibles() {
    const tarjetas = document.querySelectorAll(
        ".product[data-product-id]"
    );

    if (!("IntersectionObserver" in window)) {
        tarjetas.forEach(cargarImagenDeTarjeta);
        return;
    }

    const observador = new IntersectionObserver((entradas, observer) => {
        entradas.forEach(entrada => {
            if (!entrada.isIntersecting) return;

            observer.unobserve(entrada.target);
            cargarImagenDeTarjeta(entrada.target);
        });
    }, {
        rootMargin: "300px"
    });

    tarjetas.forEach(tarjeta => observador.observe(tarjeta));
}

async function cargarImagenDeTarjeta(tarjeta) {
    const producto = PRODUCTOS.find(p =>
        p.id === tarjeta.dataset.productId
    );

    if (!producto) return;

    const imagen = tarjeta.querySelector(".product-photo");
    const aviso = tarjeta.querySelector(".image-missing");

    const resultado = await buscarImagenProducto(producto);

    if (!tarjeta.isConnected) return;

    if (!resultado?.imagen) {
        aviso.innerHTML = `
            <a href="${urlBusquedaImagen(producto)}"
               target="_blank"
               rel="noopener noreferrer">
                Buscar fotografía
            </a>
        `;
        return;
    }

    imagen.onload = () => {
        imagen.hidden = false;

        aviso.innerHTML = `
            <a href="${escaparHTML(resultado.fuente || urlBusquedaImagen(producto))}"
               target="_blank"
               rel="noopener noreferrer">
                Ver fuente
            </a>
        `;
    };

    imagen.onerror = () => {
        imagen.hidden = true;

        aviso.innerHTML = `
            <a href="${urlBusquedaImagen(producto)}"
               target="_blank"
               rel="noopener noreferrer">
                Buscar fotografía
            </a>
        `;
    };

    imagen.src = resultado.imagen;
}

/* ================= CATEGORÍAS ================= */

function crearCategorias() {
    if (!elementos.categories) return;

    elementos.categories.innerHTML = CATEGORIAS.map(categoria => {
        const cantidad = categoria === "Todas"
            ? PRODUCTOS.length
            : PRODUCTOS.filter(p => p.categoria === categoria).length;

        return `
            <button
                class="category ${categoriaActual === categoria ? "active" : ""}"
                data-category="${escaparHTML(categoria)}"
                type="button"
            >
                <span>${escaparHTML(categoria)}</span>
                <span>${cantidad}</span>
            </button>
        `;
    }).join("");

    elementos.categories.querySelectorAll("[data-category]")
        .forEach(boton => {
            boton.addEventListener("click", () => {
                categoriaActual = boton.dataset.category;
                crearCategorias();
                renderizarProductos();
            });
        });
}

/* ================= FILTROS ================= */

function obtenerProductosFiltrados() {
    let resultado = [...PRODUCTOS];

    if (categoriaActual !== "Todas") {
        resultado = resultado.filter(producto =>
            producto.categoria === categoriaActual
        );
    }

    if (marcaActual !== "Todas") {
        resultado = resultado.filter(producto =>
            producto.marca === marcaActual
        );
    }

    if (busquedaActual) {
        resultado = resultado.filter(producto => {
            const contenido = normalizar([
                producto.nombre,
                producto.marca,
                producto.categoria
            ].join(" "));

            return contenido.includes(busquedaActual);
        });
    }

    if (ordenActual === "nombre") {
        resultado.sort((a, b) =>
            a.nombre.localeCompare(b.nombre, "es")
        );
    }

    if (ordenActual === "marca") {
        resultado.sort((a, b) =>
            a.marca.localeCompare(b.marca, "es")
        );
    }

    return resultado;
}

/* ================= RENDERIZADO ================= */

function renderizarProductos() {
    if (!elementos.products) return;

    const productos = obtenerProductosFiltrados();

    elementos.products.innerHTML = productos.length
        ? productos.map(crearTarjeta).join("")
        : "";

    if (elementos.total) {
        elementos.total.textContent =
            `${productos.length} productos`;
    }

    if (elementos.noResults) {
        elementos.noResults.hidden = productos.length !== 0;
    }

    if (elementos.catalogTitle) {
        elementos.catalogTitle.textContent =
            categoriaActual === "Todas"
                ? "Catálogo de productos"
                : categoriaActual;
    }

    if (elementos.catalogDescription) {
        elementos.catalogDescription.textContent =
            `Explorá ${productos.length} productos disponibles en el catálogo.`;
    }

    cargarImagenesVisibles();
}

/* ================= FILTRO DE MARCAS ================= */

function prepararFiltroMarcas() {
    if (!elementos.brandFilter) return;

    const marcas = [...new Set(PRODUCTOS.map(p => p.marca))]
        .sort((a, b) => a.localeCompare(b, "es"));

    elementos.brandFilter.innerHTML = `
        <option value="Todas">Todas las marcas</option>
        ${marcas.map(marca => `
            <option value="${escaparHTML(marca)}">
                ${escaparHTML(marca)}
            </option>
        `).join("")}
    `;

    elementos.brandFilter.addEventListener("change", () => {
        marcaActual = elementos.brandFilter.value;
        renderizarProductos();
    });
}

/* ================= EVENTOS ================= */

function prepararEventos() {
    if (elementos.search) {
        elementos.search.addEventListener("input", () => {
            busquedaActual = normalizar(elementos.search.value);
            renderizarProductos();
        });
    }

    if (elementos.searchButton) {
        elementos.searchButton.addEventListener("click", () => {
            busquedaActual = normalizar(elementos.search?.value || "");
            renderizarProductos();
        });
    }

    if (elementos.sortFilter) {
        elementos.sortFilter.addEventListener("change", () => {
            ordenActual = elementos.sortFilter.value;
            renderizarProductos();
        });
    }

    if (elementos.clearFilters) {
        elementos.clearFilters.addEventListener("click", () => {
            categoriaActual = "Todas";
            marcaActual = "Todas";
            busquedaActual = "";
            ordenActual = "nombre";

            if (elementos.search) elementos.search.value = "";
            if (elementos.brandFilter) elementos.brandFilter.value = "Todas";
            if (elementos.sortFilter) elementos.sortFilter.value = "nombre";

            crearCategorias();
            renderizarProductos();
        });
    }
}

/* ================= INICIO ================= */

function iniciarCatalogo() {
    crearCategorias();
    prepararFiltroMarcas();
    prepararEventos();
    renderizarProductos();

    console.info(
        `Nextcomputación: ${PRODUCTOS.length} productos cargados.`
    );
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarCatalogo);
} else {
    iniciarCatalogo();
}
