ACADEMY.units["M.00.05.02"] = {
  "id": "M.00.05.02",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Absolute & Relative Paths",
  "subtitle": "Ubicar un elemento",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir rutas absolutas y relativas."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Ruta absoluta",
              "/home/arya/lab/informe.txt"
            ],
            [
              "Ruta relativa",
              "lab/informe.txt desde /home/arya"
            ]
          ],
          "caption": "Ambas rutas pueden identificar el mismo archivo."
        },
        {
          "kind": "table",
          "headers": [
            "Elemento",
            "Significado habitual"
          ],
          "rows": [
            [
              ".",
              "Directorio actual"
            ],
            [
              "..",
              "Directorio padre"
            ],
            [
              "/ en Linux",
              "Raíz del árbol"
            ],
            [
              "C:\\ en Windows",
              "Raíz de la unidad C:"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "La ruta absoluta fija una ubicación desde una raíz o referencia completa. La relativa se resuelve respecto a un directorio de trabajo. En Windows, C:archivo.txt no equivale a C:\\archivo.txt."
        }
      ]
    }
  ],
  "exercises": [
    {
      "title": "Comprueba el concepto",
      "description": "Responde a partir de lo que has comprendido.",
      "questions": [
        {
          "id": "path-abs",
          "type": "choice",
          "prompt": "¿Cuál es una ruta absoluta en Linux?",
          "options": [
            "lab/informe.txt",
            "../informe.txt",
            "/home/arya/lab/informe.txt"
          ],
          "answers": [
            "/home/arya/lab/informe.txt"
          ],
          "hint": "Busca la ruta que comienza en la raíz.",
          "explanation": "La barra inicial identifica la raíz."
        },
        {
          "id": "path-parent",
          "type": "choice",
          "prompt": "¿Qué representa .. en una ruta habitual?",
          "options": [
            "El archivo más reciente",
            "El directorio padre",
            "El nombre del usuario"
          ],
          "answers": [
            "El directorio padre"
          ],
          "hint": "Imagina subir un nivel en el árbol.",
          "explanation": ".. representa el directorio padre."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — path_resolution(7)",
      "url": "https://man7.org/linux/man-pages/man7/path_resolution.7.html",
      "description": "Resolución de rutas y permisos de búsqueda."
    },
    {
      "title": "GNU Coreutils manual",
      "url": "https://www.gnu.org/software/coreutils/manual/coreutils.html",
      "description": "Herramientas de consulta y modos de acceso."
    }
  ],
  "essentials": [
    "Una ruta relativa depende del contexto; una absoluta no depende del directorio actual."
  ],
  "closing": ""
};
