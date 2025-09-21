// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
// var lyricsData = [
//   { text: "At the time", time: 15 },
//   { text: "The whisper of birds", time: 18 },
//   { text: "Lonely before the sun cried", time: 27 },
//   { text: "Fell from the sky", time: 32 },
//   { text: "Like water drops", time: 33 },
//   { text: "Where I'm now? I don't know why", time: 41 },
//   { text: "Nice butterflies in my hands", time: 47 },
//   { text: "Too much light for twilight", time: 54 },
//   { text: "In the mood for the flowers love", time: 59 },
//   { text: "That vision", time: 67 },
//   { text: "Really strong, blew my mind", time: 72 },
//   { text: "Silence Let me see what it was", time: 78 },
//   { text: "I only want to live in clouds", time: 83 },
//   { text: "Where I'm now? I don't know why", time: 91 },
//   { text: "Nice butterflies in my hands", time: 97 },
//   { text: "Too much light for twilight", time: 104 },
//   { text: "In the mood for the flowers love", time: 108 },
//   { text: "At the time", time: 144 },
//   { text: "The whisper of birds", time: 148 },
//   { text: "Lonely before the sun cried", time: 153 },
//   { text: "Fell from the sky", time: 158 },
//   { text: "Like water drops", time: 164 },
//   { text: "Where I'm now? I don't know why", time: 169 },
//   { text: "Nice butterflies in my hands", time: 176 },
//   { text: "Too much light for twilight", time: 183 },
//   { text: "In the mood for the flowers", time: 188 },
//   { text: "Love.", time: 140 },
// ];
var lyricsData = [
    { text: "Eu tenho tanto pra lhe falar", time: 11 },
    { text: "Mas com palavras não sei dizer", time: 17 },
    { text: "Como é grande o meu amor por você", time: 22 },
    { text: "E não há nada pra comparar", time: 33 },
    { text: "Para poder lhe explicar", time: 39 },
    { text: "Como é grande o meu amor por você", time: 45 },
    { text: "Nem mesmo o céu, nem as estrelas", time: 55 },
    { text: "Nem mesmo o mar e o infinito", time: 61 },
    { text: "Nada é maior que o meu amor", time: 67 },
    { text: "Nem mais bonito", time: 72 },
    { text: "Me desespero a procurar", time: 75 },
    { text: "Alguma forma de lhe falar", time: 83 },
    { text: "Como é grande o meu amor por você", time: 89 },
    { text: "Nunca se esqueça, nem um segundo", time: 99 },
    { text: "Que eu tenho o amor maior do mundo", time: 106 },
    { text: "Como é grande o meu amor por você", time: 111 },
    { text: "Nunca se esqueça, nem um segundo", time: 143 },
    { text: "Que eu tenho o amor maior do mundo", time: 150 },
    { text: "Como é grande o meu amor por você", time: 154 },
    { text: "Mas como é grande o meu amor por você", time: 163 },
];

// Animar las letras
function updateLyrics() {
    var time = Math.floor(audio.currentTime);
    var currentLine = lyricsData.find(
        (line) => time >= line.time && time < line.time + 6
    );

    if (currentLine) {
        // Calcula la opacidad basada en el tiempo en la línea actual
        var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
        var opacity = Math.min(
            1,
            (time - currentLine.time + 3) / fadeInDuration
        );

        // Aplica el efecto de aparición
        lyrics.style.opacity = opacity;
        lyrics.innerHTML = currentLine.text;
    } else {
        // Restablece la opacidad y el contenido si no hay una línea actual
        lyrics.style.opacity = 0;
        lyrics.innerHTML = "";
    }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
    var titulo = document.querySelector(".titulo");
    titulo.style.animation =
        "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
    setTimeout(function () {
        titulo.style.display = "none";
    }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);
