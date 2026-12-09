"use strict";

/* =====================================================
   NEXTCOMPUTACIÓN — CATÁLOGO
   ===================================================== */

const BASE_IMAGENES = "static/img/productos/";

/*
  Imágenes reales obtenidas de fuentes web para productos del catálogo.
  Las imágenes externas tienen prioridad sobre las rutas locales.
  No se utilizan imágenes generadas ni se inventan fotografías.
*/

const IMAGENES_REALES = {
  "Intel Core i9-14900K":
    "https://shop.villman.com/cdn/shop/files/S1_4104061b-e400-4b02-a1f4-4cddb8193353_1024x.jpg?v=1715135810",

  "Intel Core i7-14700K":
    "https://i.ebayimg.com/images/g/58EAAOSwheRn5Z9i/s-l1200.jpg",

  "Intel Core i5-14600K":
    "https://pegasus.hk/cdn-cgi/imagedelivery/gTpMHUmncPYPe7GoYL67Ag/2986a4cd-c2ef-4fff-506d-747e75d97200/public",

  "Intel Core i5-12400F":
    "https://img.try.com.ar/productos/procesador-intel-core-i5-12400f-4-4ghz-turbo-1700.webp",

  "Intel Core i3-12100F":
    "https://cdn.crosshairgaming.com.ar/07-09-2026-11-09-08_23-01-2025-04-01-13_micro-intel-core-i3-12100f-svideo-ccooler-s1700-0.webp",

  "AMD Ryzen 9 9950X":
    "https://techwalker.co.in/uploads/product-imgs/pic/18128906451724160227.png",

  "AMD Ryzen 9 7900X":
    "https://www.amd.com/content/dam/amd/en/images/products/processors/ryzen/2505503-ryzen-9-7900x.jpg",

  "AMD Ryzen 7 7800X3D":
    "https://i.ebayimg.com/images/g/tOsAAeSwlnto7pKE/s-l1200.jpg",

  "AMD Ryzen 5 7600":
    "https://manuals.plus/asin/B0BMQJWBDM.jpg",

  "AMD Ryzen 5 5600":
    "https://http2.mlstatic.com/D_NQ_NP_704915-MLA99508825210_112025-O.webp",

  "GeForce RTX 5090":
    "https://media.rueducommerce.fr/ld/products/00/06/20/52/LD0006205238.jpg",

  "GeForce RTX 5080":
    "https://www.notebookcheck.net/fileadmin/Notebooks/News/_nc4/Nvidia-GeForce-RTX-5080-retail-packaging-has-leaked-online.jpeg",

  "GeForce RTX 5070 Ti":
    "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:0,cw:3392,ch:1908,q:80/XE723Ygc6FrqX3CktD6LJ8.jpg",

  "GeForce RTX 4070 SUPER":
    "https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/graphic-cards/40-series/rtx-4070-4070ti/geforce-rtx-4070-super-og-1200x630.jpg",

  "GeForce RTX 4060":
    "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:312,cw:2000,ch:1125,q:80/qgbTiZcbPQQst6ZjZ2DaM5.jpg",

  "GeForce GTX 1050 Ti":
    "https://5.imimg.com/data5/SELLER/Default/2025/2/487551322/CQ/CV/QZ/34046922/gigabyte-geforce-gtx-1050-ti-g1-gaming-4gb-graphics-card-500x500.jpg",

  "Radeon RX 9070 XT":
    "https://cdn.videocardz.com/1/2025/02/RX9070XT-GIGABYTE-1.jpg",

  "Radeon RX 9060 XT":
    "https://cdn.black.com.ar/06-10-2026-09-16-01_2b923a4a1450151a6afbb58323fa0b40_sinmarca_xhan6jqf_cdn.webp",

  "Radeon RX 7800 XT":
    "https://lanoc.org/images/reviews/2023/amd_radeon_rx_7800_xt/title.jpg",

  "Radeon RX 6600":
    "https://app.contabilium.com/files/explorer/48428/Productos-Servicios/concepto-16102389.jpg",

  "Kingston Fury Beast 16 GB DDR4":
    "https://http2.mlstatic.com/D_NQ_NP_780515-MLA99456729140_112025-O.webp",

  "Kingston Fury Beast 32 GB DDR5":
    "https://http2.mlstatic.com/D_NQ_NP_876975-CBT78878882430_092024-O.webp",

  "G.Skill Trident Z5 32 GB":
    "https://http2.mlstatic.com/D_NQ_NP_857718-CBT112641689479_062026-O.webp",

  "ASUS ROG STRIX Z790-E":
    "https://m.media-amazon.com/images/I/81cQQqzPcSL._AC_SL1500_.jpg",

  "MSI MAG B650 Tomahawk":
    "https://my-store.msi.com/cdn/shop/products/B650_Tomahawk_Wifi_1.png?v=1685525875&width=1000",

  "Gigabyte B550 AORUS Elite":
    "https://manuals.plus/asin/B08JHDL4WP.jpg",

  "ASRock B450M Pro4":
    "https://manuals.plus/asin/B07FVYKFXF.jpg",

  "ASUS PRIME H610M-K":
    "https://acdn-us.mitiendanube.com/stores/002/328/817/products/818txu20mnl-_ac_uf10001000_ql80_-adff9e48218fe6228f17921226858706-1024-1024.webp",

  "Samsung 990 PRO 2 TB":
    "https://http2.mlstatic.com/D_NQ_NP_836224-CBT108256787816_032026-O.webp",

  "Kingston NV2 1 TB":
    "https://m.media-amazon.com/images/I/71NfMZKkpQL._AC_SL1500_.jpg",

  "WD Black SN850X 2 TB":
    "https://www.sandisk.com/content/dam/sandisk/en-us/assets/products/internal-storage/wd-black-sn850x-nvme-ssd/gallery/wd-black-sn850x-nvme-ssd-front.png",

  "Crucial MX500 1 TB":
    "https://http2.mlstatic.com/D_NQ_NP_928438-CBT118478039326_102026-O.webp",

  "Seagate Barracuda 2 TB":
    "https://cdn-reichelt.de/bilder/web/artikel_ws/E600%2FST2000DM008_01.jpg?type=Product&",

  "Corsair RM850e":
    "https://www.mercadolibre.com.ar/corsair-rm850e-2025-atx-31-pcie-51-ready-850w-power/p/MLA2133955074",

  "MSI MAG A650BN":
    "https://http2.mlstatic.com/D_NQ_NP_676710-MLA86046175870_062025-O.webp",

  "Corsair 4000D Airflow":
    "https://assets.corsair.com/image/upload/c_pad,q_85,h_1920,w_1920,f_auto/products/Cases/base-4000d-airflow-config/Gallery/4000D_AF_BLACK_01.webp",

  "DeepCool AK620":
    "https://acdn-us.mitiendanube.com/stores/008/300/750/products/deepcool-ak620-wh-01-8dc9fe13bed9b9716b17919209546086-480-0.webp",

  "ASUS TUF VG27AQ":
    "https://www.asus.com/media/global/gallery/2hntgr1bkgg8lc0t_setting_xxx_0_90_end_800.png"
};

