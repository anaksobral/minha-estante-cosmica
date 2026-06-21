console.log("Script da estante iniciado");

var SEM_CAPA = "https://via.placeholder.com/220x300?text=Sem+Capa";

function criarCardHTML(livro) {
    var capa = livro.capa || SEM_CAPA;
    var resumo = livro.resumo || "Sem resumo disponível.";

    var html = "";
    html += '<div class="carrossel-item">';
    html += '  <div class="card p-3">';
    html += '    <img src="' + capa + '" class="card-img-top mb-3" loading="lazy">';
    html += '    <div class="card-body p-0">';
    html += '      <h5 class="card-title">' + livro.titulo + '</h5>';
    html += '      <p class="text-secondary small card-resumo">' + resumo + '</p>';
    html += '      <div class="d-grid gap-2 mt-3">';
    html += '        <a href="https://youtube.com/watch?v=' + livro.videoSem + '" target="_blank" class="btn btn-sm btn-outline-primary">Por que ler? (Sem Spoiler)</a>';
    html += '        <a href="https://youtube.com/watch?v=' + livro.videoCom + '" target="_blank" class="btn btn-sm btn-outline-danger">Minha Experiência (Com Spoiler)</a>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    return html;
}

function criarSecaoHTML(nota, livrosDaNota) {
    var estrelas = '<span class="estrelas-nota">' + "★".repeat(nota) + "</span>";
    var labelNota = (nota === 1) ? "estrela" : "estrelas";
    var idCarrossel = "carrossel-nota-" + nota;

    var cardsHTML = "";
    for (var i = 0; i < livrosDaNota.length; i++) {
        cardsHTML += criarCardHTML(livrosDaNota[i]);
    }

    var html = "";
    html += '<div class="carrossel-secao">';
    html += '  <div class="carrossel-header">';
    html += '    <h2>' + estrelas + ' <span class="rating-text">(' + nota + ' ' + labelNota + ')</span></h2>';
    html += '    <div class="carrossel-nav">';
    html += '      <button class="carrossel-btn btn-prev" data-target="' + idCarrossel + '">Anterior</button>';
    html += '      <button class="carrossel-btn btn-next" data-target="' + idCarrossel + '">Próximo</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="carrossel-wrapper">';
    html += '    <div class="carrossel-track" id="' + idCarrossel + '">';
    html +=        cardsHTML;
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    return html;
}

function ativarBotoesDoCarrossel() {
    var botoes = document.querySelectorAll(".carrossel-btn");

    botoes.forEach(function (botao) {
        botao.addEventListener("click", function () {
            var track = document.getElementById(botao.dataset.target);
            if (!track) {
                return;
            }

            var distancia = track.clientWidth * 0.85;
            var ehProximo = botao.classList.contains("btn-next");
            var deslocamento = ehProximo ? distancia : -distancia;

            track.scrollBy({ left: deslocamento, behavior: "smooth" });
        });
    });
}

fetch("livros.json")
    .then(function (resposta) {
        return resposta.json();
    })
    .then(function (livros) {
        var container = document.getElementById("biblioteca-container");
        var htmlFinal = "";

        for (var nota = 5; nota >= 1; nota--) {
            var livrosDaNota = livros.filter(function (livro) {
                return livro.nota === nota;
            });

            if (livrosDaNota.length > 0) {
                htmlFinal += criarSecaoHTML(nota, livrosDaNota);
            }
        }

        container.innerHTML += htmlFinal;
        ativarBotoesDoCarrossel();
    })
    .catch(function (erro) {
        console.error("Erro ao carregar os livros:", erro);
    });