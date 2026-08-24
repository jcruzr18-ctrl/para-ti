// ======================================================
//                DEDICATORIA ESPECIAL
//                    script.js
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("🤍 Página cargada correctamente");


    // ==================================================
    //                    ESCENAS
    // ==================================================

    const portada = document.getElementById("portada");

    const escena1 = document.getElementById("escena1");
    const escena2 = document.getElementById("escena2");
    const escena3 = document.getElementById("escena3");
    const escena4 = document.getElementById("escena4");
    const escena5 = document.getElementById("escena5");
    const escena6 = document.getElementById("escena6");
    const escena7 = document.getElementById("escena7");
    const escena8 = document.getElementById("escena8");


    // ==================================================
    //                    BOTONES
    // ==================================================

    const btnComenzar =
        document.getElementById("btnComenzar");

    const btnSiguiente1 =
        document.getElementById("btnSiguiente1");

    const btnSiguiente2 =
        document.getElementById("btnSiguiente2");

    const btnSiguiente3 =
        document.getElementById("btnSiguiente3");

    const btnSiguiente4 =
        document.getElementById("btnSiguiente4");

    const btnSiguiente5 =
        document.getElementById("btnSiguiente5");

    const btnSiguiente6 =
        document.getElementById("btnSiguiente6");

    const btnSiguiente7 =
        document.getElementById("btnSiguiente7");


    // ==================================================
    //              CAMBIO DE ESCENAS
    // ==================================================

    let bloqueado = false;


    function cambiarEscena(actual, siguiente) {

        if (!actual || !siguiente || bloqueado) {
            return;
        }


        bloqueado = true;


        actual.classList.remove("activa");


        setTimeout(() => {

            siguiente.classList.add("activa");

        }, 450);


        setTimeout(() => {

            bloqueado = false;

        }, 950);

    }


    // ==================================================
    //                  NAVEGACIÓN
    // ==================================================

    btnComenzar?.addEventListener("click", () => {

        cambiarEscena(
            portada,
            escena1
        );

    });


    btnSiguiente1?.addEventListener("click", () => {

        cambiarEscena(
            escena1,
            escena2
        );

    });


    btnSiguiente2?.addEventListener("click", () => {

        cambiarEscena(
            escena2,
            escena3
        );

    });


    btnSiguiente3?.addEventListener("click", () => {

        cambiarEscena(
            escena3,
            escena4
        );

    });


    btnSiguiente4?.addEventListener("click", () => {

        cambiarEscena(
            escena4,
            escena5
        );

    });


    // ==================================================
    //                   TARJETAS
    // ==================================================

    const tarjetas =
        document.querySelectorAll(".tarjeta");


    const resultadoTarjetas =
        document.getElementById(
            "resultadoTarjetas"
        );


    let tarjetasAbiertas = 0;


    function abrirTarjeta(tarjeta) {

        if (
            tarjeta.classList.contains(
                "abierta"
            )
        ) {
            return;
        }


        tarjeta.classList.add(
            "abierta"
        );


        tarjetasAbiertas++;


        // Vibración suave en celular
        if ("vibrate" in navigator) {

            navigator.vibrate(25);

        }


        // Cuando abre las 4
        if (
            tarjetasAbiertas ===
            tarjetas.length
        ) {

            setTimeout(() => {

                resultadoTarjetas
                    ?.classList
                    .add("visible");

            }, 500);

        }

    }


    tarjetas.forEach((tarjeta) => {

        tarjeta.addEventListener(
            "click",
            () => {

                abrirTarjeta(
                    tarjeta
                );

            }
        );


        // También funciona con teclado
        tarjeta.addEventListener(
            "keydown",
            (evento) => {

                if (
                    evento.key === "Enter" ||
                    evento.key === " "
                ) {

                    evento.preventDefault();

                    abrirTarjeta(
                        tarjeta
                    );

                }

            }
        );

    });


    // ==================================================
    //                     MÚSICA
    // ==================================================

    const musica =
        document.getElementById(
            "musicaFondo"
        );


    const btnReproducir =
        document.getElementById(
            "btnReproducir"
        );


    const introMusica =
        document.getElementById(
            "introMusica"
        );


    const reproductor =
        document.getElementById(
            "reproductor"
        );


    const disco =
        document.getElementById(
            "disco"
        );


    const btnPlayPause =
        document.getElementById(
            "btnPlayPause"
        );


    const progreso =
        document.getElementById(
            "progreso"
        );


    const barraMusica =
        document.getElementById(
            "barraMusica"
        );


    const tiempoActual =
        document.getElementById(
            "tiempoActual"
        );


    const duracion =
        document.getElementById(
            "duracion"
        );


    // ==================================================
    //          TUS FOTOS Y VIDEOS AQUÍ
    // ==================================================

    /*
        Para agregar recuerdos solo tienes
        que agregar objetos dentro de esta lista.

        FOTO:

        {
            tipo: "foto",
            archivo: "./recuerdos/foto5.jpg",
            texto: "tu frase aquí ♡"
        }

        VIDEO:

        {
            tipo: "video",
            archivo: "./recuerdos/video3.mp4",
            texto: "tu frase aquí 🤍"
        }
    */


    const recuerdos = [

        {
            tipo: "foto",
            archivo: "./recuerdos/foto1.jpg",
            texto: "un pequeño recuerdo 🤍"
        },

        {
            tipo: "foto",
            archivo: "./recuerdos/foto2.jpg",
            texto: "algunos momentos simplemente quedan ♡"
        },

        {
            tipo: "video",
            archivo: "./recuerdos/video1.mp4",
            texto: "este definitivamente tenía que estar aquí 😌"
        },

        {
            tipo: "foto",
            archivo: "./recuerdos/foto3.jpg",
            texto: "otro momento que me gusta recordar"
        },

        {
            tipo: "video",
            archivo: "./recuerdos/video2.mp4",
            texto: "jajaja... este también 🤍"
        },

        {
            tipo: "foto",
            archivo: "./recuerdos/foto4.jpg",
            texto: "y todavía quedan recuerdos por crear..."
        }

    ];


    // ==================================================
    //               GALERÍA MULTIMEDIA
    // ==================================================

    const marcoRecuerdos =
        document.getElementById(
            "marcoRecuerdos"
        );


    const puntosRecuerdos =
        document.getElementById(
            "puntosRecuerdos"
        );


    const contadorRecuerdos =
        document.getElementById(
            "contadorRecuerdos"
        );


    const recuerdoAnterior =
        document.getElementById(
            "recuerdoAnterior"
        );


    const recuerdoSiguiente =
        document.getElementById(
            "recuerdoSiguiente"
        );


    let indiceRecuerdo = 0;

    let intervaloRecuerdos = null;

    let musicaPausadaPorVideo = false;


    // ==================================================
    //            CREAR FOTOS Y VIDEOS
    // ==================================================

    function crearRecuerdos() {

        if (
            !marcoRecuerdos ||
            !puntosRecuerdos
        ) {
            return;
        }


        recuerdos.forEach(
            (recuerdo, indice) => {

                // ======================================
                //              SLIDE
                // ======================================

                const slide =
                    document.createElement(
                        "div"
                    );


                slide.classList.add(
                    "recuerdo-slide"
                );


                slide.dataset.indice =
                    indice;


                if (indice === 0) {

                    slide.classList.add(
                        "activo"
                    );

                }


                // ======================================
                //               FOTO
                // ======================================

                if (
                    recuerdo.tipo ===
                    "foto"
                ) {

                    const imagen =
                        document.createElement(
                            "img"
                        );


                    imagen.src =
                        recuerdo.archivo;


                    imagen.alt =
                        `Recuerdo ${indice + 1}`;


                    imagen.loading =
                        "lazy";


                    slide.appendChild(
                        imagen
                    );

                }


                // ======================================
                //               VIDEO
                // ======================================

                else if (
                    recuerdo.tipo ===
                    "video"
                ) {

                    const video =
                        document.createElement(
                            "video"
                        );


                    video.src =
                        recuerdo.archivo;


                    video.classList.add(
                        "video-recuerdo"
                    );


                    video.muted = true;

                    video.playsInline = true;

                    video.preload =
                        "metadata";


                    slide.appendChild(
                        video
                    );


                    // ==================================
                    //            BOTÓN PLAY
                    // ==================================

                    const centroVideo =
                        document.createElement(
                            "div"
                        );


                    centroVideo.classList.add(
                        "centro-video"
                    );


                    const btnPlay =
                        document.createElement(
                            "button"
                        );


                    btnPlay.classList.add(
                        "btn-video-play"
                    );


                    btnPlay.textContent =
                        "▶";


                    btnPlay.setAttribute(
                        "aria-label",
                        "Reproducir video"
                    );


                    btnPlay.addEventListener(
                        "click",
                        async (evento) => {

                            evento.stopPropagation();


                            if (
                                video.paused
                            ) {

                                try {

                                    await video.play();

                                }

                                catch (error) {

                                    console.log(
                                        error
                                    );

                                }

                            }

                            else {

                                video.pause();

                            }

                        }
                    );


                    centroVideo.appendChild(
                        btnPlay
                    );


                    slide.appendChild(
                        centroVideo
                    );


                    // ==================================
                    //          BOTÓN SONIDO
                    // ==================================

                    const btnSonido =
                        document.createElement(
                            "button"
                        );


                    btnSonido.classList.add(
                        "btn-sonido-video"
                    );


                    btnSonido.textContent =
                        "Escuchar video 🔊";


                    btnSonido.addEventListener(
                        "click",
                        async (evento) => {

                            evento.stopPropagation();


                            // ==========================
                            // ACTIVAR SONIDO
                            // ==========================

                            if (video.muted) {

                                video.muted =
                                    false;


                                btnSonido.textContent =
                                    "Quitar sonido 🔇";


                                // Pausar canción
                                if (
                                    musica &&
                                    !musica.paused
                                ) {

                                    musicaPausadaPorVideo =
                                        true;


                                    musica.pause();

                                }


                                try {

                                    await video.play();

                                }

                                catch (error) {

                                    console.log(
                                        error
                                    );

                                }

                            }


                            // ==========================
                            // QUITAR SONIDO
                            // ==========================

                            else {

                                video.muted =
                                    true;


                                btnSonido.textContent =
                                    "Escuchar video 🔊";


                                // Reanudar canción
                                if (
                                    musicaPausadaPorVideo &&
                                    musica
                                ) {

                                    try {

                                        await musica.play();

                                    }

                                    catch (error) {

                                        console.log(
                                            error
                                        );

                                    }


                                    musicaPausadaPorVideo =
                                        false;

                                }

                            }

                        }
                    );


                    slide.appendChild(
                        btnSonido
                    );


                    // ==================================
                    //         VIDEO REPRODUCE
                    // ==================================

                    video.addEventListener(
                        "play",
                        () => {

                            btnPlay.classList.add(
                                "oculto"
                            );


                            detenerCarrusel();

                        }
                    );


                    // ==================================
                    //           VIDEO PAUSA
                    // ==================================

                    video.addEventListener(
                        "pause",
                        () => {

                            btnPlay.classList.remove(
                                "oculto"
                            );

                        }
                    );


                    // ==================================
                    //           VIDEO TERMINÓ
                    // ==================================

                    video.addEventListener(
                        "ended",
                        async () => {

                            btnPlay.classList.remove(
                                "oculto"
                            );


                            video.muted =
                                true;


                            btnSonido.textContent =
                                "Escuchar video 🔊";


                            // Volver a la música
                            if (
                                musicaPausadaPorVideo &&
                                musica
                            ) {

                                try {

                                    await musica.play();

                                }

                                catch (error) {

                                    console.log(
                                        error
                                    );

                                }


                                musicaPausadaPorVideo =
                                    false;

                            }


                            siguienteRecuerdo();

                        }
                    );

                }


                // ======================================
                //              TEXTO
                // ======================================

                const texto =
                    document.createElement(
                        "div"
                    );


                texto.classList.add(
                    "texto-recuerdo"
                );


                texto.textContent =
                    recuerdo.texto;


                slide.appendChild(
                    texto
                );


                // Insertar antes de las flechas
                const flechaIzquierda =
                    marcoRecuerdos.querySelector(
                        ".flecha-izquierda"
                    );


                marcoRecuerdos.insertBefore(
                    slide,
                    flechaIzquierda
                );


                // ======================================
                //               PUNTO
                // ======================================

                const punto =
                    document.createElement(
                        "span"
                    );


                punto.classList.add(
                    "punto-recuerdo"
                );


                if (indice === 0) {

                    punto.classList.add(
                        "activo"
                    );

                }


                punto.addEventListener(
                    "click",
                    async () => {

                        await mostrarRecuerdo(
                            indice
                        );


                        reiniciarCarrusel();

                    }
                );


                puntosRecuerdos.appendChild(
                    punto
                );

            }
        );


        actualizarContador();

    }


    // ==================================================
    //                DETENER VIDEOS
    // ==================================================

    async function detenerVideos() {

        const videos =
            document.querySelectorAll(
                ".video-recuerdo"
            );


        videos.forEach(
            (video) => {

                video.pause();

                try {

                    video.currentTime = 0;

                }

                catch (error) {
                    // Algunos navegadores pueden
                    // no permitirlo antes de cargar.
                }


                video.muted = true;

            }
        );


        document
            .querySelectorAll(
                ".btn-sonido-video"
            )
            .forEach(
                (boton) => {

                    boton.textContent =
                        "Escuchar video 🔊";

                }
            );


        // Si la canción se pausó por un video,
        // vuelve a reproducirse.

        if (
            musicaPausadaPorVideo &&
            musica
        ) {

            try {

                await musica.play();

            }

            catch (error) {

                console.log(
                    error
                );

            }


            musicaPausadaPorVideo =
                false;

        }

    }


    // ==================================================
    //              MOSTRAR RECUERDO
    // ==================================================

    async function mostrarRecuerdo(indice) {

        if (
            recuerdos.length === 0
        ) {
            return;
        }


        await detenerVideos();


        // Pasar del final al comienzo
        if (
            indice >=
            recuerdos.length
        ) {

            indiceRecuerdo = 0;

        }


        // Pasar del comienzo al final
        else if (
            indice < 0
        ) {

            indiceRecuerdo =
                recuerdos.length - 1;

        }


        else {

            indiceRecuerdo =
                indice;

        }


        const slides =
            document.querySelectorAll(
                ".recuerdo-slide"
            );


        const puntos =
            document.querySelectorAll(
                ".punto-recuerdo"
            );


        slides.forEach(
            (slide, i) => {

                slide.classList.toggle(
                    "activo",
                    i === indiceRecuerdo
                );

            }
        );


        puntos.forEach(
            (punto, i) => {

                punto.classList.toggle(
                    "activo",
                    i === indiceRecuerdo
                );

            }
        );


        actualizarContador();


        const recuerdoActual =
            recuerdos[indiceRecuerdo];


        // ==============================================
        //       SI ES VIDEO → AUTOPLAY SILENCIADO
        // ==============================================

        if (
            recuerdoActual.tipo ===
            "video"
        ) {

            detenerCarrusel();


            const slideActivo =
                slides[indiceRecuerdo];


            const video =
                slideActivo
                    ?.querySelector(
                        "video"
                    );


            if (video) {

                video.muted =
                    true;


                try {

                    await video.play();

                }

                catch (error) {

                    console.log(
                        "Autoplay de video bloqueado."
                    );

                }

            }

        }

    }


    // ==================================================
    //                   CONTADOR
    // ==================================================

    function actualizarContador() {

        if (!contadorRecuerdos) {
            return;
        }


        if (
            recuerdos.length === 0
        ) {

            contadorRecuerdos.textContent =
                "0 / 0";

            return;

        }


        contadorRecuerdos.textContent =

            `${indiceRecuerdo + 1} / ${recuerdos.length}`;

    }


    // ==================================================
    //              SIGUIENTE RECUERDO
    // ==================================================

    async function siguienteRecuerdo() {

        await mostrarRecuerdo(
            indiceRecuerdo + 1
        );


        setTimeout(() => {

            if (
                recuerdos[
                    indiceRecuerdo
                ]?.tipo ===
                "foto"
            ) {

                iniciarCarrusel();

            }

        }, 300);

    }


    // ==================================================
    //               RECUERDO ANTERIOR
    // ==================================================

    async function anteriorRecuerdo() {

        await mostrarRecuerdo(
            indiceRecuerdo - 1
        );


        setTimeout(() => {

            if (
                recuerdos[
                    indiceRecuerdo
                ]?.tipo ===
                "foto"
            ) {

                iniciarCarrusel();

            }

        }, 300);

    }


    // ==================================================
    //              CARRUSEL AUTOMÁTICO
    // ==================================================

    function iniciarCarrusel() {

        detenerCarrusel();


        if (
            recuerdos.length <= 1
        ) {
            return;
        }


        // Solo las fotos pasan automáticamente.
        // Los videos esperan hasta terminar.

        intervaloRecuerdos =
            setInterval(
                () => {

                    const actual =
                        recuerdos[
                            indiceRecuerdo
                        ];


                    if (
                        actual?.tipo ===
                        "foto"
                    ) {

                        siguienteRecuerdo();

                    }

                },
                4500
            );

    }


    // ==================================================
    //               DETENER CARRUSEL
    // ==================================================

    function detenerCarrusel() {

        if (
            intervaloRecuerdos
        ) {

            clearInterval(
                intervaloRecuerdos
            );


            intervaloRecuerdos =
                null;

        }

    }


    // ==================================================
    //              REINICIAR CARRUSEL
    // ==================================================

    function reiniciarCarrusel() {

        detenerCarrusel();


        if (
            recuerdos[
                indiceRecuerdo
            ]?.tipo ===
            "foto"
        ) {

            iniciarCarrusel();

        }

    }


    // Flecha siguiente
    recuerdoSiguiente
        ?.addEventListener(
            "click",
            async () => {

                await siguienteRecuerdo();

            }
        );


    // Flecha anterior
    recuerdoAnterior
        ?.addEventListener(
            "click",
            async () => {

                await anteriorRecuerdo();

            }
        );


    // Crear galería al cargar
    crearRecuerdos();


    // ==================================================
    //               REPRODUCIR MÚSICA
    // ==================================================

    btnReproducir
        ?.addEventListener(
            "click",
            async () => {

                if (!musica) {

                    alert(
                        "No encontré el archivo de música."
                    );

                    return;

                }


                try {

                    await musica.play();


                    disco
                        ?.classList
                        .add(
                            "reproduciendo"
                        );


                    introMusica
                        ?.classList
                        .add(
                            "oculta"
                        );


                    setTimeout(
                        async () => {

                            if (
                                introMusica
                            ) {

                                introMusica.style.display =
                                    "none";

                            }


                            reproductor
                                ?.classList
                                .add(
                                    "visible"
                                );


                            indiceRecuerdo = 0;


                            await mostrarRecuerdo(
                                0
                            );


                            if (
                                recuerdos[0]
                                    ?.tipo ===
                                "foto"
                            ) {

                                iniciarCarrusel();

                            }

                        },
                        600
                    );

                }

                catch (error) {

                    console.error(
                        "Error al reproducir música:",
                        error
                    );


                    alert(
                        "No pude iniciar la canción. Revisa que exista musica/cancion.mp3"
                    );

                }

            }
        );


    // ==================================================
    //                 PLAY / PAUSE
    // ==================================================

    btnPlayPause
        ?.addEventListener(
            "click",
            async () => {

                if (!musica) {
                    return;
                }


                if (
                    musica.paused
                ) {

                    try {

                        await musica.play();

                    }

                    catch (error) {

                        console.log(
                            error
                        );

                    }

                }

                else {

                    musica.pause();

                }

            }
        );


    // Música reproduciéndose
    musica?.addEventListener(
        "play",
        () => {

            disco
                ?.classList
                .add(
                    "reproduciendo"
                );


            if (btnPlayPause) {

                btnPlayPause.textContent =
                    "❚❚";

            }

        }
    );


    // Música pausada
    musica?.addEventListener(
        "pause",
        () => {

            disco
                ?.classList
                .remove(
                    "reproduciendo"
                );


            if (btnPlayPause) {

                btnPlayPause.textContent =
                    "▶";

            }

        }
    );


    // ==================================================
    //              FORMATEAR TIEMPO
    // ==================================================

    function formatoTiempo(segundos) {

        if (
            !Number.isFinite(
                segundos
            )
        ) {

            return "0:00";

        }


        const minutos =
            Math.floor(
                segundos / 60
            );


        const segundosRestantes =
            Math.floor(
                segundos % 60
            );


        return (

            minutos +
            ":" +
            segundosRestantes
                .toString()
                .padStart(
                    2,
                    "0"
                )

        );

    }


    // ==================================================
    //               DURACIÓN MÚSICA
    // ==================================================

    musica
        ?.addEventListener(
            "loadedmetadata",
            () => {

                if (
                    duracion
                ) {

                    duracion.textContent =
                        formatoTiempo(
                            musica.duration
                        );

                }

            }
        );


    // ==================================================
    //            ACTUALIZAR PROGRESO
    // ==================================================

    musica
        ?.addEventListener(
            "timeupdate",
            () => {

                if (
                    !musica.duration
                ) {
                    return;
                }


                const porcentaje =

                    (
                        musica.currentTime /
                        musica.duration
                    )

                    * 100;


                if (
                    progreso
                ) {

                    progreso.style.width =
                        `${porcentaje}%`;

                }


                if (
                    tiempoActual
                ) {

                    tiempoActual.textContent =
                        formatoTiempo(
                            musica.currentTime
                        );

                }

            }
        );


    // ==================================================
    //         CAMBIAR POSICIÓN DE LA CANCIÓN
    // ==================================================

    barraMusica
        ?.addEventListener(
            "click",
            (evento) => {

                if (
                    !musica ||
                    !musica.duration
                ) {
                    return;
                }


                const rect =
                    barraMusica
                        .getBoundingClientRect();


                const posicion =
                    evento.clientX -
                    rect.left;


                const porcentaje =
                    posicion /
                    rect.width;


                musica.currentTime =

                    porcentaje *
                    musica.duration;

            }
        );


    // ==================================================
    //             GALERÍA → FRASES
    // ==================================================

    btnSiguiente5
        ?.addEventListener(
            "click",
            async () => {

                await detenerVideos();

                detenerCarrusel();


                cambiarEscena(
                    escena5,
                    escena6
                );


                setTimeout(
                    () => {

                        iniciarMensajes();

                    },
                    1000
                );

            }
        );


    // ==================================================
    //               FRASES AUTOMÁTICAS
    // ==================================================

    const frases =
        document.querySelectorAll(
            ".frase-musical"
        );


    const indicadoresFrases =
        document.querySelectorAll(
            ".indicador-frase"
        );


    let indiceFrase = 0;

    let intervaloFrases = null;

    let mensajesIniciados =
        false;


    function mostrarFrase(indice) {

        frases.forEach(
            (frase, i) => {

                frase.classList.toggle(
                    "activa-frase",
                    i === indice
                );

            }
        );


        indicadoresFrases.forEach(
            (indicador, i) => {

                indicador.classList.toggle(
                    "activo",
                    i === indice
                );

            }
        );

    }


    function iniciarMensajes() {

        if (
            mensajesIniciados ||
            frases.length === 0
        ) {
            return;
        }


        mensajesIniciados =
            true;


        indiceFrase = 0;


        mostrarFrase(
            indiceFrase
        );


        intervaloFrases =
            setInterval(
                () => {

                    indiceFrase++;


                    if (
                        indiceFrase <
                        frases.length
                    ) {

                        mostrarFrase(
                            indiceFrase
                        );

                    }

                    else {

                        clearInterval(
                            intervaloFrases
                        );


                        intervaloFrases =
                            null;


                        setTimeout(
                            () => {

                                btnSiguiente6
                                    ?.classList
                                    .add(
                                        "visible"
                                    );

                            },
                            1000
                        );

                    }

                },
                4700
            );

    }


    // ==================================================
    //                 FRASES → CARTA
    // ==================================================

    btnSiguiente6
        ?.addEventListener(
            "click",
            () => {

                cambiarEscena(
                    escena6,
                    escena7
                );

            }
        );


    // ==================================================
    //                      CARTA
    // ==================================================

    const btnAbrirCarta =
        document.getElementById(
            "btnAbrirCarta"
        );


    const sobre =
        document.getElementById(
            "sobre"
        );


    const introCarta =
        document.getElementById(
            "introCarta"
        );


    const cartaAbierta =
        document.getElementById(
            "cartaAbierta"
        );


    const parrafosCarta =
        document.querySelectorAll(
            ".parrafo-carta, .frase-carta-final, .firma-carta"
        );


    let cartaYaAbierta =
        false;


    function abrirCarta() {

        if (
            cartaYaAbierta
        ) {
            return;
        }


        cartaYaAbierta =
            true;


        if (
            "vibrate" in navigator
        ) {

            navigator.vibrate(30);

        }


        sobre
            ?.classList
            .add(
                "abierto"
            );


        setTimeout(
            () => {

                introCarta
                    ?.classList
                    .add(
                        "oculta"
                    );

            },
            900
        );


        setTimeout(
            () => {

                if (
                    introCarta
                ) {

                    introCarta.style.display =
                        "none";

                }


                cartaAbierta
                    ?.classList
                    .add(
                        "visible"
                    );


                mostrarParrafosCarta();

            },
            1500
        );

    }


    btnAbrirCarta
        ?.addEventListener(
            "click",
            abrirCarta
        );


    sobre
        ?.addEventListener(
            "click",
            abrirCarta
        );


    // ==================================================
    //          MOSTRAR CARTA PÁRRAFO A PÁRRAFO
    // ==================================================

    function mostrarParrafosCarta() {

        parrafosCarta.forEach(
            (parrafo, indice) => {

                setTimeout(
                    () => {

                        parrafo.classList.add(
                            "pc-visible"
                        );

                    },
                    indice * 1300
                );

            }
        );


        const tiempoTotal =

            parrafosCarta.length *
            1300;


        setTimeout(
            () => {

                btnSiguiente7
                    ?.classList
                    .add(
                        "visible"
                    );

            },
            tiempoTotal + 700
        );

    }


    // ==================================================
    //                    CARTA → FINAL
    // ==================================================

    btnSiguiente7
        ?.addEventListener(
            "click",
            () => {

                cambiarEscena(
                    escena7,
                    escena8
                );

            }
        );


    // ==================================================
    //                   ESCENA FINAL
    // ==================================================

    const granCorazon =
        document.getElementById(
            "granCorazon"
        );


    const introFinal =
        document.getElementById(
            "introFinal"
        );


    const mensajeFinal =
        document.getElementById(
            "mensajeFinal"
        );


    const lluviaCorazones =
        document.getElementById(
            "lluviaCorazones"
        );


    const btnVolverInicio =
        document.getElementById(
            "btnVolverInicio"
        );


    const btnMusicaFinal =
        document.getElementById(
            "btnMusicaFinal"
        );


    const elementosFinales =
        document.querySelectorAll(
            ".tf-1, .tf-2, .tf-3, .tf-4, .tf-5, .tf-6"
        );


    let finalAbierto =
        false;


    // ==================================================
    //             LLUVIA DE CORAZONES
    // ==================================================

    function crearLluviaCorazones() {

        if (
            !lluviaCorazones
        ) {
            return;
        }


        for (
            let i = 0;
            i < 30;
            i++
        ) {

            const corazon =
                document.createElement(
                    "span"
                );


            corazon.classList.add(
                "corazon-lluvia"
            );


            corazon.textContent =

                Math.random() >
                0.5

                    ? "♡"
                    : "♥";


            corazon.style.left =

                `${Math.random() * 100}%`;


            corazon.style.fontSize =

                `${
                    Math.random() *
                    25 +
                    15
                }px`;


            corazon.style.setProperty(

                "--duracion",

                `${
                    Math.random() *
                    3 +
                    4
                }s`

            );


            corazon.style.setProperty(

                "--rotacion",

                `${
                    Math.random() *
                    180 -
                    90
                }deg`

            );


            corazon.style.animationDelay =

                `${
                    Math.random() *
                    1.5
                }s`;


            lluviaCorazones.appendChild(
                corazon
            );


            // Eliminar después
            setTimeout(
                () => {

                    corazon.remove();

                },
                8500
            );

        }

    }


    // ==================================================
    //               ABRIR MENSAJE FINAL
    // ==================================================

    function abrirFinal() {

        if (
            finalAbierto
        ) {
            return;
        }


        finalAbierto =
            true;


        // Vibración
        if (
            "vibrate" in navigator
        ) {

            navigator.vibrate(
                [30, 40, 30]
            );

        }


        // Corazones
        crearLluviaCorazones();


        // Desaparece introducción
        introFinal
            ?.classList
            .add(
                "oculta"
            );


        setTimeout(
            () => {

                if (
                    introFinal
                ) {

                    introFinal.style.display =
                        "none";

                }


                mensajeFinal
                    ?.classList
                    .add(
                        "visible"
                    );


                // Mostrar textos uno por uno

                elementosFinales.forEach(
                    (
                        elemento,
                        indice
                    ) => {

                        setTimeout(
                            () => {

                                elemento.classList.add(
                                    "final-visible"
                                );

                            },
                            700 +
                            (
                                indice *
                                850
                            )
                        );

                    }
                );

            },
            800
        );

    }


    granCorazon
        ?.addEventListener(
            "click",
            abrirFinal
        );


    // ==================================================
    //          MÚSICA EN LA PANTALLA FINAL
    // ==================================================

    btnMusicaFinal
        ?.addEventListener(
            "click",
            async () => {

                if (!musica) {
                    return;
                }


                if (
                    musica.paused
                ) {

                    try {

                        await musica.play();


                        btnMusicaFinal.textContent =
                            "Pausar música ♪";

                    }

                    catch (error) {

                        console.log(
                            error
                        );

                    }

                }

                else {

                    musica.pause();


                    btnMusicaFinal.textContent =
                        "Seguir escuchando ♫";

                }

            }
        );


    // ==================================================
    //               REINICIAR EXPERIENCIA
    // ==================================================

    async function reiniciarExperiencia() {

        // ==============================================
        //                 MÚSICA
        // ==============================================

        if (musica) {

            musica.pause();

            musica.currentTime = 0;

        }


        if (btnPlayPause) {

            btnPlayPause.textContent =
                "❚❚";

        }


        disco
            ?.classList
            .remove(
                "reproduciendo"
            );


        if (progreso) {

            progreso.style.width =
                "0%";

        }


        if (tiempoActual) {

            tiempoActual.textContent =
                "0:00";

        }


        musicaPausadaPorVideo =
            false;


        // ==============================================
        //             GALERÍA / VIDEOS
        // ==============================================

        await detenerVideos();

        detenerCarrusel();


        indiceRecuerdo =
            0;


        const slides =
            document.querySelectorAll(
                ".recuerdo-slide"
            );


        const puntos =
            document.querySelectorAll(
                ".punto-recuerdo"
            );


        slides.forEach(
            (slide, indice) => {

                slide.classList.toggle(
                    "activo",
                    indice === 0
                );

            }
        );


        puntos.forEach(
            (punto, indice) => {

                punto.classList.toggle(
                    "activo",
                    indice === 0
                );

            }
        );


        actualizarContador();


        // ==============================================
        //               INTRO MÚSICA
        // ==============================================

        if (
            introMusica
        ) {

            introMusica.style.display =
                "";

        }


        introMusica
            ?.classList
            .remove(
                "oculta"
            );


        reproductor
            ?.classList
            .remove(
                "visible"
            );


        // ==============================================
        //                  TARJETAS
        // ==============================================

        tarjetas.forEach(
            (tarjeta) => {

                tarjeta.classList.remove(
                    "abierta"
                );

            }
        );


        tarjetasAbiertas =
            0;


        resultadoTarjetas
            ?.classList
            .remove(
                "visible"
            );


        // ==============================================
        //                   FRASES
        // ==============================================

        if (
            intervaloFrases
        ) {

            clearInterval(
                intervaloFrases
            );

            intervaloFrases =
                null;

        }


        mensajesIniciados =
            false;


        indiceFrase =
            0;


        frases.forEach(
            (frase, indice) => {

                frase.classList.toggle(
                    "activa-frase",
                    indice === 0
                );

            }
        );


        indicadoresFrases.forEach(
            (indicador, indice) => {

                indicador.classList.toggle(
                    "activo",
                    indice === 0
                );

            }
        );


        btnSiguiente6
            ?.classList
            .remove(
                "visible"
            );


        // ==============================================
        //                   CARTA
        // ==============================================

        cartaYaAbierta =
            false;


        sobre
            ?.classList
            .remove(
                "abierto"
            );


        if (
            introCarta
        ) {

            introCarta.style.display =
                "";

        }


        introCarta
            ?.classList
            .remove(
                "oculta"
            );


        cartaAbierta
            ?.classList
            .remove(
                "visible"
            );


        parrafosCarta.forEach(
            (elemento) => {

                elemento.classList.remove(
                    "pc-visible"
                );

            }
        );


        btnSiguiente7
            ?.classList
            .remove(
                "visible"
            );


        // ==============================================
        //                   FINAL
        // ==============================================

        finalAbierto =
            false;


        if (
            introFinal
        ) {

            introFinal.style.display =
                "";

        }


        introFinal
            ?.classList
            .remove(
                "oculta"
            );


        mensajeFinal
            ?.classList
            .remove(
                "visible"
            );


        elementosFinales.forEach(
            (elemento) => {

                elemento.classList.remove(
                    "final-visible"
                );

            }
        );


        if (
            lluviaCorazones
        ) {

            lluviaCorazones.innerHTML =
                "";

        }


        if (
            btnMusicaFinal
        ) {

            btnMusicaFinal.textContent =
                "Pausar música ♪";

        }


        // ==============================================
        //                VOLVER PORTADA
        // ==============================================

        const todasEscenas =
            document.querySelectorAll(
                ".escena"
            );


        todasEscenas.forEach(
            (escena) => {

                escena.classList.remove(
                    "activa"
                );

            }
        );


        setTimeout(
            () => {

                portada
                    ?.classList
                    .add(
                        "activa"
                    );

            },
            450
        );

    }


    btnVolverInicio
        ?.addEventListener(
            "click",
            reiniciarExperiencia
        );


    // ==================================================
    //              EFECTO DE BOTONES
    // ==================================================

    /*
        Lo dejamos al final porque para este momento
        JavaScript ya creó también los botones de video.
    */

    const todosLosBotones =
        document.querySelectorAll(
            "button"
        );


    todosLosBotones.forEach(
        (boton) => {

            boton.addEventListener(
                "click",
                () => {

                    boton.classList.add(
                        "boton-presionado"
                    );


                    setTimeout(
                        () => {

                            boton.classList.remove(
                                "boton-presionado"
                            );

                        },
                        180
                    );

                }
            );

        }
    );


    // ==================================================
    //               DETECTAR CELULAR
    // ==================================================

    function detectarPantalla() {

        if (
            window.innerWidth <=
            600
        ) {

            document.body.classList.add(
                "modo-celular"
            );

            document.body.classList.remove(
                "modo-escritorio"
            );

        }

        else {

            document.body.classList.add(
                "modo-escritorio"
            );

            document.body.classList.remove(
                "modo-celular"
            );

        }

    }


    detectarPantalla();


    window.addEventListener(
        "resize",
        detectarPantalla
    );


    // ==================================================
    //                    TODO LISTO
    // ==================================================

    console.log(
        "🤍 Sitio listo"
    );

    console.log(
        `📷🎥 ${recuerdos.length} recuerdos cargados`
    );

    console.log(
        "🎵 Música lista"
    );

    console.log(
        "💌 Carta lista"
    );

    console.log(
        "♡ Final listo"
    );

});