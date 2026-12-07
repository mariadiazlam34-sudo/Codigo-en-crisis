// Banco de retos. Cada pregunta tiene una sola respuesta correcta.
const BRAND = {
  "title": "ÓRBITA 7",
  "subtitle": "Repara el sistema de navegación",
  "tagline": "REACTOR DE MISIÓN",
  "accent": "#18b79a",
  "dark": "#0b2133",
  "intro": "La nave depende de tus decisiones. Repara el software antes de completar la expedición."
};
const LEVELS = [
  {
    "id": 1,
    "name": "Despegue",
    "questions": [
      {
        "id": "A-N1-P1",
        "text": "¿Cuál es la función principal de useState?",
        "options": [
          "Crear una variable reactiva",
          "Acceder a una cámara",
          "Instalar módulos",
          "Reiniciar Expo"
        ],
        "correct": 0
      },
      {
        "id": "A-N1-P2",
        "text": "¿Qué componente se usa para texto en React Native?",
        "options": [
          "p",
          "Text",
          "span",
          "h2"
        ],
        "correct": 1
      },
      {
        "id": "A-N1-P3",
        "text": "¿Para qué sirve FlatList?",
        "options": [
          "Navegar en internet",
          "Gestionar audio",
          "Mostrar listas eficientes",
          "Enviar SMS"
        ],
        "correct": 2
      },
      {
        "id": "A-N1-P4",
        "text": "¿Qué permite Pressable?",
        "options": [
          "Detectar pulsaciones",
          "Guardar en SQL",
          "Dibujar SVG web",
          "Compilar Android"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": 2,
    "name": "Órbita",
    "questions": [
      {
        "id": "A-N2-P1",
        "text": "Si una condición es falsa en un if, ¿qué ocurre?",
        "options": [
          "Se ejecuta siempre",
          "Se ejecuta el bloque else si existe",
          "Se instala Expo",
          "Se borra el estado"
        ],
        "correct": 1
      },
      {
        "id": "A-N2-P2",
        "text": "¿Qué método crea otro arreglo sin mutar el original?",
        "options": [
          "push",
          "sort",
          "map",
          "reverse"
        ],
        "correct": 2
      },
      {
        "id": "A-N2-P3",
        "text": "¿Cuál operador verifica igualdad estricta?",
        "options": [
          "=",
          "===",
          "==",
          "=>"
        ],
        "correct": 1
      },
      {
        "id": "A-N2-P4",
        "text": "¿Qué estructura almacena varios registros?",
        "options": [
          "Array de objetos",
          "Solo una cadena",
          "Una etiqueta Text",
          "Un color"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": 3,
    "name": "Regreso",
    "questions": [
      {
        "id": "A-N3-P1",
        "text": "¿Qué utilidad tiene un id único?",
        "options": [
          "Controlar el WiFi",
          "Identificar elementos",
          "Cambiar el SDK",
          "Pausar JavaScript"
        ],
        "correct": 1
      },
      {
        "id": "A-N3-P2",
        "text": "¿Cuándo se limpia un intervalo?",
        "options": [
          "Nunca",
          "Solo al instalar Expo",
          "En la limpieza de useEffect",
          "Al cambiar el color"
        ],
        "correct": 2
      },
      {
        "id": "A-N3-P3",
        "text": "¿Qué hace un callback de setState con prev?",
        "options": [
          "Usa el estado anterior de manera segura",
          "Borra dependencias",
          "Inicia sesión",
          "Genera una imagen"
        ],
        "correct": 0
      },
      {
        "id": "A-N3-P4",
        "text": "¿Qué describe una prueba de borde?",
        "options": [
          "Solo el diseño",
          "Un caso límite de entrada",
          "Solo el nombre",
          "La tienda de apps"
        ],
        "correct": 1
      }
    ]
  }
];
module.exports = { BRAND, LEVELS };
