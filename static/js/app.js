
"use strict";

/* =========================================================
   NEXTCOMPUTACIÓN — CATÁLOGO
   Archivo: static/js/app.js
   ========================================================= */

const WHATSAPP_NUMBER = ""; // Ejemplo: 549XXXXXXXXXX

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

const PRODUCTOS = [];

function agregarProductos(marca, categoria, modelos, extra = {}) {
  modelos.forEach((modelo, index) => {
    PRODUCTOS.push({
      id: `${marca}-${categoria}-${index}-${modelo}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-"),
      nombre: modelo,
      marca,
      categoria,
      descripcion: extra.descripcion || `${categoria} ${marca}`,
      ...extra
    });
  });
}

/* =========================
   PROCESADORES INTEL
   ========================= */

agregarProductos("Intel", "Procesadores", [
  "Core i3-2100", "Core i3-2120", "Core i3-3220", "Core i3-3240",
  "Core i3-4130", "Core i3-4160", "Core i3-6100", "Core i3-7100",
  "Core i3-8100", "Core i3-9100F", "Core i3-10100F", "Core i3-10105",
  "Core i3-12100F", "Core i3-13100F", "Core i3-14100F",

  "Core i5-2400", "Core i5-2500", "Core i5-3470", "Core i5-3570",
  "Core i5-4460", "Core i5-4590", "Core i5-6400", "Core i5-6500",
  "Core i5-7400", "Core i5-7500", "Core i5-8400", "Core i5-9400F",
  "Core i5-10400F", "Core i5-10600K", "Core i5-11400F",
  "Core i5-11600K", "Core i5-12400F", "Core i5-12600K",
  "Core i5-13400F", "Core i5-13600K", "Core i5-14400F",
  "Core i5-14600K",

  "Core i7-2600", "Core i7-3770", "Core i7-4770", "Core i7-4790",
  "Core i7-6700", "Core i7-7700", "Core i7-8700", "Core i7-9700K",
  "Core i7-10700K", "Core i7-11700K", "Core i7-12700K",
  "Core i7-13700K", "Core i7-14700K",

  "Core i9-9900K", "Core i9-10900K", "Core i9-11900K",
  "Core i9-12900K", "Core i9-13900K", "Core i9-14900K",

  "Core Ultra 5 125H", "Core Ultra 5 225",
  "Core Ultra 7 155H", "Core Ultra 7 265K",
  "Core Ultra 9 185H", "Core Ultra 9 285K"
]);

/* =========================
   INTEL XEON
   ========================= */

agregarProductos("Intel", "Procesadores", [
  "Xeon E3-1220", "Xeon E3-1230", "Xeon E3-1240",
  "Xeon E3-1270", "Xeon E3-1230 v2", "Xeon E3-1240 v2",
  "Xeon E3-1270 v2", "Xeon E3-1230 v3", "Xeon E3-1240 v3",
  "Xeon E3-1270 v3", "Xeon E3-1230 v5", "Xeon E3-1240 v5",
  "Xeon E3-1270 v5",

  "Xeon E5-1620", "Xeon E5-1650", "Xeon E5-1660",
  "Xeon E5-2620", "Xeon E5-2630", "Xeon E5-2640",
  "Xeon E5-2650", "Xeon E5-2660", "Xeon E5-2670",
  "Xeon E5-2680", "Xeon E5-2690",
  "Xeon E5-2620 v2", "Xeon E5-2630 v2", "Xeon E5-2640 v2",
  "Xeon E5-2670 v2", "Xeon E5-2680 v2", "Xeon E5-2690 v2",
  "Xeon E5-2620 v3", "Xeon E5-2630 v3", "Xeon E5-2640 v3",
  "Xeon E5-2670 v3", "Xeon E5-2680 v3", "Xeon E5-2690 v3",
  "Xeon E5-2620 v4", "Xeon E5-2630 v4", "Xeon E5-2640 v4",
  "Xeon E5-2670 v4", "Xeon E5-2680 v4", "Xeon E5-2690 v4",

  "Xeon Gold 5118", "Xeon Gold 5120", "Xeon Gold 6130",
  "Xeon Gold 6148", "Xeon Gold 6248", "Xeon Gold 6338",
  "Xeon Gold 6430", "Xeon Platinum 8176",
  "Xeon Platinum 8280", "Xeon Platinum 8380",
  "Xeon Silver 4210", "Xeon Silver 4314",
  "Xeon Bronze 3204"
]);

/* =========================
   PROCESADORES AMD
   ========================= */

agregarProductos("AMD", "Procesadores", [
  "Athlon 3000G", "Athlon 200GE", "Athlon 220GE", "Athlon 240GE",
  "FX-4100", "FX-4300", "FX-6300", "FX-8320", "FX-8350", "FX-9590",

  "Ryzen 3 1200", "Ryzen 3 2200G", "Ryzen 3 3100",
  "Ryzen 3 3200G", "Ryzen 3 4100", "Ryzen 3 4300G",
  "Ryzen 3 5300G", "Ryzen 3 8300G",

  "Ryzen 5 1400", "Ryzen 5 1600", "Ryzen 5 2600",
  "Ryzen 5 3400G", "Ryzen 5 3600", "Ryzen 5 4500",
  "Ryzen 5 4600G", "Ryzen 5 5500", "Ryzen 5 5600",
  "Ryzen 5 5600G", "Ryzen 5 5600X", "Ryzen 5 7500F",
  "Ryzen 5 7600", "Ryzen 5 7600X", "Ryzen 5 8400F",
  "Ryzen 5 8500G", "Ryzen 5 8600G", "Ryzen 5 9600X",

  "Ryzen 7 1700", "Ryzen 7 2700X", "Ryzen 7 3700X",
  "Ryzen 7 3800X", "Ryzen 7 5700X", "Ryzen 7 5700G",
  "Ryzen 7 5800X", "Ryzen 7 5800X3D", "Ryzen 7 7700",
  "Ryzen 7 7700X", "Ryzen 7 7800X3D", "Ryzen 7 8700G",
  "Ryzen 7 9700X", "Ryzen 7 9800X3D",

  "Ryzen 9 3900X", "Ryzen 9 3950X", "Ryzen 9 5900X",
  "Ryzen 9 5950X", "Ryzen 9 7900", "Ryzen 9 7900X",
  "Ryzen 9 7950X", "Ryzen 9 7950X3D",
  "Ryzen 9 9900X", "Ryzen 9 9950X",

  "Ryzen Threadripper 1900X", "Ryzen Threadripper 1920X",
  "Ryzen Threadripper 1950X", "Threadripper 2920X",
  "Threadripper 2950X", "Threadripper 2970WX",
  "Threadripper 2990WX", "Threadripper 3960X",
  "Threadripper 3970X", "Threadripper 3990X",
  "Threadripper 7960X", "Threadripper 7970X",
  "Threadripper 7980X",

  "EPYC 7252", "EPYC 7302", "EPYC 7402", "EPYC 7452",
  "EPYC 7502", "EPYC 7742", "EPYC 7763",
  "EPYC 7313", "EPYC 7443", "EPYC 7543",
  "EPYC 9554", "EPYC 9654", "EPYC 9754"
]);

/* =========================
   PLACAS DE VIDEO NVIDIA
   ========================= */

agregarProductos("NVIDIA", "Placas de video", [
  "GeForce GTX 750 Ti", "GeForce GTX 950", "GeForce GTX 960",
  "GeForce GTX 970", "GeForce GTX 980", "GeForce GTX 1050",
  "GeForce GTX 1050 Ti", "GeForce GTX 1060 3GB",
  "GeForce GTX 1060 6GB", "GeForce GTX 1070",
  "GeForce GTX 1070 Ti", "GeForce GTX 1080",
  "GeForce GTX 1080 Ti", "GeForce GTX 1650",
  "GeForce GTX 1650 Super", "GeForce GTX 1660",
  "GeForce GTX 1660 Super", "GeForce GTX 1660 Ti",

  "GeForce RTX 2060", "GeForce RTX 2060 Super",
  "GeForce RTX 2070", "GeForce RTX 2070 Super",
  "GeForce RTX 2080", "GeForce RTX 2080 Super",
  "GeForce RTX 2080 Ti", "GeForce RTX 3050",
  "GeForce RTX 3060", "GeForce RTX 3060 Ti",
  "GeForce RTX 3070", "GeForce RTX 3070 Ti",
  "GeForce RTX 3080", "GeForce RTX 3080 Ti",
  "GeForce RTX 3090", "GeForce RTX 3090 Ti",
  "GeForce RTX 4060", "GeForce RTX 4060 Ti",
  "GeForce RTX 4070", "GeForce RTX 4070 Super",
  "GeForce RTX 4070 Ti", "GeForce RTX 4070 Ti Super",
  "GeForce RTX 4080", "GeForce RTX 4080 Super",
  "GeForce RTX 4090",
  "GeForce RTX 5060", "GeForce RTX 5060 Ti",
  "GeForce RTX 5070", "GeForce RTX 5070 Ti",
  "GeForce RTX 5080", "GeForce RTX 5090",

  "NVIDIA Quadro P400", "NVIDIA Quadro P620",
  "NVIDIA Quadro P1000", "NVIDIA Quadro P2000",
  "NVIDIA Quadro P4000", "NVIDIA Quadro P5000",
  "NVIDIA RTX A2000", "NVIDIA RTX A4000",
  "NVIDIA RTX A5000", "NVIDIA RTX A6000"
]);

/* =========================
   PLACAS DE VIDEO AMD
   ========================= */

agregarProductos("AMD", "Placas de video", [
  "Radeon HD 5450", "Radeon HD 6450", "Radeon HD 6670",
  "Radeon HD 7750", "Radeon HD 7770", "Radeon HD 7850",
  "Radeon HD 7870", "Radeon HD 7950", "Radeon HD 7970",

  "Radeon R7 240", "Radeon R7 250", "Radeon R7 260X",
  "Radeon R9 270X", "Radeon R9 280X", "Radeon R9 290",
  "Radeon R9 390", "Radeon R9  Fury X",

  "Radeon RX 460", "Radeon RX 470", "Radeon RX 480",
  "Radeon RX 550", "Radeon RX 560", "Radeon RX 570",
  "Radeon RX 580", "Radeon RX 590",
  "Radeon RX 5500 XT", "Radeon RX 5600 XT",
  "Radeon RX 5700", "Radeon RX 5700 XT",
  "Radeon RX 6400", "Radeon RX 6500 XT",
  "Radeon RX 6600", "Radeon RX 6600 XT",
  "Radeon RX 6650 XT", "Radeon RX 6700 XT",
  "Radeon RX 6750 XT", "Radeon RX 6800",
  "Radeon RX 6800 XT", "Radeon RX 6900 XT",
  "Radeon RX 7600", "Radeon RX 7600 XT",
  "Radeon RX 7700 XT", "Radeon RX 7800 XT",
  "Radeon RX 7900 GRE", "Radeon RX 7900 XT",
  "Radeon RX 7900 XTX",
  "Radeon RX 9070", "Radeon RX 9070 XT",

  "Radeon Pro W6600", "Radeon Pro W6800",
  "Radeon Pro W7500", "Radeon Pro W7800",
  "Radeon Pro W7900"
]);

/* =========================
   MOTHERBOARDS
   ========================= */

agregarProductos("ASUS", "Motherboards", [
  "PRIME A520M-K", "PRIME B450M-A II", "PRIME B550M-A",
  "TUF GAMING B550-PLUS", "ROG STRIX B550-F GAMING",
  "PRIME A620M-K", "TUF GAMING B650-PLUS",
  "ROG STRIX B650E-F GAMING",
  "PRIME B760M-A", "TUF GAMING B760-PLUS",
  "ROG STRIX Z790-E GAMING", "PRIME Z890-P"
]);

agregarProductos("MSI", "Motherboards", [
  "A520M-A PRO", "B450M PRO-VDH MAX", "B550M PRO-VDH",
  "MAG B550 TOMAHAWK", "PRO A620M-E",
  "PRO B650M-A WIFI", "MAG B650 TOMAHAWK",
  "PRO B760M-A WIFI", "MAG Z790 TOMAHAWK",
  "PRO Z890-P WIFI"
]);

agregarProductos("Gigabyte", "Motherboards", [
  "A520M K V2", "B450M DS3H", "B550M DS3H",
  "B550 AORUS ELITE", "A620M S2H",
  "B650M DS3H", "B650 AORUS ELITE AX",
  "B760M DS3H", "Z790 AORUS ELITE",
  "X870 AORUS ELITE WIFI7"
]);

agregarProductos("ASRock", "Motherboards", [
  "A520M-HDV", "B450M-HDV R4.0", "B550M-HDV",
  "B550 Steel Legend", "A620M-HDV/M.2",
  "B650M-HDV/M.2", "B650E Steel Legend",
  "B760M-HDV/M.2", "Z790 Steel Legend"
]);

/* =========================
   MEMORIAS RAM
   ========================= */

agregarProductos("Kingston", "Memorias RAM", [
  "ValueRAM DDR3 4GB", "ValueRAM DDR3 8GB",
  "FURY Beast DDR4 8GB", "FURY Beast DDR4 16GB",
  "FURY Beast DDR4 32GB", "FURY Beast DDR5 8GB",
  "FURY Beast DDR5 16GB", "FURY Beast DDR5 32GB",
  "FURY Renegade DDR5 32GB"
]);

agregarProductos("Corsair", "Memorias RAM", [
  "Vengeance LPX DDR4 8GB", "Vengeance LPX DDR4 16GB",
  "Vengeance LPX DDR4 32GB", "Vengeance RGB Pro DDR4 16GB",
  "Vengeance RGB DDR5 16GB", "Vengeance DDR5 32GB",
  "Dominator Platinum RGB DDR5 32GB"
]);

agregarProductos("G.Skill", "Memorias RAM", [
  "Ripjaws V DDR4 8GB", "Ripjaws V DDR4 16GB",
  "Trident Z RGB DDR4 16GB", "Trident Z5 DDR5 32GB",
  "Flare X5 DDR5 32GB"
]);

/* =========================
   ALMACENAMIENTO
   ========================= */

agregarProductos("Kingston", "Almacenamiento", [
  "A400 120GB SSD", "A400 240GB SSD", "A400 480GB SSD",
  "NV2 500GB NVMe", "NV2 1TB NVMe",
  "KC3000 1TB NVMe", "KC3000 2TB NVMe"
]);

agregarProductos("Samsung", "Almacenamiento", [
  "870 EVO 500GB SSD", "870 EVO 1TB SSD",
  "980 500GB NVMe", "980 1TB NVMe",
  "990 PRO 1TB NVMe", "990 PRO 2TB NVMe"
]);

agregarProductos("Western Digital", "Almacenamiento", [
  "WD Blue 1TB HDD", "WD Blue 2TB HDD",
  "WD Blue SN570 500GB NVMe", "WD Blue SN580 1TB NVMe",
  "WD Black SN770 1TB NVMe", "WD Black SN850X 2TB NVMe"
]);

agregarProductos("Seagate", "Almacenamiento", [
  "Barracuda 1TB HDD", "Barracuda 2TB HDD",
  "IronWolf 4TB HDD", "FireCuda 530 1TB NVMe"
]);

/* =========================
   FUENTES
   ========================= */

agregarProductos("Corsair", "Fuentes", [
  "CV450", "CV550", "CX550", "CX650",
  "RM650e", "RM750e", "RM850e",
  "RM1000x", "RM1200x"
]);

agregarProductos("EVGA", "Fuentes", [
  "500 W1", "600 W1", "600 BR", "650 BQ",
  "650 GQ", "750 GQ", "750 GT", "850 GQ"
]);

agregarProductos("Seasonic", "Fuentes", [
  "S12III 550W", "S12III 650W",
  "FOCUS GX-650", "FOCUS GX-750",
  "FOCUS GX-850", "PRIME TX-1000"
]);

agregarProductos("Cooler Master", "Fuentes", [
  "MWE 550 Bronze", "MWE 650 Bronze",
  "MWE 750 Gold", "V850 Gold"
]);

/* =========================
   GABINETES
   ========================= */

agregarProductos("Corsair", "Gabinetes", [
  "4000D Airflow", "5000D Airflow", "3000D Airflow",
  "iCUE 4000X RGB", "7000D Airflow"
]);

agregarProductos("Cooler Master", "Gabinetes", [
  "MasterBox Q300L", "MasterBox MB311L",
  "MasterBox TD500 Mesh", "MasterBox 520 Mesh",
  "HAF 500"
]);

agregarProductos("NZXT", "Gabinetes", [
  "H5 Flow", "H6 Flow", "H7 Flow", "H9 Flow"
]);

agregarProductos("Thermaltake", "Gabinetes", [
  "S100", "S200 TG", "V250 TG", "View 270",
  "Core P3"
]);

/* =========================
   REFRIGERACIÓN
   ========================= */

agregarProductos("Cooler Master", "Refrigeración", [
  "Hyper 212", "Hyper 212 Halo", "Hyper 212 Black Edition",
  "MasterLiquid ML240L", "MasterLiquid ML360L"
]);

agregarProductos("DeepCool", "Refrigeración", [
  "AG400", "AK400", "AK500", "AK620",
  "LE520", "LS720"
]);

agregarProductos("Noctua", "Refrigeración", [
  "NH-U9S", "NH-U12S", "NH-D15", "NH-L9a"
]);

agregarProductos("Corsair", "Refrigeración", [
  "iCUE H100i", "iCUE H115i", "iCUE H150i",
  "iCUE H170i"
]);

/* =========================
   MONITORES
   ========================= */

agregarProductos("Samsung", "Monitores", [
  "Essential Monitor 24 pulgadas", "Odyssey G3",
  "Odyssey G5", "Odyssey G7", "Odyssey OLED G8"
]);

agregarProductos("LG", "Monitores", [
  "LG 22MP410", "LG 24MP400", "LG 24GN600",
  "LG 27GN800", "LG UltraGear 27GP850",
  "LG UltraGear OLED 27GR95QE"
]);

agregarProductos("ASUS", "Monitores", [
  "TUF Gaming VG249Q1A", "TUF Gaming VG27AQ",
  "ROG Swift PG279QM", "ROG Swift OLED PG27AQDM"
]);

/* =========================
   PERIFÉRICOS
   ========================= */

agregarProductos("Logitech", "Teclados", [
  "K120", "K380", "G213 Prodigy", "G413",
  "G512", "G Pro X"
]);

agregarProductos("Redragon", "Teclados", [
  "K552 Kumara", "K530 Draconic", "K617 Fizz",
  "K630 Dragonborn", "Kumara Pro"
]);

agregarProductos("Logitech", "Mouse", [
  "G203 Lightsync", "G305 Lightspeed",
  "G502 Hero", "G502 X", "G Pro X Superlight 2"
]);

agregarProductos("Razer", "Mouse", [
  "DeathAdder Essential", "DeathAdder V3",
  "Basilisk V3", "Viper Mini", "Viper V3 Pro"
]);

agregarProductos("HyperX", "Auriculares", [
  "Cloud Stinger 2", "Cloud II", "Cloud III",
  "Cloud Alpha", "Cloud Alpha Wireless"
]);

agregarProductos("Logitech", "Auriculares", [
  "G335", "G435 Lightspeed", "G432",
  "G Pro X", "G733 Lightspeed"
]);

agregarProductos("Redragon", "Auriculares", [
  "H120", "H260", "H510 Zeus", "Hylas H260"
]);

/* =========================
   UTILIDADES
   ========================= */

const $ = (selector) => document.querySelector(selector);

const estado = {
  categoria: "Todas",
  marca: "Todas",
  busqueda: "",
  orden: "nombre"
};

const cacheImagenes = new Map();

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, (caracter) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caracter]);
}

function urlBusquedaImagen(producto) {
  const consulta = encodeURIComponent(
    `${producto.marca} ${producto.nombre} ${producto.categoria}`
  );
  return `https://www.google.com/search?tbm=isch&q=${consulta}`;
}

function urlConsulta(producto) {
  const mensaje = encodeURIComponent(
    `Hola, quisiera consultar por ${producto.marca} ${producto.nombre}.`
  );

  if (WHATSAPP_NUMBER.trim()) {
    return `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${mensaje}`;
  }

  return `https://www.google.com/search?q=${encodeURIComponent(
    producto.marca + " " + producto.nombre + " precio"
  )}`;
}

function obtenerProductosFiltrados() {
  let lista = PRODUCTOS.filter((producto) => {
    const coincideCategoria =
      estado.categoria === "Todas" ||
      producto.categoria === estado.categoria;

    const coincideMarca =
      estado.marca === "Todas" ||
      producto.marca === estado.marca;

    const texto = normalizar(
      `${producto.nombre} ${producto.marca} ${producto.categoria}`
    );

    const coincideBusqueda =
      !estado.busqueda || texto.includes(normalizar(estado.busqueda));

    return coincideCategoria && coincideMarca && coincideBusqueda;
  });

  if (estado.orden === "nombre") {
    lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  } else if (estado.orden === "marca") {
    lista.sort((a, b) => a.marca.localeCompare(b.marca, "es"));
  } else if (estado.orden === "categoria") {
    lista.sort((a, b) => a.categoria.localeCompare(b.categoria, "es"));
  }

  return lista;
}

/* =========================
   CATEGORÍAS
   ========================= */

function renderizarCategorias() {
  const contenedor = $("#categories");
  if (!contenedor) return;

  contenedor.innerHTML = CATEGORIAS.map((categoria) => {
    const cantidad = categoria === "Todas"
      ? PRODUCTOS.length
      : PRODUCTOS.filter(p => p.categoria === categoria).length;

    return `
      <button
        class="category-button ${estado.categoria === categoria ? "active" : ""}"
        data-category="${escaparHTML(categoria)}"
        type="button">
        <span>${escaparHTML(categoria)}</span>
        <span class="category-count">${cantidad}</span>
      </button>
    `;
  }).join("");

  contenedor.querySelectorAll("[data-category]").forEach((boton) => {
    boton.addEventListener("click", () => {
      estado.categoria = boton.dataset.category;
      renderizarCategorias();
      renderizarProductos();
    });
  });
}

/* =========================
   FILTRO DE MARCAS
   ========================= */

function renderizarMarcas() {
  const selector = $("#brandFilter");
  if (!selector) return;

  const marcas = [...new Set(PRODUCTOS.map(p => p.marca))]
    .sort((a, b) => a.localeCompare(b, "es"));

  selector.innerHTML = `
    <option value="Todas">Todas las marcas</option>
    ${marcas.map(marca =>
      `<option value="${escaparHTML(marca)}">${escaparHTML(marca)}</option>`
    ).join("")}
  `;

  selector.value = estado.marca;
}

/* =========================
   IMÁGENES
   ========================= */

async function buscarImagenProducto(producto) {
  if (cacheImagenes.has(producto.id)) {
    return cacheImagenes.get(producto.id);
  }

  const consulta = `${producto.marca} ${producto.nombre}`;
  const parametros = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `filetype:bitmap ${consulta}`,
    gsrnamespace: "6",
    gsrlimit: "8",
    prop: "imageinfo",
    iiprop: "url",
    iiurlwidth: "500",
    format: "json",
    origin: "*"
  });

  try {
    const respuesta = await fetch(
      `https://commons.wikimedia.org/w/api.php?${parametros}`
    );

    if (!respuesta.ok) throw new Error("No se pudo consultar Wikimedia");

    const datos = await respuesta.json();
    const paginas = Object.values(datos.query?.pages || {});

    const imagen = paginas.find(pagina =>
      pagina.imageinfo?.[0]?.thumburl &&
      /\.(jpg|jpeg|png|webp)/i.test(pagina.imageinfo[0].thumburl)
    );

    const url = imagen?.imageinfo?.[0]?.thumburl || null;
    cacheImagenes.set(producto.id, url);
    return url;
  } catch (error) {
    cacheImagenes.set(producto.id, null);
    return null;
  }
}

function activarImagenes() {
  const imagenes = document.querySelectorAll("[data-product-image]");

  if (!("IntersectionObserver" in window)) {
    imagenes.forEach(cargarImagen);
    return;
  }

  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        cargarImagen(entrada.target);
        observer.unobserve(entrada.target);
      }
    });
  }, { rootMargin: "250px" });

  imagenes.forEach(imagen => observador.observe(imagen));
}

