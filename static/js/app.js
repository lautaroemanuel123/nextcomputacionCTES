

const fotos = {
    cpu: "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=700&q=85",
    gpu: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=700&q=85",
    ram: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=700&q=85",
    motherboard: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=85",
    storage: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=700&q=85",
    case: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85",
    monitor: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85",
    peripherals: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85",
    cooling: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=700&q=85",
    psu: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=700&q=85"
};

const productos = [
    {n:"Intel Core i9-14900K",b:"Intel",c:"Procesadores",d:"24 núcleos · 32 hilos · LGA1700",i:"cpu"},
    {n:"Intel Core i7-14700K",b:"Intel",c:"Procesadores",d:"20 núcleos · 28 hilos · LGA1700",i:"cpu"},
    {n:"Intel Core i5-14600K",b:"Intel",c:"Procesadores",d:"14 núcleos · 20 hilos · LGA1700",i:"cpu"},
    {n:"Intel Core i5-12400F",b:"Intel",c:"Procesadores",d:"6 núcleos · 12 hilos · LGA1700",i:"cpu"},
    {n:"Intel Core i3-12100F",b:"Intel",c:"Procesadores",d:"4 núcleos · 8 hilos · LGA1700",i:"cpu"},
    {n:"Intel Core i5-3470",b:"Intel",c:"Procesadores",d:"4 núcleos · 4 hilos · LGA1155",i:"cpu"},
    {n:"AMD Ryzen 9 9950X",b:"AMD",c:"Procesadores",d:"16 núcleos · 32 hilos · AM5",i:"cpu"},
    {n:"AMD Ryzen 9 7900X",b:"AMD",c:"Procesadores",d:"12 núcleos · 24 hilos · AM5",i:"cpu"},
    {n:"AMD Ryzen 7 7800X3D",b:"AMD",c:"Procesadores",d:"8 núcleos · 16 hilos · AM5",i:"cpu"},
    {n:"AMD Ryzen 5 7600",b:"AMD",c:"Procesadores",d:"6 núcleos · 12 hilos · AM5",i:"cpu"},
    {n:"AMD Ryzen 5 5600",b:"AMD",c:"Procesadores",d:"6 núcleos · 12 hilos · AM4",i:"cpu"},

    {n:"GeForce RTX 5090",b:"NVIDIA",c:"Placas de video",d:"32 GB GDDR7",i:"gpu"},
    {n:"GeForce RTX 5080",b:"NVIDIA",c:"Placas de video",d:"16 GB GDDR7",i:"gpu"},
    {n:"GeForce RTX 5070 Ti",b:"NVIDIA",c:"Placas de video",d:"16 GB GDDR7",i:"gpu"},
    {n:"GeForce RTX 4070 SUPER",b:"NVIDIA",c:"Placas de video",d:"12 GB GDDR6X",i:"gpu"},
    {n:"GeForce RTX 4060",b:"NVIDIA",c:"Placas de video",d:"8 GB GDDR6",i:"gpu"},
    {n:"GeForce GTX 1050 Ti",b:"NVIDIA",c:"Placas de video",d:"4 GB GDDR5",i:"gpu"},
    {n:"Radeon RX 9070 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"gpu"},
    {n:"Radeon RX 9060 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"gpu"},
    {n:"Radeon RX 7800 XT",b:"AMD",c:"Placas de video",d:"16 GB GDDR6",i:"gpu"},
    {n:"Radeon RX 6600",b:"AMD",c:"Placas de video",d:"8 GB GDDR6",i:"gpu"},

    {n:"Kingston Fury Beast 16 GB DDR4",b:"Kingston",c:"Memorias RAM",d:"3200 MHz",i:"ram"},
    {n:"Kingston Fury Beast 32 GB DDR5",b:"Kingston",c:"Memorias RAM",d:"6000 MHz",i:"ram"},
    {n:"Corsair Vengeance 16 GB DDR4",b:"Corsair",c:"Memorias RAM",d:"3200 MHz",i:"ram"},
    {n:"Corsair Vengeance 32 GB DDR5",b:"Corsair",c:"Memorias RAM",d:"6000 MHz",i:"ram"},
    {n:"G.Skill Trident Z5 32 GB",b:"G.Skill",c:"Memorias RAM",d:"DDR5 RGB",i:"ram"},

    {n:"ASUS ROG STRIX Z790-E",b:"ASUS",c:"Motherboards",d:"Intel · LGA1700 · DDR5",i:"motherboard"},
    {n:"MSI MAG B650 Tomahawk",b:"MSI",c:"Motherboards",d:"AMD · AM5 · DDR5",i:"motherboard"},
    {n:"Gigabyte B550 AORUS Elite",b:"Gigabyte",c:"Motherboards",d:"AMD · AM4 · DDR4",i:"motherboard"},
    {n:"ASRock B450M Pro4",b:"ASRock",c:"Motherboards",d:"AMD · AM4 · DDR4",i:"motherboard"},
    {n:"ASUS PRIME H610M-K",b:"ASUS",c:"Motherboards",d:"Intel · LGA1700 · DDR4",i:"motherboard"},

    {n:"Samsung 990 PRO 2 TB",b:"Samsung",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"storage"},
    {n:"Kingston NV2 1 TB",b:"Kingston",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"storage"},
    {n:"WD Black SN850X 2 TB",b:"Western Digital",c:"Almacenamiento",d:"SSD NVMe PCIe 4.0",i:"storage"},
    {n:"Crucial MX500 1 TB",b:"Crucial",c:"Almacenamiento",d:"SSD SATA",i:"storage"},
    {n:"Seagate Barracuda 2 TB",b:"Seagate",c:"Almacenamiento",d:"HDD SATA 7200 RPM",i:"storage"},

    {n:"Corsair RM850e",b:"Corsair",c:"Fuentes",d:"850 W · 80 Plus Gold",i:"psu"},
    {n:"EVGA 600 BR",b:"EVGA",c:"Fuentes",d:"600 W · 80 Plus Bronze",i:"psu"},
    {n:"MSI MAG A650BN",b:"MSI",c:"Fuentes",d:"650 W · 80 Plus Bronze",i:"psu"},
    {n:"Seasonic Focus GX-750",b:"Seasonic",c:"Fuentes",d:"750 W · 80 Plus Gold",i:"psu"},

    {n:"Corsair 4000D Airflow",b:"Corsair",c:"Gabinetes",d:"Mid Tower · Airflow",i:"case"},
    {n:"NZXT H5 Flow",b:"NZXT",c:"Gabinetes",d:"Mid Tower · Vidrio",i:"case"},
    {n:"Cooler Master TD500 Mesh",b:"Cooler Master",c:"Gabinetes",d:"Mid Tower · Mesh",i:"case"},
    {n:"DeepCool CC560",b:"DeepCool",c:"Gabinetes",d:"Mid Tower · RGB",i:"case"},

    {n:"DeepCool AK620",b:"DeepCool",c:"Refrigeración",d:"Doble torre",i:"cooling"},
    {n:"Cooler Master Hyper 212",b:"Cooler Master",c:"Refrigeración",d:"Disipador por aire",i:"cooling"},
    {n:"Corsair iCUE H100i",b:"Corsair",c:"Refrigeración",d:"Líquida · 240 mm",i:"cooling"},
    {n:"Arctic Liquid Freezer III 360",b:"Arctic",c:"Refrigeración",d:"Líquida · 360 mm",i:"cooling"},

    {n:"ASUS TUF VG27AQ",b:"ASUS",c:"Monitores",d:"27 pulgadas · QHD · 165 Hz",i:"monitor"},
    {n:"Samsung Odyssey G5",b:"Samsung",c:"Monitores",d:"27 pulgadas · QHD · 165 Hz",i:"monitor"},
    {n:"LG UltraGear 24GN60R",b:"LG",c:"Monitores",d:"24 pulgadas · Full HD · 144 Hz",i:"monitor"},
    {n:"AOC 24G2SP",b:"AOC",c:"Monitores",d:"24 pulgadas · Full HD · 165 Hz",i:"monitor"},

    {n:"Logitech G502 HERO",b:"Logitech",c:"Periféricos",d:"Mouse gaming · 25K DPI",i:"peripherals"},
    {n:"Razer DeathAdder V3",b:"Razer",c:"Periféricos",d:"Mouse gaming",i:"peripherals"},
    {n:"HyperX Alloy Origins",b:"HyperX",c:"Periféricos",d:"Teclado mecánico",i:"peripherals"},
    {n:"Logitech G Pro X",b:"Logitech",c:"Periféricos",d:"Auriculares gaming",i:"peripherals"}
];

let categoriaActual = "Todos";

const categorias = ["Todos", ...new Set(productos.map(p => p.c))];

function crearCategorias() {
    const contenedor = document.getElementById("categories");
    contenedor.innerHTML = "";

    categorias.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "category" + (cat === categoriaActual ? " active" : "");
        btn.textContent = cat;

        btn.addEventListener("click", () => {
            categoriaActual = cat;
            crearCategorias();
            render();
        });

        contenedor.appendChild(btn);
    });
}

