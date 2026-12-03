
const Url_api = "http://localhost:3000";

const postTitle = document.getElementById("postTitle");
const postAuthor = document.getElementById("postAuthor");
const postContent = document.getElementById("postContent");
const commentsList = document.getElementById("commentsList");
const commentAuthor = document.getElementById("commentAuthor");
const commentForm = document.getElementById("commentForm");
const commentContent = document.getElementById("commentContent");

const parametros = new URLSearchParams(window.location.search);
const artId = parametros.get("id");

async function mostrarPost() {
    try {

        const resUsers = await fetch(`${Url_api}/users`);
        const users = await resUsers.json();

        const respArticulo = await fetch(`${Url_api}/articles/${artId}`);
        const articulo = await respArticulo.json();

        const resComent = await fetch(`${Url_api}/comments?articleId=${artId}`);
        const comentarios = await resComent.json();

        const autor = users.find(user => String(user.id) === String(articulo.autorId));
        const nameAutor = autor ? autor.name : "Autor desconocido";

        postTitle.textContent = articulo.title;
        postAuthor.textContent = `Autor: ${nameAutor}`;
        postContent.textContent = articulo.content;

        if (comentarios.length === 0) {
            commentsList.innerHTML = "<li>Todavía no hay comentarios</li>";
        }

        comentarios.forEach(coment => {
            const usuario = users.find(user => String(user.id) === String(coment.userId));
            const nombre = usuario ? usuario.name : "Sin nombre";

            const li = document.createElement("li");
            li.textContent = `${nombre}: ${coment.comment}`;
            commentsList.appendChild(li);
            
        });

        users.forEach(user => {
            const option = document.createElement("option");
            option.textContent = user.name;
            commentAuthor.appendChild(option);
        });

    } catch (error) {
        console.log("Error al buscar post", error);
    }
}

mostrarPost();

commentForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newComment = {
        id: Date.now(),
        comment: commentContent.value,
        userId: Number(commentAuthor.id),
        articleId: Number(artId)
    }

     try {
        await fetch(`${Url_api}/comments`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newComment)
        });

        window.location.reload();

    } catch (error) {
        console.log("Error al añadir comentario", error);
    }
});