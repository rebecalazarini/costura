function alternarAudio() {

    const video = document.getElementById("video-banner");
    const botao = document.getElementById("audioBtn");

    video.muted = !video.muted;

    if (video.muted) {
        botao.innerHTML = "🔇 Ativar som";
    } else {
        botao.innerHTML = "🔊 Desativar som";
    }

}