// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
    { text: "Ignórame to' lo que pueda'", time: 16 },
    { text: "Pero de ninguna manera", time: 19 },
    { text: "Podrás olvidarte de todo lo que hicimo' aquella luna llena", time: 22 },
    { text: "Mami, tú", time: 27 },
    { text: "No podrás olvidarte de mí", time: 29 },
    { text: "Por todo lo que sabes tú", time: 32 },
    { text: "Por todo lo que pienso en ti, yeah", time: 35 },
    { text: "Para nadie es un secreto que, que somo' el uno para el otro", time: 39 },
    { text: "Yo te paso todo el día pensando en ti, si no respondes, me vuelvo loco", time: 43 },
    { text: "Mami, nosotros peleamos por estupideces siempre, yeh", time: 48 },
    { text: "Al final nos arreglamos y seguimos con nuestra relación titulada", time: 52 },
    { text: "\"Amores Dementes\", nuestra historia crece", time: 57 },
    { text: "Tú eres loca, yo soy loco; ¿qué más quieres? ¿Qué más quiero yo?", time: 61 },
    { text: "Si contigo encontré el amor", time: 66 },
    { text: "Peleamos a veces pero somos dos", time: 69 },
    { text: "Loco, loco me la paso si no estás aquí", time: 72 },
    { text: "Si tú no estás, bebecita, yo no soy feliz", time: 76 },
    { text: "Ignórame to' lo que pueda'", time: 81 },
    { text: "Pero de ninguna manera", time: 84 },
    { text: "Podrás olvidarte de todo lo que hicimo' aquella luna llena", time: 87 },
    { text: "Mami, tú", time: 92 },
    { text: "No podrás olvidarte de mí", time: 94 },
    { text: "Por todo lo que sabes tú", time: 97 },
    { text: "Por todo lo que pienso en ti, ¿qué?", time: 100 },
    { text: "Eres la magia, luz que me calma", time: 104 },
    { text: "Tú ere' una diosa", time: 107 },
    { text: "Tú te vas y me haces falta", time: 110 },
    { text: "Cada momento contigo lo disfruto, no lo olvido", time: 114 },
    { text: "Por más que pasa el tiempo, girl", time: 118 },
    { text: "Tu amor es mi castigo, yeah", time: 121 },
    { text: "Yo no sé qué me pasa", time: 126 },
    { text: "Me vuelvo loco si te miro y no me abraza'", time: 128 },
    { text: "Mi cora está resentío si tú no me besa'", time: 132 },
    { text: "Es tan claro el ejemplo de que me haces falta, yeah, yeah, yeah", time: 136 },
    { text: "Yo no sé qué me pasa", time: 141 },
    { text: "Me vuelvo loco si te miro y no me abraza'", time: 143 },
    { text: "Mi cora está resentío si tú no me besa'", time: 147 },
    { text: "Es tan claro el ejemplo de que me haces falta girla, yeah", time: 150 },
    { text: "Uh", time: 156 },
    { text: "Yeh", time: 158 },
    { text: "Yeh-eh, eh, uh", time: 160 },
    { text: "Uh-oh-oh, oh-oh, oh", time: 163 },
    { text: "Ignórame to' lo que pueda'", time: 167 },
    { text: "Pero de ninguna manera", time: 170 },
    { text: "Podrás olvidarte de todo lo que hicimo' aquella luna llena", time: 173 },
    { text: "Mami, tú", time: 178 },
    { text: "No podrás olvidarte de mí", time: 180 },
    { text: "Por todo lo que sabes tú", time: 183 },
    { text: "Por todo lo que pienso en ti, yeah", time: 186 },
    { text: "Yeah, yeh", time: 190 },
    { text: "El sentimiento se hace grande cuando nunca se olvida", time: 193 },
    { text: "Beéle, yeah", time: 198 }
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
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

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