async function cargarImagen(elemento) {
  const indice = Number(elemento.dataset.productImage);
  const producto = PRODUCTOS[indice];

  if (!producto) return;

  const url = await buscarImagenProducto(producto);

  if (url) {
    elemento.innerHTML = `
      <img
        src="${escaparHTML(url)}"
        alt="${escaparHTML(producto.marca + " " + producto.nombre)}"
        loading="lazy"
        onerror="this.parentElement.classList.add('image-missing');this.remove();"
      >
    `;
    elemento.classList.remove("image-missing");
  } else {
    elemento.classList.add("image-missing");
    elemento.innerHTML = `
      <div class="image-placeholder">
        <span class="placeholder-brand">${escaparHTML(producto.marca)}</span>
        <span class="placeholder-name">${escaparHTML(producto.nombre)}</span>
        <a href="${urlBusquedaImagen(producto)}" target="_blank" rel="noopener">
          Buscar fotografías
        </a>
      </div>
    `;
  }
}

/* =========================
   TARJETAS
   ========================= */

function crearTarjeta(producto, indice) {
  return `
    <article class="product">
      <a
        class="product-image"
        href="${urlBusquedaImagen(producto)}"
        target="_blank"
        rel="noopener"
        aria-label="Buscar imágenes de ${escaparHTML(producto.nombre)}">
        <div class="product-photo" data-product-image="${indice}">
          <div class="image-loading">
            <span class="loading-dot"></span>
            <span>Buscando imagen...</span>
          </div>
        </div>
      </a>

      <div class="product-info">
        <span class="product-brand">${escaparHTML(producto.marca)}</span>
        <h3>${escaparHTML(producto.nombre)}</h3>
        <p class="product-description">
          ${escaparHTML(producto.descripcion)}
        </p>

        <div class="product-bottom">
          <span class="product-category">
            ${escaparHTML(producto.categoria)}
          </span>
          <a
            class="consult"
            href="${urlConsulta(producto)}"
            target="_blank"
            rel="noopener">
            Consultar
          </a>
        </div>
      </div>
    </article>
  `;
}

