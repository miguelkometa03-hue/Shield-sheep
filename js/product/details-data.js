// Historia y ficha técnica por producto (precio, nombre y fotos salen del catálogo).
const DETALLES = [
    {
        id: 1,
        // ── HISTORIA CULTURAL (editable desde admin) ──
        historiaTitle:  "El Shin — La Llama que nunca se apaga",
        historiaTexto:  `<p>La letra Shin (שׁ) es una de las más sagradas del alefato hebreo. Grabada en las mezuzot de las puertas judías desde hace tres milenios, su forma —tres líneas que ascienden desde una base común— representa la llama trina de la fe: estudio, oración y buenas obras.</p>
<blockquote>"Shema Israel — Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno."</blockquote>
<p>Shield Sheep recuperó este símbolo no como adorno tipográfico sino como declaración. Usarla sobre el pecho es recordar que la identidad no es accidental: es elegida, cultivada, transmitida. Cada persona que viste esta camiseta lleva consigo siglos de resistencia cultural y espiritual.</p>
<p>En la tradición Cabalística, el Shin corresponde al elemento fuego y al número 300. Es la inicial de Shaddai (Todopoderoso) y de Shalom (Paz). Pocas letras concentran tanta densidad simbólica en una forma tan sencilla y poderosa.</p>`,
        simbolo:       "שׁ",
        simboloNombre: "Shin — Fuego eterno / 300",
        timeline: [
            { year: "~1200 a.C.", text: "Primeras inscripciones en el alfabeto proto-sinaítico." },
            { year: "  900 a.C.", text: "Incorporación al hebreo antiguo del Primer Templo." },
            { year: "  500 a.C.", text: "Fijación en los textos del Segundo Templo." },
            { year: "     Hoy",   text: "Reinterpretado por Shield Sheep como símbolo de fe viva." }
        ],
        specs: { material: "100% Algodón peinado", gramaje: "220 g/m²", tejido: "Jersey peinado", tecnica: "Serigrafía 4 tintas", colores: "4 tintas plastisol", corte: "Regular fit", cuello: "Redondo reforzado" }
    },
    {
        id: 2,
        historiaTitle:  "El Aleph — El sonido del silencio",
        historiaTexto:  `<p>El Aleph (א) es la primera letra del alfabeto hebreo y, paradójicamente, no produce sonido propio. Es el silencio que precede toda palabra, el punto cero desde donde emerge el lenguaje. Los maestros hasídicos enseñaron que Aleph es la letra con la cual Dios comenzó los Diez Mandamientos — y que ese sonido es tan sutil que sólo el corazón purificado puede escucharlo.</p>
<blockquote>"El Aleph lo contiene todo — cada letra, cada palabra, cada mundo posible."</blockquote>
<p>La decisión de imprimir el Aleph en oro sobre negro no es arbitraria. En la tradición cabalística, el oro representa lo divino inmutable y el negro representa el Ein Sof — lo infinito sin límite. La combinación evoca la chispa divina (nitzotz) encerrada en la materia.</p>
<p>Shield Sheep diseñó esta prenda para quienes entienden que la fe más profunda no grita — susurra. Que el origen de toda cosa es silencio, y que ese silencio es sagrado.</p>`,
        simbolo:       "א",
        simboloNombre: "Aleph — El origen de todo / 1",
        timeline: [
            { year: "~1500 a.C.", text: "Aleph nace del jeroglífico egipcio del buey (alpu)." },
            { year: "  800 a.C.", text: "Fijación en el alfabeto fenicio y luego hebreo." },
            { year: "S. II d.C.", text: "Los maestros tanaítas desarrollan su teología mística." },
            { year: "     Hoy",   text: "Shield Sheep lo lleva al streetwear contemporáneo." }
        ],
        specs: { material: "100% Algodón peinado", gramaje: "200 g/m²", tejido: "Jersey compact", tecnica: "Serigrafía dorada", colores: "1 tinta metálica", corte: "Regular fit", cuello: "Cuello en V reforzado" }
    },
    {
        id: 3,
        historiaTitle:  "El Magen David — Escudo y protección",
        historiaTexto:  `<p>La Estrella de David (מגן דוד, Magen David, literalmente "Escudo de David") es el símbolo más reconocible de la identidad judía, pero su historia es sorprendentemente compleja y tardía. Aunque asociada al Rey David, su uso generalizado como símbolo comunal no se consolidó hasta el siglo XVII en Praga, donde fue adoptada por la comunidad judía de la ciudad.</p>
<blockquote>"El escudo no es sólo protección — es identidad, es afirmación de que existimos y existiremos."</blockquote>
<p>La geometría del Magen David — dos triángulos entrelazados — ha sido interpretada de múltiples maneras: la unión del cielo y la tierra, los seis días de la creación, los seis lados del mundo (norte, sur, este, oeste, arriba, abajo) convergiendo en el centro que es Dios.</p>
<p>En esta hoodie, el Magen David está bordado en hilo metálico dorado sobre el pecho izquierdo — sobre el corazón. Un recordatorio de que la protección más verdadera viene de dentro.</p>`,
        simbolo:       "✡",
        simboloNombre: "Magen David — Escudo / Protección",
        timeline: [
            { year: "S. III d.C.", text: "Primeras apariciones decorativas en sinagogas." },
            { year: "     1354",   text: "La comunidad judía de Praga lo adopta como símbolo oficial." },
            { year: "     1897",   text: "El Congreso Sionista lo adopta como símbolo nacional." },
            { year: "     Hoy",   text: "Shield Sheep lo borda en cada hoodie como escudo vivo." }
        ],
        specs: { material: "80% Algodón / 20% Poliéster", gramaje: "320 g/m²", tejido: "French terry", tecnica: "Bordado metálico", colores: "Hilo dorado 100% metálico", corte: "Oversized", cuello: "Capucha doble capa" }
    },
    {
        id: 4,
        historiaTitle:  "La Kippah urbana — Fe en el horizonte",
        historiaTexto:  `<p>Cubrir la cabeza es uno de los actos más universales de reverencia religiosa. En la tradición hebrea, la kippah o yarmulke — la pequeña cubierta que llevan los hombres judíos — es un recordatorio constante de que hay algo más grande sobre nosotros. Shield Sheep reinterpreta ese gesto milenario en formato de gorra urbana.</p>
<blockquote>"Lo que llevas sobre la cabeza dice lo que llevas en el corazón."</blockquote>
<p>La gorra no es un accesorio neutro en nuestra cultura. Es declaración de pertenencia, de afiliación, de identidad. Al bordar el símbolo hebreo en el panel frontal, Shield Sheep transforma un artículo de streetwear en un acto de fe cotidiana — visible, orgullosa, sin disculpas.</p>`,
        simbolo:       "י",
        simboloNombre: "Yod — La mano de Dios / 10",
        timeline: [
            { year: "~800 a.C.", text: "Origen de la tradición de cubrir la cabeza en el Levítico." },
            { year: "S. XVI",    text: "La kippah se establece como práctica rabínica formal." },
            { year: "S. XXI",    text: "La gorra urbana como continuación secular de esa tradición." },
            { year: "    Hoy",   text: "Shield Sheep fusiona ambas tradiciones en una pieza única." }
        ],
        specs: { material: "100% Algodón", gramaje: "Estructurada 6 paneles", tejido: "Twill liso", tecnica: "Bordado computarizado", colores: "1 color dorado", corte: "Ajustable", cuello: "Cierre metálico dorado" }
    },
    {
        id: 5,
        historiaTitle:  "El Lamed — La enseñanza en movimiento",
        historiaTexto:  `<p>El Lamed (ל) es la letra más alta del alfabeto hebreo — su trazo asciende por encima de todas las demás como una vara que señala al cielo. En hebreo, lomed significa "aprender" y melamed, "maestro". Es la letra de la enseñanza, del movimiento intelectual y espiritual hacia lo más elevado.</p>
<blockquote>"En el movimiento del cuerpo también hay oración — cada paso puede ser una letra, cada carrera, una palabra."</blockquote>
<p>Los pantalones deportivos de Shield Sheep llevan el Lamed bordado en el muslo derecho — no como adorno sino como recordatorio: incluso en el movimiento más físico, podemos elevar nuestra intención. El deporte como práctica espiritual es una idea con raíces profundas en la tradición hebrea, donde el cuerpo sano era considerado prerrequisito para el alma sana.</p>`,
        simbolo:       "ל",
        simboloNombre: "Lamed — Enseñanza / 30",
        timeline: [
            { year: "~1200 a.C.", text: "Lamed aparece en las inscripciones más tempranas del hebreo." },
            { year: "S. I d.C.",  text: "Los rabinos lo asocian al aprendizaje y la sabiduría práctica." },
            { year: "  1800s",    text: "El movimiento Mussar recupera el cuerpo como sede del alma." },
            { year: "    Hoy",    text: "Shield Sheep lo lleva al deporte contemporáneo." }
        ],
        specs: { material: "65% Algodón / 35% Elastano", gramaje: "280 g/m²", tejido: "French terry stretch", tecnica: "Bordado computarizado", colores: "1 hilo dorado", corte: "Jogger fit", cuello: "Cinturilla elástica + cordón" }
    },
    {
        id: 6,
        historiaTitle:  "El Coat of Many Colors — La chaqueta como narración",
        historiaTexto:  `<p>En el libro del Génesis, la túnica de muchos colores de José (Ketonet Passim, כְּתֹנֶת פַּסִּים) no era solo una prenda — era una declaración de elección, distinción y destino. Fue a la vez el símbolo de su privilegio y la causa de su persecución, antes de convertirse en el signo de su redención.</p>
<blockquote>"Cada prenda que elegimos lleva una historia que aún no conocemos — somos parte de una narrativa mayor."</blockquote>
<p>La chaqueta personalizada de Shield Sheep es la apuesta más directa de la marca por esa tradición: cada cliente elige su símbolo, su combinación de colores, su talla. No hay dos iguales. Cada una es una ketonet passim contemporánea — única, personal, cargada de intención.</p>
<p>El diseño personalizable no es un recurso comercial: es una invitación filosófica. Que cada persona elija qué símbolo quiere llevar consigo es una forma de preguntarse: ¿qué es lo que creo? ¿con qué quiero ser identificado? ¿qué historia quiero contar?</p>`,
        simbolo:       "כ",
        simboloNombre: "Kaf — La palma / La búsqueda / 20",
        timeline: [
            { year: "~1700 a.C.", text: "La historia de José y su túnica en el Génesis." },
            { year: "S. XII",     text: "Las ropas de los sabios como símbolo de su rango espiritual." },
            { year: "S. XIX",     text: "La personalización textil como expresión de identidad moderna." },
            { year: "    Hoy",    text: "Shield Sheep la lleva al siglo XXI con cada encargo único." }
        ],
        specs: { material: "Exterior: 100% Poliéster técnico / Interior: Polar 200g", gramaje: "Exterior 120 g/m²", tejido: "Ripstop + polar", tecnica: "Bordado y serigrafía", colores: "Personalizable (hasta 5 colores)", corte: "Regular fit con capucha", cuello: "Cremallera YKK + capucha ajustable" }
    }
];
