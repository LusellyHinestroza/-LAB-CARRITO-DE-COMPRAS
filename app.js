let cantidadItems = 0; // contador productos
let totalAcumulado = 0; // total de precio de corrito

// trae los botones agregar
let botonesAgregar = document.querySelectorAll('.btn-agregar');

//evento del los botones agregar
botonesAgregar.forEach(function(boton){ // recorre cada boton
    boton.addEventListener("click", function(){ // escucha el click ejecuta la funcio
       let nombre = boton.dataset.nombre;  
       let precio = Number(boton.dataset.precio);
       


       agregarAlCarrito(nombre, precio); // llama la funcio para agregar el nombre y precio al hacer click

    } )
})
    
// funcio agrega el buduto del corrito
function agregarAlCarrito(nombre, precio){
    let lista = document.createElement("li") // crea la lista en el documento
    lista.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

    let botonEliminar = document.createElement("button"); // crea el boton en el documento
    botonEliminar.textContent = "X";
    botonEliminar.classList.add("btn-eliminar"); // a ese boton le agrega una clase

    lista.textContent = nombre + " $ " + precio; // en la lista ingresa ese texto
    lista.appendChild(botonEliminar); // agrga el boton eliminar
    

    let listaCarrito = document.getElementById("lista-carrito");
    listaCarrito.appendChild(lista); // en el ul agrega la lista creada


    //evento del boton eliminar
    botonEliminar.addEventListener("click", function(){
        eliminarItem(lista, precio); // llama la funcion eliminar 
    });

    cantidadItems++; // cuando agrege se suma al carrito
    totalAcumulado += precio; // se suma el precio al total de farito

    updateBadge(); // llama ala funcion para mostrar la cantidad de producto
    updateTotal(); // llama ala funcion para motrar el total de precio de corrito

    document.getElementById("msg-vacio").style.display = "none"; // oculta el mesage 
} 

// funcion contador de cantidad de produtos en el corrito
function updateBadge(){
    let badge = document.getElementById("badge");
    badge.textContent = cantidadItems; // sera igual a la catidad de producto agregados
}

// funcio total precio del carrito
function updateTotal(){
    let total = document.getElementById("total");
                                     // combierte el precio en formato correcto segun el pais
    total.textContent = '$'+ totalAcumulado.toLocaleString('es-CO', {minimumFractionDigits: 2}); // el texto de total sera en total de precio de carrito 
}

// funcion eliminar el producto
function eliminarItem(li, precio){
    li.remove(); // elimina el producto elejido

    cantidadItems--; // se resta de la cantidad de elementos en el carrito
    totalAcumulado -= precio; // el total del precio se le resta el precio del producto eliminado

    updateBadge(); // llama a la funcion y la actualiza eliminado el produto
    updateTotal(); // llama a la funcion y actualiza el total del precio del carrito

}

//evento boton baciar carrito
let vaciar = document.getElementById("btn-vaciar"); // trea el boton
vaciar.addEventListener("click", function(){ // escucha ejecuta
    let lista = document.getElementById("lista-carrito"); // trae el elemento

    lista.querySelectorAll('li:not(#msg-vacio)').forEach(li => li.remove()) // recorre cada lista lista y la elimina menos el id
    document.getElementById("msg-vacio").style.display = "block"; // muestra mensage 

    cantidadItems = 0; // elimina la cantidad de produtos
    totalAcumulado = 0; // elimina el precio total de corrito

    updateBadge(); // actualica cotador carrito
    updateTotal(); // actuliza total precio carrito
    


})