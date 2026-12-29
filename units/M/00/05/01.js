ACADEMY.units["M.00.05.01"] = {
  "id": "M.00.05.01",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Files & Directories",
  "subtitle": "Datos y estructura",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar archivos y directorios."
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
              "File",
              "Contiene datos: texto, imagen, programa…"
            ],
            [
              "Directory",
              "Organiza nombres y referencias a elementos"
            ],
            [
              "Otros tipos",
              "Enlaces, dispositivos y otras entidades según el OS"
            ]
          ],
          "caption": "El sistema de archivos da estructura a los datos.",
          "root": "Filesystem"
        },
        {
          "kind": "p",
          "text": "Un archivo regular guarda datos. Un directorio organiza entradas que permiten localizar archivos y subdirectorios. La extensión del nombre orienta sobre el formato, pero no garantiza el contenido."
        },
        {
          "kind": "diagram",
          "mode": "steps",
          "items": [
            [
              "Directorio proyectos",
              "Contiene la entrada informe.txt"
            ],
            [
              "Archivo informe.txt",
              "Contiene el texto del informe"
            ]
          ],
          "caption": "El contenedor y su contenido son entidades diferentes."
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
          "id": "file-dir",
          "type": "choice",
          "prompt": "¿Qué entidad organiza los nombres de archivos?",
          "options": [
            "Un proceso",
            "Un directorio",
            "Un permiso"
          ],
          "answers": [
            "Un directorio"
          ],
          "hint": "Busca el contenedor.",
          "explanation": "El directorio organiza entradas de nombres."
        },
        {
          "id": "file-ext",
          "type": "choice",
          "prompt": "¿La extensión .txt garantiza que el contenido sea texto?",
          "options": [
            "No",
            "Sí",
            "Solo en Linux"
          ],
          "answers": [
            "No"
          ],
          "hint": "El nombre y los datos pueden diferir.",
          "explanation": "La extensión es orientativa; debe comprobarse el contenido si es relevante."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "description": "Metadatos, tipos de archivo y bits de modo."
    },
    {
      "title": "GNU Coreutils manual",
      "url": "https://www.gnu.org/software/coreutils/manual/coreutils.html",
      "description": "Herramientas de consulta y modos de acceso."
    }
  ],
  "essentials": [
    "Un directorio organiza entradas; un archivo regular almacena datos."
  ],
  "closing": ""
};
