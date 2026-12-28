ACADEMY.units["M.00.04.08"] = {
  "id": "M.00.04.08",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Linux Packages & Repositories",
  "subtitle": "Cómo llega el software al sistema",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Relacionar paquetes, repositorios y gestión de actualizaciones."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "steps",
          "items": [
            [
              "Repositorio",
              "Fuente de paquetes y metadatos"
            ],
            [
              "Package manager",
              "Resuelve y gestiona paquetes"
            ],
            [
              "Sistema instalado",
              "Programas, dependencias y versiones"
            ]
          ],
          "caption": "Modelo de gestión de software; APT es un ejemplo de Debian y derivados."
        },
        {
          "kind": "p",
          "text": "Un paquete agrupa archivos y metadatos para instalar o gestionar software. Los repositorios distribuyen versiones y actualizaciones. La procedencia, integridad y mantenimiento del software afectan al riesgo."
        },
        {
          "kind": "note",
          "text": "No instales ni actualices sistemas ajenos durante una auditoría sin autorización; identificar el estado es distinto de modificarlo."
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
          "id": "pkg",
          "type": "choice",
          "prompt": "¿Cuál es el papel de APT en Debian?",
          "options": [
            "Sustituir el kernel",
            "Gestionar paquetes",
            "Mostrar exclusivamente logs"
          ],
          "answers": [
            "Gestionar paquetes"
          ],
          "hint": "Piensa en el ciclo de vida del software.",
          "explanation": "APT gestiona paquetes y dependencias."
        },
        {
          "id": "pkg-trust",
          "type": "choice",
          "prompt": "¿Qué importa además de la versión de un paquete?",
          "options": [
            "El color del icono",
            "La procedencia y el mantenimiento",
            "La fuente tipográfica"
          ],
          "answers": [
            "La procedencia y el mantenimiento"
          ],
          "hint": "Busca factores de confianza del software.",
          "explanation": "La fuente y el mantenimiento afectan a la seguridad."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Debian Reference — Package management",
      "url": "https://www.debian.org/doc/manuals/debian-reference/ch02.en.html",
      "description": "Gestión de paquetes y repositorios."
    }
  ],
  "essentials": [
    "Los gestores de paquetes administran software a partir de fuentes y metadatos."
  ],
  "closing": ""
};