function render() {
    const busqueda = document.getElementById("search").value.toLowerCase().trim();

    const filtrados = productos.filter(p => {
        const coincideCategoria = categoriaActual === "Todos" || p.c === categoriaActual;
        const coincideBusqueda = [p.n, p.b, p.c, p.d]
            .join(" ").toLowerCase().includes(busqueda);

        return coincideCategoria && coincideBusqueda;
    });

    document.getElementById("total").textContent = filtrados.length + " productos";

    const contenedor = document.getElementById("products");
    contenedor.innerHTML = "";

    if (!filtrados.length) {
        contenedor.innerHTML = '<div class="no-results">No encontramos productos con esa búsqueda.</div>';
        return;
    }

    filtrados.forEach(p => {
        const card = document.createElement("article");
        card.className = "product";

        const imageBox = document.createElement("div");
        imageBox.className = "product-image";

        const img = document.createElement("img");
        img.src = fotos[p.i];
        img.alt = p.n;
        img.loading = "lazy";

        const tag = document.createElement("span");
        tag.className = "product-tag";
        tag.textContent = p.c;

        imageBox.append(img, tag);

        const info = document.createElement("div");
        info.className = "product-info";

        const brand = document.createElement("div");
        brand.className = "product-brand";
        brand.textContent = p.b;

        const title = document.createElement("h3");
        title.textContent = p.n;

        const description = document.createElement("p");
        description.className = "product-description";
        description.textContent = p.d;

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("span");
        price.className = "price";
        price.textContent = "Consultar precio";

        const button = document.createElement("button");
        button.className = "consult";
        button.textContent = "Ver producto";
        button.addEventListener("click", () => {
            alert(p.n + "\n" + p.b + "\n" + p.d + "\n\nConsultá disponibilidad y precio.");
        });

        bottom.append(price, button);
        info.append(brand, title, description, bottom);
        card.append(imageBox, info);
        contenedor.appendChild(card);
    });
}

document.getElementById("search").addEventListener("input", render);
document.getElementById("searchButton").addEventListener("click", render);

crearCategorias();
render();
