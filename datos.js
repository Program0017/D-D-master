// ============================================
// DUNGEONSLAYERS - BASE DE DATOS DEL MANUAL
// Version 3.5 - Christian Kennig
// ============================================

const DUNGEONSLAYERS = {
    // ============================================
    // RAZAS
    // ============================================
    razas: {
        elfo: {
            nombre: "Elfo",
            cualidadesRaciales: [
                "Pies ligeros (Sigilo y similares +1)",
                "Ver de noche",
                "Inmortal (no envejece despues de adulto y solo muere a la fuerza)"
            ],
            bonoRaza: {
                opciones: ["reflejos", "destreza", "aura"],
                cantidad: 1
            },
            restricciones: []
        },
        humano: {
            nombre: "Humano",
            cualidadesRaciales: [
                "1 punto de talento adicional"
            ],
            bonoRaza: {
                opciones: ["fuerza", "resistencia", "reflejos", "destreza", "razon", "aura"],
                cantidad: 1
            },
            restricciones: [],
            talentoExtra: true
        },
        enano: {
            nombre: "Enano",
            cualidadesRaciales: [
                "Vista oscura",
                "Longevo (solo muestra vejez despues de adulto)"
            ],
            bonoRaza: {
                opciones: ["fuerza", "resistencia", "destreza"],
                cantidad: 1
            },
            restricciones: ["espadon", "arcoLargo"] // No pueden usar armas a dos manos grandes
        }
    },

    // ============================================
    // CLASES
    // ============================================
    clases: {
        guerrero: {
            nombre: "Guerrero",
            descripcion: "Experto en combate cuerpo a cuerpo",
            bonoClase: {
                opciones: ["fuerza", "resistencia"],
                cantidad: 1
            },
            armaduras: ["tela", "cuero", "cotaMallas", "placas"],
            costosAprendizaje: {
                fuerza: 2,
                resistencia: 2,
                reflejos: 3,
                destreza: 3,
                razon: 3,
                aura: 3,
                pg: 1 // +3 PG por punto
            },
            pgPorPunto: 3,
            subtipos: null
        },
        explorador: {
            nombre: "Explorador",
            descripcion: "Agil y versatil, experto en distancia",
            bonoClase: {
                opciones: ["reflejos", "destreza"],
                cantidad: 1
            },
            armaduras: ["tela", "cuero", "cotaMallas"], // No placas
            costosAprendizaje: {
                fuerza: 3,
                resistencia: 3,
                reflejos: 2,
                destreza: 2,
                razon: 3,
                aura: 3,
                pg: 1 // +2 PG por punto
            },
            pgPorPunto: 2,
            subtipos: null
        },
        hechicero: {
            nombre: "Hechicero",
            descripcion: "Usuario de magia",
            bonoClase: {
                opciones: ["razon", "aura"],
                cantidad: 1
            },
            armaduras: ["tela"], // Solo tela, sanadores tambien cuero
            costosAprendizaje: {
                fuerza: 3,
                resistencia: 3,
                reflejos: 3,
                destreza: 3,
                razon: 2,
                aura: 2,
                pg: 1 // +1 PG por punto
            },
            pgPorPunto: 1,
            subtipos: {
                brujo: {
                    nombre: "Brujo",
                    descripcion: "Magia oscura y destructiva",
                    armaduras: ["tela"]
                },
                sanador: {
                    nombre: "Sanador",
                    descripcion: "Magia curativa y protectora",
                    armaduras: ["tela", "cuero"]
                },
                mago: {
                    nombre: "Mago",
                    descripcion: "Magia arcana y elemental",
                    armaduras: ["tela"]
                }
            }
        }
    },

    // ============================================
    // TABLA DE EXPERIENCIA
    // ============================================
    tablaExperiencia: [
        { nivel: 1, pe: 0 },
        { nivel: 2, pe: 50 },
        { nivel: 3, pe: 100 },
        { nivel: 4, pe: 200 },
        { nivel: 5, pe: 300 },
        { nivel: 6, pe: 500 },
        { nivel: 7, pe: 700 },
        { nivel: 8, pe: 1100 },
        { nivel: 9, pe: 1500 },
        { nivel: 10, pe: 2100 },
        { nivel: 11, pe: 2700 },
        { nivel: 12, pe: 3500 },
        { nivel: 13, pe: 4300 },
        { nivel: 14, pe: 5300 },
        { nivel: 15, pe: 6300 },
        { nivel: 16, pe: 7600 },
        { nivel: 17, pe: 8900 },
        { nivel: 18, pe: 10500 },
        { nivel: 19, pe: 12100 },
        { nivel: 20, pe: 14000 }
    ],

    // ============================================
    // TALENTOS
    // ============================================
    talentos: {
        acrobata: {
            nombre: "Acrobata",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 3, explorador: 1, hechicero: 3 },
            efecto: "Bono +1 en chequeos de escalada y gimnasia por rango"
        },
        entrenadoConArmadura: {
            nombre: "Entrenado con Armadura",
            rangos: 5,
            costo: 2,
            prerrequisitos: { guerrero: 4, explorador: 8 },
            efecto: "Reduce penalizador de velocidad de armadura en 0.5m por rango"
        },
        espadero: {
            nombre: "Espadero",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 4, explorador: 8, hechicero: 8 },
            efecto: "Bono +1 a Ataque de Mele por rango"
        },
        ataqueBrutal: {
            nombre: "Ataque Brutal",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 4, explorador: 8 },
            efecto: "Suma Fisico a Ataque de Mele por un turno, 1 vez por batalla por rango"
        },
        pausa: {
            nombre: "Pausa",
            rangos: 5,
            costo: 2,
            prerrequisitos: { hechicero: 4 },
            efecto: "Reduce tiempo de pausa de hechizos (minimo 0) por rango"
        },
        oficio: {
            nombre: "Oficio",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 1, explorador: 1, hechicero: 1 },
            efecto: "Entrenado en un oficio (+1) por rango"
        },
        tiroMortal: {
            nombre: "Tiro Mortal",
            rangos: 3,
            costo: 2,
            prerrequisitos: { explorador: 4 },
            efecto: "Suma Agilidad a Ataque de Distancia por un turno, 1 vez por batalla por rango"
        },
        educacion: {
            nombre: "Educacion",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 1, explorador: 1, hechicero: 1 },
            efecto: "Bono +1 en chequeos de conocimientos o acertijos por rango"
        },
        familiar: {
            nombre: "Familiar",
            rangos: 3,
            costo: 1,
            prerrequisitos: { explorador: 9, hechicero: 5 },
            efecto: "Gana un companero animal por rango"
        },
        rapido: {
            nombre: "Rapido",
            rangos: 5,
            costo: 2,
            prerrequisitos: { guerrero: 6, explorador: 2, hechicero: 4 },
            efecto: "Velocidad +0.5m por rango"
        },
        reflejosRapidos: {
            nombre: "Reflejos Rapidos",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 2, hechicero: 2 },
            efecto: "Bono +2 a iniciativa por rango"
        },
        piromante: {
            nombre: "Piromante",
            rangos: 3,
            costo: 2,
            prerrequisitos: { brujo: 2, sanador: 10, mago: 4 },
            efecto: "+1 en chequeos de hechizos de fuego por rango"
        },
        suerteDelHeroe: {
            nombre: "Suerte del Heroe",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 10, explorador: 10, hechicero: 10 },
            efecto: "Puede repetir un chequeo por rango cada 24 horas"
        },
        cazador: {
            nombre: "Cazador",
            rangos: 4,
            costo: 1,
            prerrequisitos: { guerrero: 5, explorador: 1, hechicero: 9 },
            efecto: "Bono +1 en rastreo, caza y orientacion. Encuentra comida para 1 persona/rango/dia"
        },
        afortunado: {
            nombre: "Afortunado",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 2, hechicero: 2 },
            efecto: "Ignora un fallo critico por rango cada 24 horas"
        },
        tirador: {
            nombre: "Tirador",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 8, explorador: 4, hechicero: 8 },
            efecto: "Bono +1 a Ataques de Distancia y Hechizos Dirigidos por rango"
        },
        parar: {
            nombre: "Parar",
            rangos: 5,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 6, hechicero: 10 },
            efecto: "Defensa +1 por rango"
        },
        percepcion: {
            nombre: "Percepcion",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 1, explorador: 1, hechicero: 1 },
            efecto: "Bono +1 en chequeos de percepcion por rango"
        },
        protector: {
            nombre: "Protector",
            rangos: 3,
            costo: 2,
            prerrequisitos: { brujo: 10, sanador: 2, mago: 6 },
            efecto: "+1 en hechizos de curacion y proteccion por rango"
        },
        devastador: {
            nombre: "Devastador",
            rangos: 3,
            costo: 2,
            prerrequisitos: { hechicero: 6 },
            efecto: "+1 en hechizos de dano por rango"
        },
        regeneracion: {
            nombre: "Regeneracion",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 1, explorador: 1, hechicero: 1 },
            efecto: "Regenera 1 punto de Fisico perdido al morir por rango"
        },
        reaprender: {
            nombre: "Reaprender",
            rangos: 5,
            costo: 1,
            prerrequisitos: { hechicero: 1 },
            efecto: "Puede olvidar y reemplazar hechizos de nivel total igual al nivel actual"
        },
        sinverguenza: {
            nombre: "Sinverguenza",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 1, explorador: 1, hechicero: 1 },
            efecto: "Bono +1 en engano, negociacion y debate por rango"
        },
        golpeAsesino: {
            nombre: "Golpe Asesino",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 6, hechicero: 10 },
            efecto: "Reduce Defensa del enemigo en 1 por rango en Mele"
        },
        cambiaHechizos: {
            nombre: "Cambia Hechizos",
            rangos: 5,
            costo: 2,
            prerrequisitos: { hechicero: 2 },
            efecto: "+1 en chequeos de cambio de hechizos por rango"
        },
        fuerzaMagica: {
            nombre: "Fuerza Magica",
            rangos: 3,
            costo: 2,
            prerrequisitos: { hechicero: 4 },
            efecto: "Suma Mente a Hechiceria o Hechizos Dirigidos, 1 vez por batalla por rango"
        },
        inquebrantable: {
            nombre: "Inquebrantable",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 4, hechicero: 10 },
            efecto: "Aguanta 3 puntos de dano adicional antes de caer inconsciente por rango"
        },
        sigilo: {
            nombre: "Sigilo",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 9, explorador: 1, hechicero: 5 },
            efecto: "Bono +1 en chequeos de sigilo por rango"
        },
        aCubierto: {
            nombre: "A Cubierto!",
            rangos: 3,
            costo: 2,
            prerrequisitos: { guerrero: 8, explorador: 6, hechicero: 10 },
            efecto: "Bono +1 a chequeos de esquivar por rango"
        },
        ladron: {
            nombre: "Ladron",
            rangos: 5,
            costo: 1,
            prerrequisitos: { guerrero: 9, explorador: 1, hechicero: 7 },
            efecto: "+1 en trampas, vaciar bolsillos y abrir cerrojos por rango"
        },
        duroComoHierro: {
            nombre: "Duro como Hierro",
            rangos: 5,
            costo: 2,
            prerrequisitos: { guerrero: 2, explorador: 2, hechicero: 2 },
            efecto: "+2 PG por rango"
        },
        maestroEnArmas: {
            nombre: "Maestro en Armas",
            rangos: 5,
            costo: 2,
            prerrequisitos: { guerrero: 6, explorador: 10 },
            efecto: "+1 ataque y -1 Defensa enemigo con un tipo de arma por rango"
        }
    },

    // ============================================
    // HECHIZOS
    // ============================================
    hechizos: {
        flechaDeOscuridad: {
            nombre: "Flecha de oscuridad",
            tipo: "D",
            bm: 2,
            niveles: { brujo: 2, sanador: null, mago: 6 },
            alcance: "RAx10m",
            pausa: 0,
            efecto: "Hechizo de combate, criaturas de luz -2 en Defensa",
            precio: 75
        },
        flechaDeLuz: {
            nombre: "Flecha de luz",
            tipo: "D",
            bm: 2,
            niveles: { brujo: null, sanador: 2, mago: 5 },
            alcance: "RAx5m",
            pausa: 1,
            efecto: "Hechizo de combate, criaturas de oscuridad -2 en Defensa",
            precio: 45
        },
        desterrar: {
            nombre: "Desterrar",
            tipo: "D",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 14, sanador: 8, mago: 18 },
            alcance: "r=RAx2m",
            pausa: 100,
            efecto: "Destruye no muertos/demonios iguales a medio nivel del lanzador",
            precio: 255
        },
        bendecir: {
            nombre: "Bendecir",
            tipo: "N",
            bm: 0,
            niveles: { brujo: null, sanador: 2, mago: null },
            alcance: "RAx2m",
            pausa: "1 dia",
            efecto: "Bono +1 a aliados al alcance en todos los chequeos por RA horas",
            precio: 90
        },
        destelloCegador: {
            nombre: "Destello cegador",
            tipo: "D",
            bm: "-(AGI+AU)/2",
            niveles: { brujo: null, sanador: 1, mago: 5 },
            alcance: "RAx5m",
            pausa: 5,
            efecto: "Objetivo (sin Defensa) cegado por el chequeo en turnos",
            precio: 10
        },
        hervirSangre: {
            nombre: "Hervir sangre",
            tipo: "D",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 13, sanador: null, mago: 17 },
            alcance: "RAx10m",
            pausa: "1 dia",
            efecto: "Dano magico desde el interior = chequeo x2",
            precio: 1580
        },
        calmarAnimales: {
            nombre: "Calmar animales",
            tipo: "N",
            bm: "-(MEN+RA)/2",
            niveles: { brujo: null, sanador: 1, mago: 7 },
            alcance: "r=RAx5m",
            pausa: 0,
            efecto: "Calma animales sin control hasta nivel del lanzador por RA horas",
            precio: 10
        },
        rayoEnCadena: {
            nombre: "Rayo en cadena",
            tipo: "D",
            bm: 3,
            niveles: { brujo: 10, sanador: 15, mago: 10 },
            alcance: "RAx5m",
            pausa: 5,
            efecto: "Dano hasta (RA)m alrededor del objetivo (armadura de metal: sin Defensa)",
            precio: 460
        },
        limpiar: {
            nombre: "Limpiar",
            tipo: "N",
            bm: 0,
            niveles: { brujo: null, sanador: 3, mago: 7 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Quita la suciedad a objetos, comida, personas y ropa",
            precio: 80
        },
        control: {
            nombre: "Control",
            tipo: "N",
            bm: "-(MEN+AU)/2",
            niveles: { brujo: 4, sanador: null, mago: 8 },
            alcance: "r=RAx2m",
            pausa: 10,
            efecto: "El lanzador controla un numero de no muertos igual a su nivel",
            precio: 205
        },
        crearComida: {
            nombre: "Crear comida",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 12, sanador: 2, mago: 7 },
            alcance: "RAx1m",
            pausa: "1 dia",
            efecto: "Crea una racion diaria de comida para personas igual al nivel del lanzador",
            precio: 90
        },
        crearAguaBendita: {
            nombre: "Crear agua bendita",
            tipo: "N",
            bm: 0,
            niveles: { brujo: null, sanador: 1, mago: null },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "Crea unidades de agua bendita (24h) iguales al chequeo (=dano)",
            precio: 10
        },
        exorcismo: {
            nombre: "Exorcismo",
            tipo: "N",
            bm: "-(MEN+AU)/2",
            niveles: { brujo: null, sanador: 1, mago: null },
            alcance: "r=RAx2m",
            pausa: 10,
            efecto: "Expulsa demonios/no muertos iguales a nivel/2 por RA minutos",
            precio: 10
        },
        bolaDeFuego: {
            nombre: "Bola de fuego",
            tipo: "D",
            bm: 3,
            niveles: { brujo: 10, sanador: null, mago: 10 },
            alcance: "RAx10m",
            pausa: 10,
            efecto: "Dano hasta (RA)m alrededor del objetivo (sin Defensa)",
            precio: 460
        },
        lanzaDeFuego: {
            nombre: "Lanza de fuego",
            tipo: "D",
            bm: 2,
            niveles: { brujo: 5, sanador: null, mago: 5 },
            alcance: "RAx10m",
            pausa: 0,
            efecto: "Version mas poderosa del rayo de fuego",
            precio: 210
        },
        rayoDeFuego: {
            nombre: "Rayo de fuego",
            tipo: "D",
            bm: 1,
            niveles: { brujo: 1, sanador: null, mago: 1 },
            alcance: "RAx5m",
            pausa: 0,
            efecto: "Tipico hechizo de combate, dano igual al chequeo",
            precio: 10
        },
        vuelo: {
            nombre: "Vuelo",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 10, sanador: 20, mago: 10 },
            alcance: "Toque",
            pausa: 100,
            efecto: "Objetivo vuela por turnos iguales al chequeo (Velocidad: RAx2m/tn)",
            precio: 460
        },
        formaGaseosa: {
            nombre: "Forma gaseosa",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 15, sanador: 15, mago: 15 },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "Objetivo y equipo se vuelven gaseosos por chequeo max. en turnos",
            precio: 1000
        },
        curacionMayor: {
            nombre: "Curacion mayor",
            tipo: "N",
            bm: 0,
            niveles: { brujo: null, sanador: 10, mago: null },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "Cura todas las heridas y recupera los pg al maximo (no resucita)",
            precio: 650
        },
        alto: {
            nombre: "Alto!",
            tipo: "D",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 6, sanador: 1, mago: 6 },
            alcance: "RAx5m",
            pausa: 10,
            efecto: "El objetivo no puede mover por RA turnos; dano rompe el hechizo",
            precio: 10
        },
        manosSanadoras: {
            nombre: "Manos sanadoras",
            tipo: "N",
            bm: 1,
            niveles: { brujo: null, sanador: 1, mago: null },
            alcance: "Toque",
            pausa: 0,
            efecto: "Este toque curativo repone pg iguales al chequeo",
            precio: 10
        },
        luzSanadora: {
            nombre: "Luz sanadora",
            tipo: "D",
            bm: 2,
            niveles: { brujo: null, sanador: 4, mago: null },
            alcance: "RAx2m",
            pausa: 2,
            efecto: "Un haz de luz repone pg iguales al chequeo",
            precio: 115
        },
        fuegoInfernal: {
            nombre: "Fuego infernal",
            tipo: "D",
            bm: 5,
            niveles: { brujo: 15, sanador: null, mago: 15 },
            alcance: "RAx10m",
            pausa: "1 dia",
            efecto: "Dano hasta (RA)m alrededor del objetivo (sin Defensa) por RA turnos",
            precio: 1420
        },
        identificarMagia: {
            nombre: "Identificar magia",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 1, sanador: 5, mago: 1 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Revela magia, su fuente y funciones (incluye objetos magicos)",
            precio: 10
        },
        invisibilidad: {
            nombre: "Invisibilidad",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 12, sanador: 20, mago: 12 },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "El objetivo es totalmente invisible por chequeo minutos o hasta atacar",
            precio: 1120
        },
        lanzaDeOscuridad: {
            nombre: "Lanza de oscuridad",
            tipo: "D",
            bm: 5,
            niveles: { brujo: 10, sanador: null, mago: 15 },
            alcance: "RAx10m",
            pausa: 0,
            efecto: "Hechizo de combate, -2 a criaturas de luz en su chequeo de Defensa",
            precio: 595
        },
        levitacion: {
            nombre: "Levitacion",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 5, sanador: 7, mago: 5 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Objetivo levita verticalmente por chequeo turnos (Velocidad: RA m/tn)",
            precio: 210
        },
        luz: {
            nombre: "Luz",
            tipo: "N",
            bm: 5,
            niveles: { brujo: 5, sanador: 1, mago: 1 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Una luz como llama envuelve al objetivo por el chequeo en turnos",
            precio: 10
        },
        rayo: {
            nombre: "Rayo",
            tipo: "D",
            bm: 3,
            niveles: { brujo: 7, sanador: 10, mago: 7 },
            alcance: "RAx10m",
            pausa: 1,
            efecto: "Objetivo impactado por un rayo (sin Defensa con armadura metalica)",
            precio: 310
        },
        escalaMagica: {
            nombre: "Escala magica",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 4, sanador: 8, mago: 4 },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "Llama una escala (largo RA x nivel m), mientras el lanzador se concentre",
            precio: 320
        },
        cerrojoMagico: {
            nombre: "Cerrojo magico",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 1, sanador: 3, mago: 1 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Aumenta chequeos de Abrir cerrojo en chequeo por chequeo hasta abrir",
            precio: 10
        },
        escudoMagico: {
            nombre: "Escudo magico",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 8, sanador: 4, mago: 8 },
            alcance: "Toque",
            pausa: 100,
            efecto: "El chequeo se suma a la Defensa del objetivo por RAx2 turnos",
            precio: 115
        },
        pasoMagico: {
            nombre: "Paso magico",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 6, sanador: 10, mago: 6 },
            alcance: "Toque",
            pausa: 10,
            efecto: "Objetivo voluntario puede teleportarse hasta chequeo x2 en metros",
            precio: 260
        },
        armaMagica: {
            nombre: "Arma magica",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 1, sanador: 1, mago: 2 },
            alcance: "Toque",
            pausa: 0,
            efecto: "El arma objetivo hace dano magico (BA+1) por RA turnos",
            precio: 10
        },
        abrir: {
            nombre: "Abrir",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 1, sanador: 2, mago: 1 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Abre un cerrojo sin danarlo, 1 lanzamiento por cerrojo",
            precio: 10
        },
        proteccion: {
            nombre: "Proteccion",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 4, sanador: 1, mago: 4 },
            alcance: "RAx2m",
            pausa: 0,
            efecto: "El chequeo se suma a la Defensa del objetivo hasta su turno siguiente",
            precio: 10
        },
        proteccionContraVeneno: {
            nombre: "Proteccion contra veneno",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 8, sanador: 1, mago: 8 },
            alcance: "Toque",
            pausa: 0,
            efecto: "Sube Defensa contra veneno en el nivel del lanzador por RA horas",
            precio: 10
        },
        burbujaProtectora: {
            nombre: "Burbuja protectora",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 8, sanador: 4, mago: 8 },
            alcance: "r=RA m",
            pausa: 100,
            efecto: "Protege de proyectiles normales por el chequeo en turnos",
            precio: 115
        },
        conchaProtectora: {
            nombre: "Concha protectora",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 12, sanador: 8, mago: 12 },
            alcance: "r=RA m",
            pausa: "d20 dias",
            efecto: "Concha impenetrable (solo desde fuera), dura mientras lanzador se concentre",
            precio: 765
        },
        alzarEsqueletos: {
            nombre: "Alzar esqueletos",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 6, sanador: null, mago: null },
            alcance: "r=RAx5m",
            pausa: "1 dia",
            efecto: "Alza un esqueleto (no controlado) por nivel del lanzador",
            precio: 670
        },
        alzarZombies: {
            nombre: "Alzar zombies",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 8, sanador: null, mago: null },
            alcance: "r=RAx5m",
            pausa: "1 dia",
            efecto: "Alza un zombie (no controlado) por nivel del lanzador",
            precio: 930
        },
        quitarVeneno: {
            nombre: "Quitar veneno",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 12, sanador: 3, mago: 12 },
            alcance: "Toque",
            pausa: 10,
            efecto: "Neutraliza veneno de inmediato",
            precio: 80
        },
        resurreccion: {
            nombre: "Resurreccion",
            tipo: "N",
            bm: 0,
            niveles: { brujo: null, sanador: 10, mago: null },
            alcance: "Toque",
            pausa: "d20 dias",
            efecto: "Resucita (si no ha muerto hace mas de d20 dias); no cura; FIS -1",
            precio: 975
        },
        dormir: {
            nombre: "Dormir",
            tipo: "N",
            bm: "-(FIS+RA)/2",
            niveles: { brujo: 5, sanador: 2, mago: 5 },
            alcance: "r=RAx2m",
            pausa: 10,
            efecto: "Duerme un numero de enemigos igual al nivel del lanzador (sin Defensa)",
            precio: 45
        },
        ralentizar: {
            nombre: "Ralentizar",
            tipo: "N",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 8, sanador: 3, mago: 8 },
            alcance: "r=RAx5m",
            pausa: 10,
            efecto: "Reduce a la mitad el movimiento de enemigos iguales a nivel/2",
            precio: 80
        },
        ataqueDeEstornudos: {
            nombre: "Ataque de estornudos",
            tipo: "D",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 7, sanador: 3, mago: 5 },
            alcance: "RAx5m",
            pausa: 10,
            efecto: "Objetivo sufre ataque de estornudos por RA turnos; pierde acciones",
            precio: 80
        },
        invocarDemonio: {
            nombre: "Invocar demonio",
            tipo: "N",
            bm: "-(FIS+AU)/2",
            niveles: { brujo: 10, sanador: null, mago: 16 },
            alcance: "r=RA m",
            pausa: "1 dia",
            efecto: "Cumple (RA) mandatos, pero ataca si el chequeo fue un fallo, dura 1 dia",
            precio: 1190
        },
        teleportar: {
            nombre: "Teleportar",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 10, sanador: 20, mago: 10 },
            alcance: "Toque",
            pausa: "1 dia",
            efecto: "Teleporta lanzador + RA aliados a localizacion conocida",
            precio: 920
        },
        terror: {
            nombre: "Terror",
            tipo: "N",
            bm: "-(MEN+RA)/2",
            niveles: { brujo: 7, sanador: 5, mago: 9 },
            alcance: "r=RAx5m",
            pausa: "1 dia",
            efecto: "Humanoides hasta el nivel del lanzador huyen por RA minutos",
            precio: 300
        },
        caminarEnElAgua: {
            nombre: "Caminar en el agua",
            tipo: "N",
            bm: 0,
            niveles: { brujo: 9, sanador: 5, mago: 9 },
            alcance: "Toque",
            pausa: 0,
            efecto: "El objetivo puede caminar sobre el agua por el chequeo turnos",
            precio: 150
        }
    },

    // ============================================
    // EQUIPO - ARMAS
    // ============================================
    armas: {
        hacha: {
            nombre: "Hacha",
            ba: 1,
            notas: "",
            precio: 6,
            tipo: "mele",
            dosManosEnano: false
        },
        hachaDeBatalla: {
            nombre: "Hacha de batalla",
            ba: 3,
            notas: "Iniciativa -2",
            precio: 7,
            tipo: "mele",
            dosManos: true,
            iniciativa: -2
        },
        arcoCorto: {
            nombre: "Arco corto",
            ba: 1,
            notas: "Iniciativa +1",
            precio: 6,
            tipo: "distancia",
            dosManos: true,
            iniciativa: 1,
            seRompe: "cuerda con fallo critico"
        },
        arcoLargo: {
            nombre: "Arco largo",
            ba: 2,
            notas: "Iniciativa +1",
            precio: 10,
            tipo: "distancia",
            dosManos: true,
            iniciativa: 1,
            seRompe: "cuerda con fallo critico",
            restriccionEnano: true
        },
        garrote: {
            nombre: "Garrote",
            ba: 1,
            notas: "Se rompe con fallo critico",
            precio: 0.2, // 2PP
            tipo: "mele",
            seRompe: true
        },
        ballestaLigera: {
            nombre: "Ballesta ligera",
            ba: 2,
            notas: "Iniciativa -2",
            precio: 8,
            tipo: "distancia",
            dosManos: true,
            iniciativa: -2,
            seRompe: "cuerda con fallo critico"
        },
        ballestaPesada: {
            nombre: "Ballesta pesada",
            ba: 3,
            notas: "Iniciativa -4, Defensa Enemigo -2",
            precio: 15,
            tipo: "distancia",
            dosManos: true,
            iniciativa: -4,
            defensaEnemigo: -2,
            seRompe: "cuerda con fallo critico"
        },
        daga: {
            nombre: "Daga",
            ba: 0,
            notas: "Iniciativa +1",
            precio: 2,
            tipo: "mele",
            iniciativa: 1
        },
        martillo: {
            nombre: "Martillo",
            ba: 1,
            notas: "Defensa Enemigo -1",
            precio: 7,
            tipo: "mele",
            defensaEnemigo: -1
        },
        maza: {
            nombre: "Maza",
            ba: 1,
            notas: "Defensa Enemigo -1",
            precio: 7,
            tipo: "mele",
            defensaEnemigo: -1
        },
        baculo: {
            nombre: "Baculo",
            ba: 1,
            notas: "Hechizos Dirigidos +1, se rompe con fallo critico",
            precio: 0.5, // 5PP
            tipo: "mele",
            dosManos: true,
            hechizosDir: 1,
            seRompe: true
        },
        honda: {
            nombre: "Honda",
            ba: 0,
            notas: "",
            precio: 0.5, // 5PP
            tipo: "distancia"
        },
        lanza: {
            nombre: "Lanza",
            ba: 1,
            notas: "Puede usarse en Mele y a distancia, se rompe con fallo critico",
            precio: 1,
            tipo: "ambos",
            seRompe: true
        },
        espadaCorta: {
            nombre: "Espada corta",
            ba: 1,
            notas: "Valores aplicables a cimitarras",
            precio: 6,
            tipo: "mele"
        },
        espadaLarga: {
            nombre: "Espada larga",
            ba: 2,
            notas: "Valores aplicables a bracamantes",
            precio: 7,
            tipo: "mele"
        },
        espadaAncha: {
            nombre: "Espada ancha",
            ba: 1,
            notas: "Defensa Enemigo -2",
            precio: 8,
            tipo: "mele",
            defensaEnemigo: -2
        },
        dagaArrojadiza: {
            nombre: "Daga arrojadiza",
            ba: 0,
            notas: "Tambien puede usarse en Mele",
            precio: 2,
            tipo: "ambos"
        },
        espadon: {
            nombre: "Espadon",
            ba: 3,
            notas: "Iniciativa -2, Defensa Enemigo -4",
            precio: 10,
            tipo: "mele",
            dosManos: true,
            iniciativa: -2,
            defensaEnemigo: -4,
            restriccionEnano: true
        }
    },

    // ============================================
    // EQUIPO - ARMADURAS
    // ============================================
    armaduras: {
        cotaDeMallas: {
            nombre: "Cota de mallas",
            va: 2,
            notas: "Velocidad -0.5m",
            precio: 10,
            velocidad: -0.5,
            tipo: "cotaMallas"
        },
        grebasBrazalesCuero: {
            nombre: "Grebas/brazales de cuero",
            va: 1,
            notas: "En brazos y piernas",
            precio: 4,
            tipo: "cuero",
            slot: "extremidades"
        },
        justilloDeCuero: {
            nombre: "Justillo de cuero",
            va: 1,
            notas: "",
            precio: 4,
            tipo: "cuero",
            slot: "torso"
        },
        brazalesDePlacas: {
            nombre: "Brazales de placas",
            va: 1,
            notas: "Velocidad -0.5m",
            precio: 7,
            velocidad: -0.5,
            tipo: "placas",
            slot: "brazos"
        },
        armaduraDePlacas: {
            nombre: "Armadura de placas",
            va: 3,
            notas: "Velocidad -1m",
            precio: 50,
            velocidad: -1,
            tipo: "placas",
            slot: "torso"
        },
        grebasDePlacas: {
            nombre: "Grebas de placas",
            va: 1,
            notas: "Velocidad -0.5m",
            precio: 8,
            velocidad: -0.5,
            tipo: "placas",
            slot: "piernas"
        },
        cascoDePlacas: {
            nombre: "Casco de placas",
            va: 1,
            notas: "Iniciativa -1",
            precio: 6,
            iniciativa: -1,
            tipo: "placas",
            slot: "cabeza"
        },
        tunica: {
            nombre: "Tunica",
            va: 0,
            notas: "",
            precio: 1,
            tipo: "tela",
            slot: "torso"
        },
        tunicaBordada: {
            nombre: "Tunica bordada de runas",
            va: 0,
            notas: "Aura +1",
            precio: 8,
            tipo: "tela",
            slot: "torso",
            aura: 1
        },
        escudoMadera: {
            nombre: "Escudo de madera",
            va: 1,
            notas: "Se rompe con fallo critico de Defensa",
            precio: 1,
            tipo: "escudo",
            seRompe: true
        },
        escudoAcero: {
            nombre: "Escudo de acero",
            va: 1,
            notas: "Velocidad -0.5m",
            precio: 8,
            velocidad: -0.5,
            tipo: "escudo"
        },
        escudoTorre: {
            nombre: "Escudo torre",
            va: 2,
            notas: "Velocidad -1m",
            precio: 15,
            velocidad: -1,
            tipo: "escudo"
        }
    },

    // ============================================
    // EQUIPO - OTROS
    // ============================================
    equipoGeneral: {
        enViaje: [
            { nombre: "Carreta", precio: 30 },
            { nombre: "Brujula", precio: 15 },
            { nombre: "Canoa (2 hombres)", precio: 20 },
            { nombre: "Garfio de escalada", precio: 1 },
            { nombre: "Carpa (2 hombres)", precio: 5 },
            { nombre: "Manta gruesa de viaje", precio: 0.5 },
            { nombre: "Pellejo de agua (5 litros)", precio: 0.5 },
            { nombre: "Utensilios de escritura", precio: 2 }
        ],
        mercader: [
            { nombre: "Manta", precio: 0.1 },
            { nombre: "Racion diaria (3 comidas)", precio: 0.1 },
            { nombre: "Hierbas curativas (chequeo 10)", precio: 1 },
            { nombre: "Olla/sarten", precio: 0.5 },
            { nombre: "Cuerda (10m)", precio: 0.5 },
            { nombre: "Saco", precio: 0.8 },
            { nombre: "Pasta de arma (d20 Tn BA+1)", precio: 0.5 }
        ],
        iluminacion: [
            { nombre: "Linterna ojo de buey", precio: 1 },
            { nombre: "Vela", precio: 0.02 },
            { nombre: "Yesca y pedernal", precio: 0.05 },
            { nombre: "Linterna", precio: 0.5 },
            { nombre: "Aceite de linterna (arde por 4h)", precio: 0.05 },
            { nombre: "Antorcha (arde por 2h)", precio: 0.01 }
        ],
        taberna: [
            { nombre: "Compania", precio: 0.5 },
            { nombre: "Banquete para una persona", precio: 0.2 },
            { nombre: "Jarra de vino", precio: 0.02 },
            { nombre: "Jarra de cerveza", precio: 0.01 },
            { nombre: "Comida regular", precio: 0.03 },
            { nombre: "Habitacion por la noche", precio: 0.05 },
            { nombre: "Lugar en el establo", precio: 0.01 }
        ],
        templo: [
            { nombre: "Vendajes (curan 1 PG)", precio: 0.5, nota: "Pueden vendarse PG iguales a FIS por dia" },
            { nombre: "Curacion mayor (hechizo)", precio: 100, nota: "Si el PJ es desconocido/evitado" },
            { nombre: "Pocion de curacion (d20 PG)", precio: 10 },
            { nombre: "Hechizo curativo (por PG)", precio: 0.1, nota: "Si el PJ es desconocido/evitado" },
            { nombre: "Agua bendita", precio: 0.5, nota: "Dana demonios/no muertos (chequeo d20)" },
            { nombre: "Pendiente con simbolo sagrado", precio: 1 },
            { nombre: "Resurreccion (hechizo)", precio: 500, nota: "Si el PJ es desconocido/evitado" }
        ],
        criminal: [
            { nombre: "Palanca (como arma BA +1)", precio: 8 },
            { nombre: "Ganzuas (para abrir cerrojos)", precio: 4 },
            { nombre: "Mascara", precio: 0.05 }
        ],
        serviciosMagicos: [
            { nombre: "Identificar objeto magico", precio: 5 }
        ],
        animales: [
            { nombre: "Caballo", precio: 50 },
            { nombre: "Pequeno (pollo, perro, gato)", precio: 2 },
            { nombre: "Caballo de guerra", precio: 500 },
            { nombre: "De faena (mula, vaca, cerdo)", precio: 20 }
        ]
    },

    // ============================================
    // BESTIARIO
    // ============================================
    bestiario: {
        oso: {
            nombre: "Oso",
            fisico: 12, agilidad: 8, mente: 0,
            fuerza: 3, reflejos: 4, razon: 0,
            resistencia: 3, destreza: 0, aura: 0,
            ataqueMele: 15, ataqueMeleNotas: "Defensa enemiga -2",
            esquivar: 10, esquivarNotas: "12 - 2 tamano",
            defensa: 15,
            puntosGolpe: 50,
            pe: 100,
            habilidades: [],
            tipo: "bestia"
        },
        jabali: {
            nombre: "Jabali",
            fisico: 10, agilidad: 4, mente: 0,
            fuerza: 1, reflejos: 2, razon: 0,
            resistencia: 4, destreza: 0, aura: 0,
            ataqueMele: 13, ataqueMeleNotas: "11 + 2 Colmillos",
            esquivar: 6,
            defensa: 16, defensaNotas: "14 + 2 pellejo duro",
            puntosGolpe: 24,
            pe: 49,
            habilidades: [],
            tipo: "bestia"
        },
        enredaderaMortal: {
            nombre: "Enredadera Mortal",
            fisico: 6, agilidad: 8, mente: 0,
            fuerza: 3, reflejos: 0, razon: 0,
            resistencia: 0, destreza: 4, aura: 0,
            ataqueMele: 11, ataqueMeleNotas: "9 + 2 Enredadera mortal",
            defensa: 6,
            puntosGolpe: 16,
            pe: 40,
            habilidades: [],
            tipo: "planta"
        },
        demonioMenor: {
            nombre: "Demonio Menor",
            fisico: 8, agilidad: 8, mente: 8,
            fuerza: 2, reflejos: 2, razon: 2,
            resistencia: 2, destreza: 2, aura: 2,
            ataqueMele: 10, ataqueMeleNotas: "Defensa enemiga -2",
            esquivar: 12, esquivarNotas: "-2 Tamano",
            defensa: 10,
            puntosGolpe: 10,
            pe: 66,
            habilidades: ["Vuela", "Invocacion -2"],
            tipo: "demonio"
        },
        demonioMayor: {
            nombre: "Demonio Mayor",
            fisico: 12, agilidad: 12, mente: 12,
            fuerza: 3, reflejos: 3, razon: 3,
            resistencia: 3, destreza: 3, aura: 3,
            ataqueMele: 15, ataqueMeleNotas: "Defensa enemiga -4",
            esquivar: 15,
            defensa: 15,
            puntosGolpe: 25,
            pe: 119,
            habilidades: ["Vuela", "Invocacion -2"],
            tipo: "demonio"
        },
        demonioCaido: {
            nombre: "Demonio Caido",
            fisico: 16, agilidad: 16, mente: 16,
            fuerza: 4, reflejos: 4, razon: 4,
            resistencia: 4, destreza: 4, aura: 4,
            ataqueMele: 20, ataqueMeleNotas: "Defensa enemiga -6",
            esquivar: 18, esquivarNotas: "+2 Tamano",
            defensa: 20,
            puntosGolpe: 60,
            pe: 192,
            habilidades: ["Vuela", "Invocacion -2"],
            tipo: "demonio"
        },
        dragonDeFuego: {
            nombre: "Dragon de Fuego",
            fisico: 20, agilidad: 16, mente: 10,
            fuerza: 5, reflejos: 4, razon: 3,
            resistencia: 5, destreza: 4, aura: 2,
            ataqueMele: 35, ataqueMeleNotas: "25 + 10 Garra Defensa Enemiga -10",
            ataqueDistancia: 30, ataqueDistanciaNotas: "20 + 10 Aliento de fuego",
            esquivar: 12, esquivarNotas: "20 - 8 Tamano",
            defensa: 35, defensaNotas: "25 + 10 Escamas de dragon",
            puntosGolpe: 350,
            pe: 1258,
            habilidades: ["Aliento de fuego: Usable cada d20 turnos; Alcance DEx10m; forma de cono; solo Defensa magica", "Vuela", "Inmunidad Mental"],
            tipo: "dragon"
        },
        gargola: {
            nombre: "Gargola",
            fisico: 8, agilidad: 8, mente: 0,
            fuerza: 2, reflejos: 3, razon: 0,
            resistencia: 2, destreza: 1, aura: 0,
            ataqueMele: 12, ataqueMeleNotas: "10 + 2 Garra de piedra",
            esquivar: 13, esquivarNotas: "11 + 2 Tamano",
            defensa: 15, defensaNotas: "10 + 5 Piel de piedra",
            puntosGolpe: 10,
            pe: 61,
            habilidades: ["Vuela: Velocidad vuelo = Velocidad x 2"],
            tipo: "constructo"
        },
        gigante: {
            nombre: "Gigante",
            fisico: 16, agilidad: 6, mente: 2,
            fuerza: 4, reflejos: 3, razon: 1,
            resistencia: 4, destreza: 0, aura: 0,
            ataqueMele: 24, ataqueMeleNotas: "20 + 4 Tronco de arbol",
            ataqueDistancia: 10, ataqueDistanciaNotas: "6 + 4 Roca",
            esquivar: 5, esquivarNotas: "9 - 4 Tamano",
            defensa: 20,
            puntosGolpe: 120,
            pe: 164,
            habilidades: [],
            tipo: "gigante"
        },
        rataGigante: {
            nombre: "Rata Gigante",
            fisico: 4, agilidad: 6, mente: 0,
            fuerza: 2, reflejos: 3, razon: 0,
            resistencia: 0, destreza: 0, aura: 0,
            ataqueMele: 8, ataqueMeleNotas: "6 + 2 Dientes afilados",
            esquivar: 15, esquivarNotas: "9 + 4 Rapida + 2 Tamano",
            defensa: 4,
            puntosGolpe: 7,
            pe: 28,
            habilidades: [],
            tipo: "bestia"
        },
        goblin: {
            nombre: "Goblin",
            fisico: 4, agilidad: 6, mente: 2,
            fuerza: 2, reflejos: 2, razon: 1,
            resistencia: 0, destreza: 1, aura: 0,
            ataqueMele: 6, ataqueMeleNotas: "6 + 0 Garrote pequeno/cuchillo",
            ataqueDistancia: 7,
            esquivar: 10, esquivarNotas: "8 + 2 Tamano",
            defensa: 4,
            puntosGolpe: 7,
            pe: 25,
            habilidades: [],
            tipo: "humanoide"
        },
        arpia: {
            nombre: "Arpia",
            fisico: 8, agilidad: 6, mente: 6,
            fuerza: 2, reflejos: 2, razon: 0,
            resistencia: 2, destreza: 1, aura: 3,
            ataqueMele: 12, ataqueMeleNotas: "10 + 2 Garras",
            esquivar: 8,
            hechiceria: 10, hechiceriaNotas: "9 + 1 Canto de ave",
            defensa: 11, defensaNotas: "10 + 1 Plumaje",
            puntosGolpe: 20,
            pe: 98,
            habilidades: ["Vuela", "Canto de ave: Hechiceria - (MEN+AU)/2; 1x/objetivo (indefenso)"],
            tipo: "monstruo"
        },
        caballo: {
            nombre: "Caballo",
            fisico: 8, agilidad: 12, mente: 0,
            fuerza: 2, reflejos: 6, razon: 0,
            resistencia: 2, destreza: 0, aura: 0,
            esquivar: 16, esquivarNotas: "18 - 2 Tamano",
            defensa: 10,
            puntosGolpe: 40,
            pe: 70,
            habilidades: [],
            tipo: "bestia"
        },
        aranaMonstruosa: {
            nombre: "Arana Monstruosa",
            fisico: 6, agilidad: 8, mente: 0,
            fuerza: 1, reflejos: 2, razon: 0,
            resistencia: 2, destreza: 2, aura: 0,
            ataqueMele: 9, ataqueMeleNotas: "7 + 2 Mandibulas",
            ataqueDistancia: 10, ataqueDistanciaNotas: "10 + 0 Telarana",
            esquivar: 8, esquivarNotas: "8 + 2 Sentido aracnido - 2 Tamano",
            defensa: 8,
            puntosGolpe: 36,
            pe: 79,
            habilidades: ["Telarana: Sin dano, funciona como Alto! con duracion=dano"],
            tipo: "bestia"
        },
        ogro: {
            nombre: "Ogro",
            fisico: 10, agilidad: 4, mente: 2,
            fuerza: 2, reflejos: 2, razon: 1,
            resistencia: 3, destreza: 0, aura: 0,
            ataqueMele: 14, ataqueMeleNotas: "12 + 2 Gran garrote",
            esquivar: 2, esquivarNotas: "6 - 2 Pieles sucias - 2 Tamano",
            defensa: 15, defensaNotas: "13 + 2 Pieles sucias",
            puntosGolpe: 46,
            pe: 74,
            habilidades: [],
            tipo: "humanoide"
        },
        orco: {
            nombre: "Orco",
            fisico: 10, agilidad: 6, mente: 2,
            fuerza: 2, reflejos: 2, razon: 1,
            resistencia: 3, destreza: 1, aura: 0,
            ataqueMele: 13, ataqueMeleNotas: "12 + 1 Lanza",
            ataqueDistancia: 8, ataqueDistanciaNotas: "7 + 1 Lanza",
            esquivar: 8,
            defensa: 13,
            puntosGolpe: 23,
            pe: 51,
            habilidades: [],
            tipo: "humanoide"
        },
        rata: {
            nombre: "Rata",
            fisico: 2, agilidad: 4, mente: 0,
            fuerza: 1, reflejos: 2, razon: 0,
            resistencia: 0, destreza: 0, aura: 0,
            ataqueMele: 4, ataqueMeleNotas: "3 + 1 Dientes afilados",
            esquivar: 14, esquivarNotas: "6 + 4 Rapida + 4 Tamano",
            defensa: 2,
            puntosGolpe: 3,
            pe: 17,
            habilidades: [],
            tipo: "bestia"
        },
        monstruoDelOxido: {
            nombre: "Monstruo del Oxido",
            fisico: 8, agilidad: 6, mente: 0,
            fuerza: 0, reflejos: 3, razon: 0,
            resistencia: 4, destreza: 0, aura: 0,
            ataqueMele: 10, ataqueMeleNotas: "8 + 2 Antena de oxido",
            esquivar: 9,
            defensa: 16, defensaNotas: "12 + 4 Armadura de quitina",
            puntosGolpe: 22,
            pe: 60,
            habilidades: ["Antena de oxido: Destruye armadura de metal (sin importar Defensa)"],
            tipo: "monstruo"
        },
        esqueleto: {
            nombre: "Esqueleto",
            fisico: 10, agilidad: 8, mente: 0,
            fuerza: 3, reflejos: 2, razon: 0,
            resistencia: 2, destreza: 2, aura: 0,
            ataqueMele: 14, ataqueMeleNotas: "13 + 1 Espada corta",
            ataqueDistancia: 11, ataqueDistanciaNotas: "10 + 1 Arco corto",
            esquivar: 9, esquivarNotas: "10 - 1 Escudo de madera",
            defensa: 13, defensaNotas: "12 + 1 Escudo de madera",
            puntosGolpe: 22,
            pe: 62,
            habilidades: ["Inmunidad Mental (contra hechizos mentales como Dormir)"],
            tipo: "noMuerto"
        },
        golemDePiedra: {
            nombre: "Golem de Piedra",
            fisico: 8, agilidad: 6, mente: 0,
            fuerza: 2, reflejos: 3, razon: 0,
            resistencia: 2, destreza: 0, aura: 0,
            ataqueMele: 14, ataqueMeleNotas: "10 + 4 Puno de piedra",
            esquivar: 7, esquivarNotas: "9 - 2 Tamano",
            defensa: 15, defensaNotas: "10 + 5 Piel de piedra",
            puntosGolpe: 40,
            pe: 81,
            habilidades: ["Inmunidad Mental (contra hechizos mentales como Dormir)"],
            tipo: "constructo"
        },
        cerebroTentaculado: {
            nombre: "Cerebro Tentaculado",
            fisico: 4, agilidad: 4, mente: 8,
            fuerza: 0, reflejos: 0, razon: 0,
            resistencia: 2, destreza: 2, aura: 4,
            esquivar: 6, esquivarNotas: "4 + 2 Tamano",
            hechizosDirigidos: 12, hechizosDirigidosNotas: "10 + 2 Rayo devora mentes",
            defensa: 6,
            puntosGolpe: 8,
            pe: 66,
            habilidades: ["Levita", "Hechizo Dirigido: MEN-1 por d20 minutos, sin Defensa; MEN=0 -> objetivo loco permanentemente"],
            tipo: "aberracion"
        },
        troll: {
            nombre: "Troll",
            fisico: 12, agilidad: 6, mente: 2,
            fuerza: 3, reflejos: 3, razon: 1,
            resistencia: 3, destreza: 0, aura: 0,
            ataqueMele: 18, ataqueMeleNotas: "15 + 3 Gran garrote",
            ataqueDistancia: 9, ataqueDistanciaNotas: "6 + 3 Roca",
            esquivar: 7, esquivarNotas: "9 - 2 Tamano",
            defensa: 17, defensaNotas: "15 + 2 Piel de troll",
            puntosGolpe: 50,
            pe: 100,
            habilidades: ["Regeneracion: Chequea Curacion con chequeo = Fisico (12)"],
            tipo: "humanoide"
        },
        lobo: {
            nombre: "Lobo",
            fisico: 8, agilidad: 8, mente: 0,
            fuerza: 4, reflejos: 4, razon: 0,
            resistencia: 0, destreza: 0, aura: 0,
            ataqueMele: 15, ataqueMeleNotas: "12 + 3 Mordisco fuerte",
            esquivar: 16, esquivarNotas: "12 + 4 Rapido",
            defensa: 9, defensaNotas: "8 + 1 Piel de lobo",
            puntosGolpe: 18,
            pe: 51,
            habilidades: [],
            tipo: "bestia"
        },
        zombie: {
            nombre: "Zombie",
            fisico: 12, agilidad: 2, mente: 0,
            fuerza: 3, reflejos: 1, razon: 0,
            resistencia: 3, destreza: 0, aura: 0,
            ataqueMele: 15,
            defensa: 17, defensaNotas: "15 + 2 inmutable",
            puntosGolpe: 25,
            pe: 58,
            habilidades: ["Inmunidad Mental (contra hechizos mentales como Dormir)"],
            tipo: "noMuerto"
        }
    },

    // ============================================
    // TABLAS DE REFERENCIA
    // ============================================
    modificadoresDificultad: [
        { nombre: "Rutina", valor: 6 },
        { nombre: "Muy facil", valor: 4 },
        { nombre: "Facil", valor: 2 },
        { nombre: "Normal", valor: 0 },
        { nombre: "Dificil", valor: -2 },
        { nombre: "Muy dificil", valor: -4 },
        { nombre: "Extremadamente dificil", valor: -6 }
    ],

    chequeosComunes: [
        { accion: "Derribar puertas", formula: "FIS+FU" },
        { accion: "Escalar", formula: "AGI+FU" },
        { accion: "Bailar", formula: "AGI+AU" },
        { accion: "Descifrar escrito", formula: "MEN+RA" },
        { accion: "Desarmar trampas", formula: "AGI+DE" },
        { accion: "Flirtear", formula: "MEN+AU" },
        { accion: "Saltar", formula: "AGI+RF" },
        { accion: "Conocimiento", formula: "MEN+RA" },
        { accion: "Encender fuego", formula: "MEN+DE" },
        { accion: "Abrir cerrojos", formula: "MEN+DE" },
        { accion: "Abrir puertas secretas", formula: "MEN+DE" },
        { accion: "Percepcion", formula: "MEN+RE" },
        { accion: "Vaciar bolsillos", formula: "AGI+DE" },
        { accion: "Seguir huellas", formula: "MEN+RA" },
        { accion: "Resistir veneno", formula: "FIS+RE" },
        { accion: "Montar", formula: "AGI+AU" },
        { accion: "Sigilo", formula: "AGI+RF" }
    ],

    tablaFuego: [
        { tipo: "Antorcha (como garrote)", dano: "Ataque" },
        { tipo: "Ropas en llamas", dano: "d20" },
        { tipo: "Fogata", dano: "d20" },
        { tipo: "En una casa en llamas", dano: "2d20" },
        { tipo: "Incendio", dano: "5d20" },
        { tipo: "Ropa humeda", dano: "-d20" }
    ],

    tablaAcido: [
        { tipo: "Chorro de acido", dano: "Ataque" },
        { tipo: "Balde", dano: "d20" },
        { tipo: "Cuerpo completo", dano: "2d20" }
    ],

    // ============================================
    // AVENTURA: EL SENOR DE LAS RATAS
    // ============================================
    aventura: {
        nombre: "El Senor de las Ratas",
        trasfondo: "Hace mucho tiempo un culto a un dios rata aterrorizo el lugar. Sus seguidores construyeron un santuario subterraneo que nunca fue encontrado, a pesar de que el culto fue destruido por los poderes de la luz. Pero recientemente unas cuantas ratas han llegado hasta el santuario por casualidad y sus poderes les han otorgado fuerza y numero.",
        inicio: "Un tabernero se dirige a los personajes: 'Esto es muy embarazoso para mi, pero necesito su ayuda y discrecion. Parece que hay un nido de ratas en mi sotano, y son bestias bastante agresivas, se los digo! Ayer incluso atacaron a mi sirviente cuando bajo a buscar un poco de cerveza. Esto es inaceptable! Estaria muy agradecido si pudieran atender este asunto discretamente. Estaria dispuesto a pagar 1 moneda de plata completa por cada rata muerta! Aceptan?'",
        habitaciones: {
            1: { nombre: "Entrada", descripcion: "Los peldanos de la escalera se adentran en la oscuridad desde donde pueden escucharse chillidos (MEN+RA).", enemigos: [] },
            2: { nombre: "Sotano de cerveza", descripcion: "Cuatro grandes barriles. Revisar de cerca (MEN+RA) revela una apertura de 1m de alto detras de uno de los barriles.", enemigos: ["4 ratas"] },
            3: { nombre: "Sotano de vino", descripcion: "Otra entrada al tunel (MEN+RA) muy parecida a la de 2.", enemigos: ["6 ratas"] },
            4: { nombre: "Tunel", descripcion: "Las ratas han cavado a traves de la tierra suelta creando tuneles de 1m de alto. Solo pueden atravesarse a gatas.", enemigos: [] },
            5: { nombre: "Estanque", descripcion: "Gruta de 2m de alto llena de telaranas. Dos ratas gigantes envueltas en capullos yacen cerca del estanque.", enemigos: ["2 ratas gigantes (envueltas)"] },
            6: { nombre: "Nido de arana", descripcion: "Una arana monstruosa entro a este lugar a traves de un pequeno hoyo hace mucho tiempo y ha creado aqui su nido. El hoyo ahora es mucho mas pequeno y no le permite irse.", enemigos: ["1 arana monstruosa"] },
            7: { nombre: "Vestidor", descripcion: "Siete tunicas negras colgando de ganchos en la pared. Cualquiera que use una de estas tunicas no sera atacado por ratas (las ratas gigantes siguen atacando).", enemigos: [], tesoro: "7 tunicas negras (proteccion contra ratas normales)" },
            8: { nombre: "Camara de tortura", descripcion: "Un esqueleto humano que ataca al ser tocado yace sobre un potro.", enemigos: ["1 esqueleto"] },
            9: { nombre: "Camara", descripcion: "Camara vacia.", enemigos: ["4 ratas", "4 ratas gigantes"] },
            10: { nombre: "Habitacion de lavado", descripcion: "Cisterna con agua estancada.", enemigos: [], tesoro: "Anillo (2 PO)" },
            11: { nombre: "Tunel sin salida", descripcion: "Este tunel ha colapsado hace mucho tiempo. Escarbar entre los escombros revela (MEN+RA) un esqueleto humano vestido con una tunica negra, con una espada corta magica +1 aun aferrada a su mano.", enemigos: [], tesoro: "Espada corta magica +1" },
            12: { nombre: "Dormitorio", descripcion: "Restos mohosos de 6 camas. Una anfora de metal esta escondida bajo una de las almohadas.", enemigos: ["4 ratas", "2 ratas gigantes"], tesoro: "Pocion de curacion (d20)" },
            13: { nombre: "Armeria", descripcion: "Polvorientos estantes de armas.", enemigos: [], tesoro: "2 espadas largas, 1 escudo de madera" },
            14: { nombre: "Pasillo de las ratas", descripcion: "Corredor con muros decorados con frescos del dios rata, que desciende aun mas y termina frente a una puerta doble. La puerta ha sido victima de los mordiscos de las ratas.", enemigos: [] },
            15: { nombre: "Santuario de la rata", descripcion: "Estatua de 2m de alto del dios rata (un golem de piedra que defiende el santuario al ser atacado o profanado) colocada frente a un altar de piedra. El altar debe ser destruido para terminar con el poder del santuario.", enemigos: ["5 ratas", "5 ratas gigantes", "1 golem de piedra (estatua)"] }
        },
        recompensasPE: {
            porHabitacion: 1,
            destruirSantuario: 15,
            completarAventura: 15,
            interpretacion: "0-20"
        }
    },

    // ============================================
    // FUNCIONES UTILITARIAS
    // ============================================
    calcularNivel: function(pe) {
        for (let i = this.tablaExperiencia.length - 1; i >= 0; i--) {
            if (pe >= this.tablaExperiencia[i].pe) {
                return this.tablaExperiencia[i].nivel;
            }
        }
        return 1;
    },

    peParaSiguienteNivel: function(nivelActual) {
        if (nivelActual >= 20) return null;
        return this.tablaExperiencia[nivelActual].pe;
    },

    hechizosDisponibles: function(clase, subtipo, nivel) {
        const disponibles = [];
        const tipoHechicero = subtipo || clase;

        for (const [key, hechizo] of Object.entries(this.hechizos)) {
            const nivelRequerido = hechizo.niveles[tipoHechicero];
            if (nivelRequerido && nivelRequerido <= nivel) {
                disponibles.push({
                    id: key,
                    ...hechizo,
                    nivelRequerido: nivelRequerido
                });
            }
        }
        return disponibles.sort((a, b) => a.nivelRequerido - b.nivelRequerido);
    },

    filtrarBestiario: function(filtro = {}) {
        let resultado = Object.entries(this.bestiario);

        if (filtro.tipo) {
            resultado = resultado.filter(([_, m]) => m.tipo === filtro.tipo);
        }
        if (filtro.peMin !== undefined) {
            resultado = resultado.filter(([_, m]) => m.pe >= filtro.peMin);
        }
        if (filtro.peMax !== undefined) {
            resultado = resultado.filter(([_, m]) => m.pe <= filtro.peMax);
        }
        if (filtro.nombre) {
            resultado = resultado.filter(([_, m]) =>
                m.nombre.toLowerCase().includes(filtro.nombre.toLowerCase())
            );
        }

        return resultado.map(([id, monstruo]) => ({ id, ...monstruo }));
    },

    tiposMonstruos: function() {
        const tipos = new Set();
        Object.values(this.bestiario).forEach(m => tipos.add(m.tipo));
        return Array.from(tipos).sort();
    }
};

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DUNGEONSLAYERS;
}
