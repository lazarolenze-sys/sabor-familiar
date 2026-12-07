
// INSTAGRAM SABOR FAMILIAR

let publicacoes = JSON.parse(
    localStorage.getItem("publicacoesSaborFamiliar")
) || [];

// Salvar publicações
function salvarPublicacoes() {
    localStorage.setItem(
        "publicacoesSaborFamiliar",
        JSON.stringify(publicacoes)
    );
}

// Mostrar todas as publicações
function mostrarPublicacoes() {
    const galeria = document.getElementById("galeria");

    galeria.innerHTML = "";
document.getElementById("totalPublicacoes").textContent =
    publicacoes.length;
    publicacoes.forEach((post) => {

        const card = document.createElement("div");
        card.className = "publicacao";

        const imagem = document.createElement("img");
        imagem.src = post.foto;
        imagem.alt = "Foto do Sabor Familiar";

        const conteudo = document.createElement("div");
        conteudo.className = "conteudo";

        const nome = document.createElement("strong");
        nome.textContent = "🍔 Sabor Familiar";

        const legenda = document.createElement("p");
        legenda.textContent = post.legenda;

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        const curtir = document.createElement("button");
        curtir.textContent = post.curtido
            ? `❤️ ${post.curtidas}`
            : `🤍 ${post.curtidas}`;

        curtir.onclick = () => {
            post.curtido = !post.curtido;
            post.curtidas += post.curtido ? 1 : -1;

            salvarPublicacoes();
            mostrarPublicacoes();
        };

        const editar = document.createElement("button");
        editar.textContent = "✏️ Editar";

        editar.onclick = () => {
            const novaLegenda = prompt(
                "Digite a nova legenda:",
                post.legenda
            );

            if (novaLegenda !== null && novaLegenda.trim() !== "") {
                post.legenda = novaLegenda.trim();
                salvarPublicacoes();
                mostrarPublicacoes();
            }
        };

        const excluir = document.createElement("button");
        excluir.textContent = "🗑️ Excluir";

        excluir.onclick = () => {
            if (confirm("Deseja excluir esta publicação?")) {
                publicacoes = publicacoes.filter(
                    item => item.id !== post.id
                );

                salvarPublicacoes();
                mostrarPublicacoes();
            }
        };

        acoes.append(curtir, editar, excluir);

        const comentarios = document.createElement("div");
        comentarios.className = "comentarios";

        const titulo = document.createElement("strong");
        titulo.textContent = "Comentários";

        comentarios.appendChild(titulo);

        post.comentarios.forEach((comentario) => {
            const texto = document.createElement("p");
            texto.textContent = "💬 " + comentario;
            comentarios.appendChild(texto);
        });

        const campoComentario = document.createElement("input");
        campoComentario.placeholder = "Escreva um comentário...";

        const enviarComentario = document.createElement("button");
        enviarComentario.textContent = "Comentar";

        enviarComentario.onclick = () => {
            const texto = campoComentario.value.trim();

            if (texto === "") {
                alert("Digite um comentário!");
                return;
            }

            post.comentarios.push(texto);

            salvarPublicacoes();
            mostrarPublicacoes();
        };

        conteudo.append(
            nome,
            legenda,
            acoes,
            comentarios,
            campoComentario,
            enviarComentario
        );

        card.append(imagem, conteudo);
        galeria.appendChild(card);
    });
}

// Adicionar uma nova foto
function adicionarFoto() {

    const arquivo = document.getElementById("foto").files[0];
    const legenda = document.getElementById("legenda").value.trim();

    if (!arquivo) {
        alert("Escolha uma foto primeiro!");
        return;
    }

    if (!arquivo.type.startsWith("image/")) {
        alert("Escolha um arquivo de imagem válido!");
        return;
    }

    if (arquivo.size > 2 * 1024 * 1024) {
        alert("Escolha uma foto de até 2 MB!");
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function(evento) {

        const novaPublicacao = {
            id: Date.now(),
            foto: evento.target.result,
            legenda: legenda || "Confira essa delícia do Sabor Familiar!",
            curtidas: 0,
            curtido: false,
            comentarios: []
        };

        publicacoes.unshift(novaPublicacao);

        salvarPublicacoes();
        mostrarPublicacoes();

        document.getElementById("foto").value = "";
        document.getElementById("legenda").value = "";

        alert("Foto publicada com sucesso!");
    };

    leitor.readAsDataURL(arquivo);
}

// Carregar publicações ao abrir o site
mostrarPublicacoes();
