ACADEMY.units["M.00.04.11"] = {
  "id": "M.00.04.11",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Windows Filesystem Map",
  "subtitle": "Orientarse en las unidades y carpetas",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Identificar zonas habituales del sistema de archivos Windows."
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
              "C:\\Windows",
              "Archivos del sistema"
            ],
            [
              "C:\\Program Files",
              "Aplicaciones instaladas habitualmente"
            ],
            [
              "C:\\Users",
              "Perfiles de usuario habituales"
            ],
            [
              "C:\\ProgramData",
              "Datos compartidos de aplicaciones"
            ]
          ],
          "caption": "Ejemplo de instalación en C:. Las rutas pueden variar.",
          "root": "Volumen C:"
        },
        {
          "kind": "p",
          "text": "Windows suele utilizar letras de unidad, como C: y D:, además de puntos de montaje y otras rutas. NTFS es habitual en volúmenes del sistema. Las carpetas pueden estar protegidas por permisos, que estudiaremos en M.00.05."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Linux",
              "Árbol con raíz /"
            ],
            [
              "Windows",
              "Rutas habituales con unidad, por ejemplo C:\\"
            ]
          ],
          "caption": "Dos formas comunes de representar el espacio de archivos."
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
          "id": "win-dir",
          "type": "choice",
          "prompt": "¿Dónde están habitualmente los perfiles de usuarios en una instalación C:?",
          "options": [
            "C:\\Windows",
            "C:\\Program Files",
            "C:\\Users"
          ],
          "answers": [
            "C:\\Users"
          ],
          "hint": "Busca la carpeta de perfiles.",
          "explanation": "C:\\Users suele contener los perfiles."
        },
        {
          "id": "win-ntfs",
          "type": "choice",
          "prompt": "¿NTFS es una aplicación de escritorio?",
          "options": [
            "Sí",
            "No, es un sistema de archivos",
            "No, es un shell"
          ],
          "answers": [
            "No, es un sistema de archivos"
          ],
          "hint": "Piensa en cómo se organizan los datos en un volumen.",
          "explanation": "NTFS organiza archivos y metadatos."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — File system functionality comparison",
      "url": "https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison",
      "description": "Características de los sistemas de archivos de Windows."
    }
  ],
  "essentials": [
    "En Windows, identifica la unidad o ubicación y la función de cada zona."
  ],
  "closing": ""
};
