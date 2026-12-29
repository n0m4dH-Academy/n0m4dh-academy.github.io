ACADEMY.units["M.00.05.03"] = {
  "id": "M.00.05.03",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "File Metadata",
  "subtitle": "La ficha del archivo",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar datos del archivo y metadatos."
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
              "Contenido",
              "Datos almacenados"
            ],
            [
              "Identificación",
              "Nombre en el directorio y tipo"
            ],
            [
              "Atributos",
              "Tamaño, marcas temporales, propietario y permisos según el sistema"
            ]
          ],
          "caption": "Los metadatos ayudan a describir el objeto sin leer su contenido.",
          "root": "Archivo"
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local de solo lectura",
            "Información"
          ],
          "rows": [
            [
              "Linux: stat informe.txt",
              "Metadatos del archivo"
            ],
            [
              "PowerShell: Get-Item .\\informe.txt",
              "Propiedades del elemento"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Los tiempos pueden registrar modificación, acceso u otros cambios según el sistema de archivos. No interpretes una marca temporal como prueba inequívoca de una acción humana."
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
          "id": "meta-size",
          "type": "choice",
          "prompt": "¿Qué ejemplo es un metadato?",
          "options": [
            "El texto del informe",
            "El tamaño del archivo",
            "Una frase del documento"
          ],
          "answers": [
            "El tamaño del archivo"
          ],
          "hint": "Busca una característica del objeto.",
          "explanation": "El tamaño describe el archivo."
        },
        {
          "id": "meta-time",
          "type": "choice",
          "prompt": "¿Una fecha de modificación identifica por sí sola a quien modificó el archivo?",
          "options": [
            "No",
            "Sí",
            "Solo con NTFS"
          ],
          "answers": [
            "No"
          ],
          "hint": "Una fecha no contiene necesariamente identidad.",
          "explanation": "Hace falta evidencia adicional para atribuir una acción."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — stat(2)",
      "url": "https://man7.org/linux/man-pages/man2/stat.2.html",
      "description": "Metadatos y tipos de archivos."
    },
    {
      "title": "Linux manual — inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "description": "Metadatos, tipos de archivo y bits de modo."
    },
    {
      "title": "Microsoft Learn — Get-Item",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-item",
      "description": "Consulta de elementos y sus propiedades."
    }
  ],
  "essentials": [
    "Los metadatos describen un archivo; no son su contenido."
  ],
  "closing": ""
};