/* =========================
   RENDERIZADO DEL CATÁLOGO
   ========================= */

function renderizarProductos() {
  const contenedor = $("#products");
  if (!contenedor) return;

  const lista = obtenerProductosFiltrados();
  const contador = $("#total");
  const sinResultados = $("#noResults");

  if (contador) contador.textContent = lista.length;

  if (!lista.length) {
    contenedor.innerHTML = "";
    if (sinResultados) sinResultados.hidden = false;
    return;
  }

  if (sinResultados) sinResultados.hidden = true;

  contenedor.innerHTML = lista.map(producto => {
    const indice = PRODUCTOS.indexOf(producto);
    return crearTarjeta(producto, indice);
  }).join("");

  activarImagenes();

  const titulo = $("#catalogTitle");
  const descripcion = $("#catalogDescription");

  if (titulo) {
    titulo.textContent = estado.categoria === "Todas"
      ? "Nuestro catálogo"
      : estado.categoria;
  }

  if (descripcion) {
    descripcion.textContent =
      `${lista.length} productos disponibles en esta categoría.`;
  }
}

/* =========================
   EVENTOS
   ========================= */

function iniciarCatalogo() {
  const buscador = $("#search");
  const botonBuscar = $("#searchButton");
  const filtroMarca = $("#brandFilter");
  const orden = $("#sortFilter");
  const limpiar = $("#clearFilters");

  if (!$("#products")) {
    console.warn("No se encontró el contenedor #products.");
    return;
  }

  renderizarCategorias();
  renderizarMarcas();
  renderizarProductos();

  if (buscador) {
    buscador.addEventListener("input", () => {
      estado.busqueda = buscador.value;
      renderizarProductos();
    });

    buscador.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        estado.busqueda = buscador.value;
        renderizarProductos();
      }
    });
  }

  if (botonBuscar) {
    botonBuscar.addEventListener("click", () => {
      estado.busqueda = buscador?.value || "";
      renderizarProductos();
    });
  }

  if (filtroMarca) {
    filtroMarca.addEventListener("change", () => {
      estado.marca = filtroMarca.value;
      renderizarProductos();
    });
  }

  if (orden) {
    orden.addEventListener("change", () => {
      estado.orden = orden.value;
      renderizarProductos();
    });
  }

  if (limpiar) {
    limpiar.addEventListener("click", () => {
      estado.categoria = "Todas";
      estado.marca = "Todas";
      estado.busqueda = "";
      estado.orden = "nombre";

      if (buscador) buscador.value = "";
      if (filtroMarca) filtroMarca.value = "Todas";
      if (orden) orden.value = "nombre";

      renderizarCategorias();
      renderizarProductos();
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCatalogo);
} else {
  iniciarCatalogo();
}
