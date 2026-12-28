ACADEMY.units["M.00.04.06"] = {
  "id": "M.00.04.06",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Linux Filesystem Map",
  "subtitle": "Orientarse en el árbol de Linux",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer las zonas habituales de la jerarquía Linux."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "/etc",
              "Configuración del sistema"
            ],
            [
              "/home",
              "Directorios personales habituales"
            ],
            [
              "/var",
              "Datos variables, incluidos muchos logs"
            ],
            [
              "/usr",
              "Programas, bibliotecas y otros recursos del sistema"
            ]
          ],
          "caption": "Todas estas rutas parten del árbol raíz /. Las distribuciones pueden variar.",
          "root": "/"
        },
        {
          "kind": "p",
          "text": "El árbol Linux comienza en /. Los sistemas de archivos y dispositivos pueden montarse en distintos puntos de ese árbol. /root suele ser el directorio personal de root, no el directorio raíz /."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "/",
              "Raíz del árbol completo"
            ],
            [
              "/root",
              "Directorio personal habitual de la cuenta root"
            ]
          ],
          "caption": "No son lo mismo."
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
          "id": "linux-etc",
          "type": "choice",
          "prompt": "¿Dónde suele encontrarse configuración global del sistema?",
          "options": [
            "/etc",
            "/home",
            "/root"
          ],
          "answers": [
            "/etc"
          ],
          "hint": "Busca configuración del sistema, no archivos personales.",
          "explanation": "/etc es la ubicación habitual de configuración global."
        },
        {
          "id": "linux-root",
          "type": "choice",
          "prompt": "¿Cuál es la raíz del árbol Linux?",
          "options": [
            "/root",
            "/",
            "/var"
          ],
          "answers": [
            "/"
          ],
          "hint": "La raíz es el punto inicial de todas las rutas absolutas.",
          "explanation": "/ representa la raíz del árbol."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Debian Reference",
      "url": "https://www.debian.org/doc/manuals/debian-reference/",
      "description": "Administración y estructura de un sistema Debian."
    }
  ],
  "essentials": [
    "Linux organiza el espacio de archivos bajo una raíz común."
  ],
  "closing": ""
};
