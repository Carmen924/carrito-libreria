let productos = [

{
id:1,
nombre:"El Principito",
precio:200,
stock:10,
imagen:"img/ep.jpg",
descripcion:"Clásico de la literatura sobre amistad y la imaginación."
},

{
id:2,
nombre:"Antes de Diciembre",
precio:350,
stock:15,
imagen:"img/add.jpg",
descripcion:"Una novela romántica juvenil que sigue a Jenna mientras descubre nuevas emociones y decisiones."
},

{
id:3,
nombre:"Después de Diciembre",
precio:350,
stock:30,
imagen:"img/ddd.jpg",
descripcion:"Continuación de Antes de Diciembre donde Jenna enfrenta las consecuencias de sus decisiones."
},

{
id:4,
nombre:"Boulevard",
precio:630,
stock:25,
imagen:"img/bvi.jpg",
descripcion:"Historia emotiva sobre amor, crecimiento personal y segundas oportunidades."
},

{
id:5,
nombre:"Crueles Instintos",
precio:230,
stock:25,
imagen:"img/ci.jpg",
descripcion:"Una novela llena de misterio, emociones intensas y decisiones difíciles."
},

{
id:6,
nombre:"El Arte de Ser Nosotros",
precio:320,
stock:25,
imagen:"img/eadsn.jpg",
descripcion:"Historia sobre identidad, amistad y descubrir quiénes somos realmente."
},

{
id:7,
nombre:"Agenda Aesthetic",
precio:380,
stock:25,
imagen:"img/a1.jpg",
descripcion:"Agenda elegante y minimalista para organizar tus metas y tareas."
},

{
id:8,
nombre:"Separadores",
precio:30,
stock:25,
imagen:"img/s2.jpg",
descripcion:"Separadores decorativos ideales para marcar tus páginas favoritas."
},

{
id:9,
nombre:"Post-it Pastel",
precio:20,
stock:25,
imagen:"img/p1.jpg",
descripcion:"Notas adhesivas en tonos pastel perfectas para estudiar."
}

];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function mostrarRegistro(){

document.getElementById("contenido").innerHTML=`

<h2 style="text-align:center">Registro</h2>

<div style="text-align:center">

<input type="text" id="usuario" placeholder="Usuario"><br><br>

<input type="password" id="password" placeholder="Contraseña"><br><br>

<button onclick="registrarUsuario()">Registrarse</button>

</div>
`;
}

function registrarUsuario(){

let usuario=document.getElementById("usuario").value;
let password=document.getElementById("password").value;

let datosUsuario={
usuario:usuario,
password:password
};

localStorage.setItem("usuario",JSON.stringify(datosUsuario));

alert("Usuario registrado correctamente");

}

function mostrarLogin(){

document.getElementById("contenido").innerHTML=`

<h2 style="text-align:center">Iniciar sesión</h2>

<div style="text-align:center">

<input type="text" id="loginUsuario" placeholder="Usuario"><br><br>

<input type="password" id="loginPassword" placeholder="Contraseña"><br><br>

<button onclick="iniciarSesion()">Entrar</button>

</div>
`;
}

function iniciarSesion(){

let usuarioIngresado=document.getElementById("loginUsuario").value;
let passwordIngresado=document.getElementById("loginPassword").value;

let datosGuardados=JSON.parse(localStorage.getItem("usuario"));

if(datosGuardados &&
usuarioIngresado===datosGuardados.usuario &&
passwordIngresado===datosGuardados.password){

alert("Inicio de sesión exitoso");

mostrarTienda();

}else{

alert("Usuario o contraseña incorrectos");

}

}

function mostrarTienda(){

let html=`<h2 class="titulo-tienda">Nuestros Productos</h2>

<div class="contenedor-productos">`;

productos.forEach(producto=>{

html+=`

<div class="producto">

<img src="${producto.imagen}">

<h3>${producto.nombre}</h3>

<p>${producto.descripcion}</p>

<p>Stock: ${producto.stock}</p>

<p><strong>$${producto.precio}</strong></p>

<button onclick="agregarCarrito('${producto.nombre}',${producto.precio})">
Agregar al carrito
</button>

</div>
`;
});

html+=`</div>

<div id="carrito">

<h2>Carrito</h2>

<ul id="listaCarrito"></ul>

<p>Total: $<span id="total">0</span></p>

<button onclick="vaciarCarrito()">Vaciar carrito</button>

</div>`;

document.getElementById("contenido").innerHTML=html;

cargarCarrito();
}

function agregarCarrito(producto,precio){

let item={
nombre:producto,
precio:precio
};

carrito.push(item);

actualizarCarrito();
}

function actualizarCarrito(){

let lista=document.getElementById("listaCarrito");
let total=0;

lista.innerHTML="";

carrito.forEach((item,index)=>{

let li=document.createElement("li");

li.innerHTML=item.nombre+" - $"+item.precio+
" <button onclick='eliminarProducto("+index+")'>X</button>";

lista.appendChild(li);

total+=item.precio;

});

document.getElementById("total").textContent=total;

localStorage.setItem("carrito",JSON.stringify(carrito));
}

function eliminarProducto(index){

carrito.splice(index,1);

actualizarCarrito();
}

function vaciarCarrito(){

carrito=[];

actualizarCarrito();
}

function cargarCarrito(){

actualizarCarrito();
}