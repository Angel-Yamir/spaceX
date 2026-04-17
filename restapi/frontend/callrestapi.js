var url = "/api/rockets";

// 1. GET ALL (Actualizado con todas las columnas)
function getRockets() {
    $.getJSON(url, function (json) {
        var arrRockets = json.rockets;
        var htmlTable = '<table>';
        htmlTable += '<tr><th>ID</th><th>Img</th><th>Name</th><th>Type</th><th>Status</th><th>Stages</th><th>Height</th><th>Description</th><th>Acciones</th></tr>';

        arrRockets.forEach(function (item) {
            var imgTag = item.image ? `<img src="${item.image}">` : 'N/A';
            htmlTable += '<tr>' +
                '<td>' + item.id + '</td>' +
                '<td>' + imgTag + '</td>' +
                '<td>' + item.name + '</td>' +
                '<td>' + item.type + '</td>' +
                '<td>' + (item.active ? "🟢" : "🔴") + '</td>' +
                '<td>' + item.stages + '</td>' +
                '<td>' + item.height + 'm</td>' +
                '<td><small>' + item.description.substring(0, 50) + '...</small></td>' +
                '<td><button onclick="deleteRocket(' + item.id + ')" style="background:red; padding:5px;">🗑️</button></td>' +
                '</tr>';
        });
        htmlTable += '</table>';
        $('#resultado').html(htmlTable);
    });
}

// 2. GET BY ID (Para buscar y editar)
function getRocketById() {
    var id = $('#searchId').val();
    if (!id) return alert("Ingresa un ID");

    $.getJSON(url + "/" + id, function (data) {
        var r = data.rocket;
        // Llenamos el formulario con lo que trajo la DB
        $('#name').val(r.name);
        $('#type').val(r.type);
        $('#active').val(r.active.toString());
        $('#stages').val(r.stages);
        $('#height').val(r.height);
        $('#image').val(r.image);
        $('#description').val(r.description);

        $('#resultado').html("<p style='color:blue'>Datos cargados para el ID: " + id + "</p>");
    }).fail(function () {
        alert("No se encontró el cohete con ID: " + id);
    });
}

// 3. POST (Crear)
function postRocket() {
    var myRocket = getFormData();
    $.ajax({
        url: url,
        type: 'post',
        dataType: 'json',
        contentType: 'application/json',
        success: function (data) {
            alert("¡Cohete creado!");
            getRockets();
        },
        data: JSON.stringify(myRocket)
    });
}

// 4. PUT (Actualizar)
function updateRocket() {
    var id = $('#searchId').val();
    if (!id) return alert("Primero busca un cohete por ID para editarlo");

    var myRocket = getFormData();
    $.ajax({
        url: url + "/" + id,
        type: 'put',
        dataType: 'json',
        contentType: 'application/json',
        success: function (data) {
            alert("¡Cohete ID " + id + " actualizado!");
            getRockets();
        },
        data: JSON.stringify(myRocket)
    });
}

// 5. DELETE
function deleteRocket(id) {
    if (confirm("¿Eliminar cohete " + id + "?")) {
        $.ajax({
            url: url + "/" + id,
            type: 'delete',
            success: function () {
                getRockets();
            }
        });
    }
}

// Función auxiliar para no repetir código al leer el formulario
function getFormData() {
    return {
        name: $('#name').val(),
        type: $('#type').val(),
        active: $('#active').val() === "true",
        stages: parseInt($('#stages').val()),
        height: parseFloat($('#height').val()),
        image: $('#image').val(),
        description: $('#description').val()
    };
}