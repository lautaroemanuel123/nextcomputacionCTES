
const categories=[
 "Todos","Procesadores","Memorias RAM","Placas de video",
 "Motherboards","SSD y HDD","Fuentes","Gabinetes",
 "Refrigeración","Monitores","Periféricos"
];

const products=[
 ["AMD Ryzen 5 5600","AMD","Procesadores","CPU de escritorio"],
 ["AMD Ryzen 5 7600","AMD","Procesadores","CPU de escritorio AM5"],
 ["AMD Ryzen 7 7800X3D","AMD","Procesadores","CPU gaming AM5"],
 ["Intel Core i5-12400F","Intel","Procesadores","CPU de escritorio"],
 ["Intel Core i5-13400F","Intel","Procesadores","CPU de escritorio"],
 ["Intel Core i7-14700K","Intel","Procesadores","CPU de alto rendimiento"],

 ["Kingston ValueRAM DDR3 8GB","Kingston","Memorias RAM","Memoria DDR3"],
 ["Kingston Fury Beast DDR4 8GB","Kingston","Memorias RAM","Memoria DDR4"],
 ["Kingston Fury Beast DDR4 16GB","Kingston","Memorias RAM","Memoria DDR4"],
 ["Kingston Fury Beast DDR5 16GB","Kingston","Memorias RAM","Memoria DDR5"],
 ["Corsair Vengeance LPX DDR4 16GB","Corsair","Memorias RAM","Memoria DDR4"],
 ["Corsair Vengeance DDR5 32GB","Corsair","Memorias RAM","Memoria DDR5"],
 ["Crucial Pro DDR5 32GB","Crucial","Memorias RAM","Memoria DDR5"],
 ["G.Skill Ripjaws V DDR4 16GB","G.Skill","Memorias RAM","Memoria DDR4"],

 ["NVIDIA GeForce RTX 4060","NVIDIA","Placas de video","Tarjeta gráfica"],
 ["NVIDIA GeForce RTX 4070 SUPER","NVIDIA","Placas de video","Tarjeta gráfica"],
 ["NVIDIA GeForce RTX 3060","NVIDIA","Placas de video","Tarjeta gráfica"],
 ["AMD Radeon RX 6600","AMD","Placas de video","Tarjeta gráfica"],
 ["AMD Radeon RX 7600","AMD","Placas de video","Tarjeta gráfica"],
 ["AMD Radeon RX 7800 XT","AMD","Placas de video","Tarjeta gráfica"],

 ["ASUS TUF GAMING B550-PLUS","ASUS","Motherboards","Socket AM4"],
 ["MSI MAG B650 TOMAHAWK WIFI","MSI","Motherboards","Socket AM5"],
 ["Gigabyte B760M DS3H DDR4","Gigabyte","Motherboards","Socket LGA1700"],
 ["ASRock B650M Pro RS","ASRock","Motherboards","Socket AM5"],

 ["Samsung 990 PRO 1TB","Samsung","SSD y HDD","SSD NVMe"],
 ["Kingston NV2 1TB","Kingston","SSD y HDD","SSD NVMe"],
 ["WD Black SN850X 1TB","Western Digital","SSD y HDD","SSD NVMe"],
 ["Crucial P3 Plus 1TB","Crucial","SSD y HDD","SSD NVMe"],

 ["Corsair RM750e","Corsair","Fuentes","Fuente de 750W"],
 ["Cooler Master MWE 650 Bronze V2","Cooler Master","Fuentes","Fuente de 650W"],
 ["MSI MAG A750GL PCIE5","MSI","Fuentes","Fuente de 750W"],

 ["Corsair 4000D Airflow","Corsair","Gabinetes","Gabinete Mid Tower"],
 ["NZXT H5 Flow","NZXT","Gabinetes","Gabinete Mid Tower"],
 ["Cooler Master MasterBox Q300L","Cooler Master","Gabinetes","Gabinete Micro ATX"],

 ["DeepCool AK620","DeepCool","Refrigeración","Disipador de CPU"],
 ["Noctua NH-D15","Noctua","Refrigeración","Disipador de CPU"],
 ["Corsair iCUE H100i Elite","Corsair","Refrigeración","Refrigeración líquida"],

 ["LG UltraGear 27GP850-B","LG","Monitores","Monitor de 27 pulgadas"],
 ["ASUS TUF VG27AQ","ASUS","Monitores","Monitor gaming de 27 pulgadas"],
 ["Samsung Odyssey G5","Samsung","Monitores","Monitor gaming"],

 ["Logitech G Pro X Superlight 2","Logitech","Periféricos","Mouse gaming"],
 ["Logitech G502 HERO","Logitech","Periféricos","Mouse gaming"],
 ["Corsair K70 RGB PRO","Corsair","Periféricos","Teclado mecánico"],
 ["HyperX Cloud III","HyperX","Periféricos","Auriculares gaming"]
];