/* =====================================================
   PRODUCTOS
   ===================================================== */

const productos = [
  // PROCESADORES INTEL
  {n:"Intel Core i9-14900K",b:"Intel",c:"Procesadores",d:"24 núcleos · 32 hilos · LGA1700",i:"intel-i9-14900k.jpg"},
  {n:"Intel Core i7-14700K",b:"Intel",c:"Procesadores",d:"20 núcleos · 28 hilos · LGA1700",i:"intel-i7-14700k.jpg"},
  {n:"Intel Core i5-14600K",b:"Intel",c:"Procesadores",d:"14 núcleos · 20 hilos · LGA1700",i:"intel-i5-14600k.jpg"},
  {n:"Intel Core i5-12400F",b:"Intel",c:"Procesadores",d:"6 núcleos · 12 hilos · LGA1700",i:"intel-i5-12400f.jpg"},
  {n:"Intel Core i3-12100F",b:"Intel",c:"Procesadores",d:"4 núcleos · 8 hilos · LGA1700",i:"intel-i3-12100f.jpg"},
  {n:"Intel Core i5-3470",b:"Intel",c:"Procesadores",d:"4 núcleos · 4 hilos · LGA1155",i:"intel-i5-3470.jpg"},

  // PROCESADORES AMD
  {n:"AMD Ryzen 9 9950X",b:"AMD",c:"Procesadores",d:"16 núcleos · 32 hilos · AM5",i:"amd-ryzen-9-9950x.jpg"},
  {n:"AMD Ryzen 9 7900X",b:"AMD",c:"Procesadores",d:"12 núcleos · 24 hilos · AM5",i:"amd-ryzen-9-7900x.jpg"},
  {n:"AMD Ryzen 7 7800X3D",b:"AMD",c:"Procesadores",d:"8 núcleos · 16 hilos · AM5",i:"amd-ryzen-7-7800x3d.jpg"},
  {n:"AMD Ryzen 5 7600",b:"AMD",c:"Procesadores",d:"6 núcleos · 12 hilos · AM5",i:"amd-ryzen-5-7600.jpg"},
  {n:"AMD Ryzen 5 5600",b:"AMD",c:"Procesadores",d:"6 núcleos · 12 hilos · AM4",i:"amd-ryzen-5-5600.jpg"},

  // NVIDIA
  {n:"GeForce RTX 5090",b:"NVIDIA",c:"Placas de video",d:"32 GB GDDR7",i:"nvidia-rtx-5090.jpg"},
  {n:"GeForce RTX 5080",b:"NVIDIA",c:"Placas de video",d:"16 GB GDDR7",i:"nvidia-rtx-5080.jpg"},
  {n:"GeForce RTX 5070 Ti",b:"NVIDIA",c:"Placas de video",d:"16 GB GDDR7",i:"nvidia-rtx-5070ti.jpg"},
  {n:"GeForce RTX 4070 SUPER",b:"NVIDIA",c:"Placas de video",d:"12 GB GDDR6X",i:"nvidia-rtx-4070-super.jpg"},
  {n:"GeForce RTX 4060",b:"NVIDIA",c:"Placas de video",d:"8 GB GDDR6",i:"nvidia-rtx-4060.jpg"},
  {n:"GeForce GTX 1050 Ti",b:"NVIDIA",c:"Placas de video",d:"4 GB GDDR5",i:"nvidia-gtx-1050ti.jpg"},

  // AMD RADEON
  {n:"Radeon RX 9070 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"amd-rx-9070xt.jpg"},
  {n:"Radeon RX 9060 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"amd-rx-9060xt.jpg"},
  {n:"Radeon RX 7800 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"amd-rx-7800xt.jpg"},
  {n:"Radeon RX 6600",b:"AMD",c:"Placas de video",d:"8 GB GDDR6",i:"amd-rx-6600.jpg"},

  // MEMORIAS RAM
  {n:"Kingston Fury Beast 16 GB DDR4",b:"Kingston",c:"Memorias RAM",d:"3200 MHz",i:"kingston-fury-16gb.jpg"},
  {n:"Kingston Fury Beast 32 GB DDR5",b:"Kingston",c:"Memorias RAM",d:"6000 MHz",i:"kingston-fury-32gb.jpg"},
  {n:"Corsair Vengeance 16 GB DDR4",b:"Corsair",c:"Memorias RAM",d:"3200 MHz",i:"corsair-vengeance-16gb.jpg"},
  {n:"Corsair Vengeance 32 GB DDR5",b:"Corsair",c:"Memorias RAM",d:"6000 MHz",i:"corsair-vengeance-32gb.jpg"},
  {n:"G.Skill Trident Z5 32 GB",b:"G.Skill",c:"Memorias RAM",d:"DDR5 RGB",i:"gskill-trident-z5.jpg"},

  // MOTHERBOARDS
  {n:"ASUS ROG STRIX Z790-E",b:"ASUS",c:"Motherboards",d:"Intel · LGA1700 · DDR5",i:"asus-z790-e.jpg"},
  {n:"MSI MAG B650 Tomahawk",b:"MSI",c:"Motherboards",d:"AMD · AM5 · DDR5",i:"msi-b650-tomahawk.jpg"},
  {n:"Gigabyte B550 AORUS Elite",b:"Gigabyte",c:"Motherboards",d:"AMD · AM4 · DDR4",i:"gigabyte-b550-aorus.jpg"},
  {n:"ASRock B450M Pro4",b:"ASRock",c:"Motherboards",d:"AMD · AM4 · DDR4",i:"asrock-b450m-pro4.jpg"},
  {n:"ASUS PRIME H610M-K",b:"ASUS",c:"Motherboards",d:"Intel · LGA1700 · DDR4",i:"asus-h610m-k.jpg"},

  // ALMACENAMIENTO
  {n:"Samsung 990 PRO 2 TB",b:"Samsung",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"samsung-990pro.jpg"},
  {n:"Kingston NV2 1 TB",b:"Kingston",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"kingston-nv2.jpg"},
  {n:"WD Black SN850X 2 TB",b:"Western Digital",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"wd-sn850x.jpg"},
  {n:"Crucial MX500 1 TB",b:"Crucial",c:"Almacenamiento",d:"SSD SATA",i:"crucial-mx500.jpg"},
  {n:"Seagate Barracuda 2 TB",b:"Seagate",c:"Almacenamiento",d:"HDD SATA 7200 RPM",i:"seagate-barracuda.jpg"},

  // FUENTES
  {n:"Corsair RM850e",b:"Corsair",c:"Fuentes",d:"850 W · 80 Plus Gold",i:"corsair-rm850e.jpg"},
  {n:"EVGA 600 BR",b:"EVGA",c:"Fuentes",d:"600 W · 80 Plus Bronze",i:"evga-600br.jpg"},
  {n:"MSI MAG A650BN",b:"MSI",c:"Fuentes",d:"650 W · 80 Plus Bronze",i:"msi-a650bn.jpg"},
  {n:"Seasonic Focus GX-750",b:"Seasonic",c:"Fuentes",d:"750 W · 80 Plus Gold",i:"seasonic-gx750.jpg"},

  // GABINETES
  {n:"Corsair 4000D Airflow",b:"Corsair",c:"Gabinetes",d:"Mid Tower · Airflow",i:"corsair-4000d.jpg"},
  {n:"NZXT H5 Flow",b:"NZXT",c:"Gabinetes",d:"Mid Tower · Vidrio",i:"nzxt-h5-flow.jpg"},
  {n:"Cooler Master TD500 Mesh",b:"Cooler Master",c:"Gabinetes",d:"Mid Tower · Mesh",i:"coolermaster-td500.jpg"},
  {n:"DeepCool CC560",b:"DeepCool",c:"Gabinetes",d:"Mid Tower · RGB",i:"deepcool-cc560.jpg"},

  // REFRIGERACIÓN
  {n:"DeepCool AK620",b:"DeepCool",c:"Refrigeración",d:"Doble torre",i:"deepcool-ak620.jpg"},
  {n:"Cooler Master Hyper 212",b:"Cooler Master",c:"Refrigeración",d:"Disipador por aire",i:"coolermaster-hyper212.jpg"},
  {n:"Corsair iCUE H100i",b:"Corsair",c:"Refrigeración",d:"Líquida · 240 mm",i:"corsair-h100i.jpg"},
  {n:"Arctic Liquid Freezer III 360",b:"Arctic",c:"Refrigeración",d:"Líquida · 360 mm",i:"arctic-liquid-freezer.jpg"},

  // MONITORES
  {n:"ASUS TUF VG27AQ",b:"ASUS",c:"Monitores",d:"27 pulgadas · QHD · 165 Hz",i:"asus-vg27aq.jpg"},
  {n:"Samsung Odyssey G5",b:"Samsung",c:"Monitores",d:"27 pulgadas · QHD · 165 Hz",i:"samsung-odyssey-g5.jpg"},
  {n:"LG UltraGear 24GN60R",b:"LG",c:"Monitores",d:"24 pulgadas · Full HD · 144 Hz",i:"lg-ultragear.jpg"},
  {n:"AOC 24G2SP",b:"AOC",c:"Monitores",d:"24 pulgadas · Full HD · 165 Hz",i:"aoc-24g2sp.jpg"},

  // PERIFÉRICOS
  {n:"Logitech G502 HERO",b:"Logitech",c:"Periféricos",d:"Mouse gaming · 25K DPI",i:"logitech-g502.jpg"},
  {n:"Razer DeathAdder V3",b:"Razer",c:"Periféricos",d:"Mouse gaming",i:"razer-deathadder-v3.jpg"},
  {n:"HyperX Alloy Origins",b:"HyperX",c:"Periféricos",d:"Teclado mecánico",i:"hyperx-alloy-origins.jpg"},
  {n:"Logitech G Pro X",b:"Logitech",c:"Periféricos",d:"Auriculares gaming",i:"logitech-g-pro-x.jpg"}
];

/* =====================================================
   ESTADO
   ===================================================== */

let categoriaActual = "Todos";
let marcaActual = "Todas";
let ordenActual = "recomendado";

const categorias = ["Todos", ...new Set(productos.map(p => p.c))];
const marcas = ["Todas", ...new Set(productos.map(p => p.b))];

const $ = id => document.getElementById(id);

const normalizar = texto =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

/* =====================================================
   INICIALIZACIÓN
   ===================================================== */

function iniciarCatalogo() {
  const contenedor = $("products");
  const categoriasBox = $("categories");
  const busqueda = $("search");
  const botonBusqueda = $("searchButton");
  const total = $("total");

  if (!contenedor || !categoriasBox || !busqueda || !total) {
    console.error("Nextcomputación: faltan elementos HTML del catálogo.");
    return;
  }

  // Categorías
  categoriasBox.innerHTML = "";

  categorias.forEach(categoria => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "category";
    boton.dataset.category = categoria;
    boton.textContent = categoria;
    categoriasBox.appendChild(boton);
  });

  // Barra de filtros
  let filtros = $("catalogFilters");

  if (!filtros) {
    filtros = document.createElement("div");
    filtros.id = "catalogFilters";
    filtros.className = "catalog-filters";

    const marcasSelect = document.createElement("select");
    marcasSelect.id = "brandFilter";
    marcasSelect.setAttribute("aria-label", "Filtrar por marca");

    marcas.forEach(marca => {
      const opcion = document.createElement("option");
      opcion.value = marca;
      opcion.textContent =
        marca === "Todas" ? "Todas las marcas" : marca;
      marcasSelect.appendChild(opcion);
    });

    const ordenSelect = document.createElement("select");
    ordenSelect.id = "sortFilter";
    ordenSelect.setAttribute("aria-label", "Ordenar productos");

    [
      ["recomendado", "Orden recomendado"],
      ["az", "Nombre: A a Z"],
      ["za", "Nombre: Z a A"],
      ["marca", "Ordenar por marca"]
    ].forEach(([valor, nombre]) => {
      const opcion = document.createElement("option");
      opcion.value = valor;
      opcion.textContent = nombre;
      ordenSelect.appendChild(opcion);
    });

    const limpiar = document.createElement("button");
    limpiar.type = "button";
    limpiar.id = "clearCatalog";
    limpiar.textContent = "Limpiar filtros";

    filtros.append(marcasSelect, ordenSelect, limpiar);
    busqueda.parentElement.insertAdjacentElement("afterend", filtros);
  }

  const marcaSelect = $("brandFilter");
  const ordenSelect = $("sortFilter");
  const limpiarBtn = $("clearCatalog");

  if (!marcaSelect || !ordenSelect || !limpiarBtn) {
    console.error("Nextcomputación: no se pudieron crear los filtros.");
    return;
  }

  /* ===================================================
     FILTRADO Y BÚSQUEDA
     =================================================== */

  function obtenerProductos() {
    const consulta = normalizar(busqueda.value);

    let resultado = productos.filter(producto => {
      const coincideCategoria =
        categoriaActual === "Todos" ||
        producto.c === categoriaActual;

      const coincideMarca =
        marcaActual === "Todas" ||
        producto.b === marcaActual;

      const textoProducto = normalizar([
        producto.n,
        producto.b,
        producto.c,
        producto.d
      ].join(" "));

      const coincideTexto =
        !consulta || textoProducto.includes(consulta);

      return coincideCategoria && coincideMarca && coincideTexto;
    });

    if (ordenActual === "az") {
      resultado.sort((a, b) => a.n.localeCompare(b.n));
    } else if (ordenActual === "za") {
      resultado.sort((a, b) => b.n.localeCompare(a.n));
    } else if (ordenActual === "marca") {
      resultado.sort((a, b) =>
        a.b.localeCompare(b.b) || a.n.localeCompare(b.n)
      );
    }

    return resultado;
  }

  /* ===================================================
     CARGA DE IMÁGENES
     =================================================== */

  function obtenerRutaImagen(producto) {
    if (IMAGENES_REALES[producto.n]) {
      return IMAGENES_REALES[producto.n];
    }

    return BASE_IMAGENES + producto.i;
  }

  /* ===================================================
     RENDERIZADO
     =================================================== */

  function render() {
    const resultado = obtenerProductos();

    total.textContent = `${resultado.length} productos`;
    contenedor.innerHTML = "";

    categoriasBox.querySelectorAll("[data-category]").forEach(boton => {
      const activa = boton.dataset.category === categoriaActual;
      boton.classList.toggle("active", activa);
      boton.setAttribute("aria-pressed", String(activa));
    });

    if (!resultado.length) {
      const vacio = document.createElement("div");
      vacio.className = "no-results";

      const titulo = document.createElement("h3");
      titulo.textContent = "No encontramos productos";

      const descripcion = document.createElement("p");
      descripcion.textContent =
        "Probá con otro nombre, modelo o marca.";

      const boton = document.createElement("button");
      boton.type = "button";
      boton.textContent = "Mostrar todo el catálogo";
      boton.addEventListener("click", limpiarFiltros);

      vacio.append(titulo, descripcion, boton);
      contenedor.appendChild(vacio);
      return;
    }

    const fragmento = document.createDocumentFragment();

    resultado.forEach(producto => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "product";

      const imagenContenedor = document.createElement("div");
      imagenContenedor.className = "product-image";

      const imagen = document.createElement("img");
      imagen.src = obtenerRutaImagen(producto);
      imagen.alt = `Empaque comercial de ${producto.n}`;
      imagen.loading = "lazy";

      imagen.onerror = () => {
        imagen.remove();
        imagenContenedor.classList.add("image-pending");

        const pendiente = document.createElement("span");
        pendiente.className = "image-placeholder";
        pendiente.textContent = "Imagen del producto pendiente";

        imagenContenedor.appendChild(pendiente);
      };

      const etiqueta = document.createElement("span");
      etiqueta.className = "product-tag";
      etiqueta.textContent = producto.c;

      imagenContenedor.append(imagen, etiqueta);

      const info = document.createElement("div");
      info.className = "product-info";

      const marca = document.createElement("div");
      marca.className = "product-brand";
      marca.textContent = producto.b;

      const nombre = document.createElement("h3");
      nombre.textContent = producto.n;

      const descripcion = document.createElement("p");
      descripcion.className = "product-description";
      descripcion.textContent = producto.d;

      const pie = document.createElement("div");
      pie.className = "product-bottom";

      const precio = document.createElement("span");
      precio.className = "price";
      precio.textContent = "Consultar precio";

      const consultar = document.createElement("button");
      consultar.type = "button";
      consultar.className = "consult";
      consultar.textContent = "Consultar";

      consultar.addEventListener("click", () => {
        const mensaje =
          `Hola, quisiera consultar precio y disponibilidad de ${producto.n}.`;

        window.open(
          `https://wa.me/?text=${encodeURIComponent(mensaje)}`,
          "_blank",
          "noopener,noreferrer"
        );
      });

      pie.append(precio, consultar);
      info.append(marca, nombre, descripcion, pie);
      tarjeta.append(imagenContenedor, info);
      fragmento.appendChild(tarjeta);
    });

    contenedor.appendChild(fragmento);
  }

  /* ===================================================
     EVENTOS
     =================================================== */

  categoriasBox.addEventListener("click", evento => {
    const boton = evento.target.closest("[data-category]");
    if (!boton) return;

    categoriaActual = boton.dataset.category;
    render();
  });

  busqueda.addEventListener("input", render);

  busqueda.addEventListener("keydown", evento => {
    if (evento.key === "Enter") render();
  });

  if (botonBusqueda) {
    botonBusqueda.addEventListener("click", render);
  }

  marcaSelect.addEventListener("change", () => {
    marcaActual = marcaSelect.value;
    render();
  });

  ordenSelect.addEventListener("change", () => {
    ordenActual = ordenSelect.value;
    render();
  });

  function limpiarFiltros() {
    categoriaActual = "Todos";
    marcaActual = "Todas";
    ordenActual = "recomendado";

    busqueda.value = "";
    marcaSelect.value = "Todas";
    ordenSelect.value = "recomendado";

    render();
  }

  limpiarBtn.addEventListener("click", limpiarFiltros);

  // Mostrar todos los productos al abrir la página.
  render();

  console.info(
    `Nextcomputación: catálogo iniciado con ${productos.length} productos.`
  );
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCatalogo, {
    once: true
  });
} else {
  iniciarCatalogo();
}
