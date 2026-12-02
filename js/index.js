
const Url_api = "http://localhost:3000";

const postTable = document.getElementById("postsTable");

async function cargarPost() {
    try {

        const respArticulos = await fetch(`${Url_api}/articles`);
        const articulos = await respArticulos.json();

        const respUser = await fetch(`${Url_api}/users`);
        const users = await respUser.json();

        articulos.forEach(articulo => {
            const autor = users.find(usuario => String(usuario.id) === String(articulo.autorId));
            const nomAutor = autor ? autor.name : "Autor desconocido";

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${articulo.title}</td>
                <td>${nomAutor}</td>
            `;

            const boton = document.createElement("button");
            boton.innerHTML = "Editar";

            boton.addEventListener("click", () => {
                window.location.href = `post-details.html?id=${articulo.id}`;
            });
            const celdaAcciones = document.createElement("td");
            celdaAcciones.appendChild(boton);

            fila.appendChild(celdaAcciones);
            postTable.appendChild(fila);
        });

    } catch (error) {
        console.log("Error al cargar datos", error)

    }



}
cargarPost();