const productImages={
 "Intel Core i5-12400F":{
  url:"https://elit-prod.s3.amazonaws.com/p/15346/i/x6FFj_m.webp",
  source:"Elit"
 },
 "AMD Ryzen 5 7600":{
  url:"https://images.elit.com.ar/p/16673/i/8AiKy_m.webp",
  source:"Elit"
 },
 "AMD Ryzen 7 7800X3D":{
  url:"https://elit-prod.s3.amazonaws.com/p/16801/i/Sdpa5_m.webp",
  source:"Elit"
 },
 "Intel Core i7-14700K":{
  url:"https://elit-prod.s3.amazonaws.com/p/17085/i/2xcA5_m.webp",
  source:"Elit"
 }
};

let current="Todos";

function renderFilters(){
 document.getElementById("filters").innerHTML=categories.map(c=>
  `<button class="${c===current?'active':''}" data-category="${c}">${c}</button>`
 ).join("");
}

function render(){
 renderFilters();

 const q=document.getElementById("search").value.toLowerCase();

 const list=products.filter(p=>
  (current==="Todos"||p[2]===current)&&
  p.join(" ").toLowerCase().includes(q)
 );

 document.getElementById("products").innerHTML=list.map(p=>{
  const photo=productImages[p[0]];

  return `
   <article class="card">
    <div class="product-visual">
     ${photo ? `
      <div class="product-photo">
       <img src="${photo.url}" alt="${p[0]}" loading="lazy"
       onerror="this.parentElement.innerHTML='<div class=photo-pending><strong>${p[1]}</strong>Imagen no disponible</div>'">
      </div>
     ` : `
      <div class="photo-pending">
       <strong>${p[1]}</strong>
       Fotografía pendiente de verificar
      </div>
     `}
    </div>
    <div class="card-content">
     <span class="tag">${p[1]} · ${p[2]}</span>
     <h3>${p[0]}</h3>
     <p>${p[3]}</p>
     <div class="price">Consultar precio</div>
     ${photo?`<small>Imagen de catálogo: ${photo.source}</small>`:""}
     <button class="card-button" data-product="${p[0]}">Consultar producto</button>
    </div>
   </article>
  `;
 }).join("")||"<p>No se encontraron productos.</p>";
}

function fillBuilder(){
 const choices={
  cpu:products.filter(p=>p[2]==="Procesadores"),
  ram:products.filter(p=>p[2]==="Memorias RAM"),
  gpu:products.filter(p=>p[2]==="Placas de video"),
  ssd:products.filter(p=>p[2]==="SSD y HDD")
 };

 Object.entries(choices).forEach(([id,items])=>{
  document.getElementById(id).innerHTML=items.map(p=>
   `<option>${p[0]}</option>`
  ).join("");
 });
}

function build(){
 document.getElementById("result").innerHTML=
  "<h3>Tu configuración</h3>"+
  "Procesador: "+document.getElementById("cpu").value+"<br>"+
  "RAM: "+document.getElementById("ram").value+"<br>"+
  "Placa de video: "+document.getElementById("gpu").value+"<br>"+
  "Almacenamiento: "+document.getElementById("ssd").value;
}

function consultar(nombre){
 alert("Producto seleccionado: "+nombre+". Consultá disponibilidad y precio.");
}

document.getElementById("search").addEventListener("input",render);

document.getElementById("filters").addEventListener("click",event=>{
 const button=event.target.closest("button[data-category]");
 if(!button)return;
 current=button.dataset.category;
 render();
});

document.getElementById("products").addEventListener("click",event=>{
 const button=event.target.closest("button[data-product]");
 if(button)consultar(button.dataset.product);
});

document.getElementById("buildButton").addEventListener("click",build);

fillBuilder();
render();
