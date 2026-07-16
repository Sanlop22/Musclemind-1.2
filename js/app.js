// Cargar datos al iniciar
document.addEventListener("DOMContentLoaded", () => {
    renderTable();
});

const crudForm = document.getElementById("crud-form");
const dataTableBody = document.getElementById("data-table-body");
const btnBorrar = document.getElementById("Borrar");

// Obtener datos del LocalStorage
function getItems() {
    return JSON.parse(localStorage.getItem("clientes")) || [];
}

// Guardar datos
function saveItems(items) {
    localStorage.setItem("clientes", JSON.stringify(items));
}

// Guardar formulario
crudForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("item-id").value;
    const nombre = document.getElementById("item-name").value;
    const apellido = document.getElementById("item-lastname").value;
    const genero = document.getElementById("item-category").value;
    const objetivos = document.getElementById("item-desc").value;

    if (nombre.length < 3) {
        alert("El nombre debe tener mínimo 3 caracteres.");
        return;
    }

    let items = getItems();

    if (id == "") {

        items.push({
            id: Date.now().toString(),
            nombre,
            apellido,
            genero,
            objetivos
        });

    } else {

        items = items.map(item => {

            if (item.id === id) {

                return {
                    id,
                    nombre,
                    apellido,
                    genero,
                    objetivos
                };

            }

            return item;

        });

    }

    saveItems(items);

    crudForm.reset();

    document.getElementById("item-id").value = "";

    renderTable();

});

// Mostrar tabla
function renderTable() {

    const items = getItems();

    dataTableBody.innerHTML = "";

    if (items.length === 0) {

        dataTableBody.innerHTML = `
        <tr>
            <td colspan="5">No hay registros.</td>
        </tr>`;

        return;

    }

    items.forEach(item => {

        dataTableBody.innerHTML += `

        <tr>

            <td>${item.nombre}</td>

            <td>${item.apellido}</td>

            <td>${item.genero}</td>

            <td>

                <button class="btn btn-warning" onclick="editar('${item.id}')">
                Editar
                </button>

                <button class="btn btn-danger" onclick="eliminar('${item.id}')">
                Eliminar
                </button>

            </td>

        </tr>

        `;

    });

}

// Editar
function editar(id) {

    const items = getItems();

    const item = items.find(i => i.id === id);

    document.getElementById("item-id").value = item.id;
    document.getElementById("item-name").value = item.nombre;
    document.getElementById("item-lastname").value = item.apellido;
    document.getElementById("item-category").value = item.genero;
    document.getElementById("item-desc").value = item.objetivos;

}

// Eliminar
function eliminar(id) {

    if (!confirm("¿Desea eliminar este registro?")) return;

    const items = getItems().filter(item => item.id !== id);

    saveItems(items);

    renderTable();

}

// Limpiar formulario
btnBorrar.addEventListener("click", () => {

    crudForm.reset();

    document.getElementById("item-id").value = "";

});
