let indexAtual = 0;
const imagens = document.querySelectorAll('.slider-img');
let sliderIntervalo = setInterval(() => mudarFoto(1), 5000); // Troca automática a cada 5s

function mudarFoto(direcao) {
    // Esconde a imagem atual
    imagens[indexAtual].classList.remove('active');

    // Calcula o próximo índice
    indexAtual += direcao;

    if (indexAtual >= imagens.length) indexAtual = 0;
    if (indexAtual < 0) indexAtual = imagens.length - 1;

    // Mostra a nova imagem
    imagens[indexAtual].classList.add('active');
}

function pausar() {
    clearInterval(sliderIntervalo);
    alert("Slider pausado. Clique em Próximo para retomar.");
}