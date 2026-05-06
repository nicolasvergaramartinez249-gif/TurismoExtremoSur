
const botones = document.getElementById("botones_princ");




const servicios = [
    {
        nombre: "Caminata al Monte Tarn",
        precio: 25000,
        descripcion: "Esta caminata lleva a los aventureros a la cumbre del Monte Tarn, ofreciendo vistas espectaculares de glaciares y lagos cercanos. La ruta, que abarca 12 km de distancia, desafía con un ascenso gradual y terreno variado, ideal para quienes buscan disfrutar de la belleza natural de la Patagonia.",
        imagen: "json1.png",
        mapa: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d37728.52662926187!2d-71.06467148984174!3d-53.77110138816647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbdad5a8e07b4935f%3A0x98b9f30147d05e70!2sMount%20Tarn!5e0!3m2!1ses-419!2scl!4v1777946503668!5m2!1ses-419!2scl" width="600" height="450;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="formateo_img"></iframe>'
    },{
        nombre: "Caminata a Parrillar",
        precio: 50000,
        descripcion: "Tours nocturnos para observar auroras boreales.",
        imagen: "json2.png",
        mapa: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4755.109602987572!2d-71.28233329453792!3d-53.42278775413131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbdad7716ca1bbdd3%3A0xf96c74388e809c5c!2sReserva%20Nacional%20Laguna%20Parrillar!5e0!3m2!1ses-419!2scl!4v1777946972061!5m2!1ses-419!2scl" width="600" height="450";" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="formateo_img"></iframe>'
    },{
        nombre: "Caminata a Mirador Zapador Austral",
        precio: 30000,
        descripcion: "Acampadas sostenibles en parques nacionales.",
        imagen: "json3.png",
        mapa: '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2392.6653420000716!2d-71.02969682393933!3d-53.15210037223359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbdb27b72c892f10d%3A0xcfa40b8505df65e6!2sMirador%20Zapador%20Austral!5e0!3m2!1ses-419!2scl!4v1777947056496!5m2!1ses-419!2scl" width="600" height="450";" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" class="formateo_img"></iframe>'
    }
];


function validarFormulario(){
let nombre = document.getElementById("nombre").value;
let celular = document.getElementById("celular").value;
let email = document.getElementById("email").value;
let pais = document.getElementById("pais").value;
let ciudad = document.getElementById("ciudad").value;

if (nombre ==="" || email ==="" || pais ==="" || ciudad ===""){
alert("Por favor complete todos los campos");
return;
}

if (!email.includes("@")) {
    alert("Por favor, introduce un email válido que contenga '@'");
    return;
}

//larga vida regex
if (!/^\d+$/.test(celular)) {
    alert("El celular debe contener solo números");
    return;
};
alert("Datos enviados, muchas gracias")
};




document.getElementById('boton_tarn').onclick = () => mostrarServicios(servicios[0]);
document.getElementById('boton_parrillar').onclick = () => mostrarServicios(servicios[1]);
document.getElementById('boton_mirador').onclick = () => mostrarServicios(servicios[2]);

function mostrarServicios(servicio) {
    document.getElementById('nombre_princ').textContent = servicio.nombre;
    document.getElementById('precio_princ').textContent = `Precio: $${servicio.precio}`;
    document.getElementById('descripcion_princ').textContent = servicio.descripcion;

    const imagen_asd = document.getElementById('imagen_princ');
    imagen_asd.innerHTML = `<img src="${servicio.imagen}" style="width: 500px; height: auto;" class="formateo_img">`;
    const mapa_asd = document.getElementById('mapa_princ');
    mapa_asd.innerHTML = servicio.mapa;
};
