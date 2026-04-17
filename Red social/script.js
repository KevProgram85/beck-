function abrirModal(img) {
    var modal = document.getElementById("modal");
    var imagenGrande = document.getElementById("imagenGrande");
    var textoDescripcion = document.getElementById("textoDescripcion");

    imagenGrande.src = img.src;
    var desc = img.getAttribute("data-descripcion") || "Sin descripción";
    desc = desc.replace(/#(\w+)/g, '<span class="hashtag">#$1</span>');
    desc = desc.replace(/@(\w+)/g, '<span class="mention">@$1</span>');
    textoDescripcion.innerHTML = desc;

    modal.style.display = "flex";
}

function cerrarModal() {
    var modal = document.getElementById("modal");
    modal.style.display = "none";
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    var modal = document.getElementById("modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
