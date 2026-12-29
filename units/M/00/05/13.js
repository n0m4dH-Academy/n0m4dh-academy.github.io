ACADEMY.units["M.00.05.13"] = {
  "id": "M.00.05.13",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Linux Directory Permissions",
  "subtitle": "Leer, modificar y atravesar directorios",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir el significado de rwx en directorios del significado en archivos."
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
              "r · read",
              "Listar nombres de entradas"
            ],
            [
              "w · write",
              "Modificar entradas del directorio, con las demás condiciones"
            ],
            [
              "x · search",
              "Atravesar o buscar entradas de nombre conocido"
            ]
          ],
          "caption": "El significado cambia al operar sobre un directorio.",
          "root": "Directory"
        },
        {
          "kind": "p",
          "text": "Para crear o borrar una entrada normalmente se necesitan w y x en el directorio padre, además de superar otras restricciones. Para acceder a un archivo por una ruta se requiere permiso de búsqueda en los directorios recorridos. El sticky bit y ACL, entre otros controles, pueden limitar operaciones."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Archivo",
              "x permite ejecución"
            ],
            [
              "Directorio",
              "x permite búsqueda o recorrido"
            ]
          ],
          "caption": "La misma letra tiene distinta función según el tipo."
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
          "id": "dir-x",
          "type": "choice",
          "prompt": "¿Qué significa x en un directorio?",
          "options": [
            "Ejecutar el directorio como programa",
            "Buscar o atravesar sus entradas",
            "Borrar todos sus archivos"
          ],
          "answers": [
            "Buscar o atravesar sus entradas"
          ],
          "hint": "Piensa en atravesar una puerta.",
          "explanation": "x permite la búsqueda en el directorio."
        },
        {
          "id": "dir-delete",
          "type": "choice",
          "prompt": "¿Qué permisos básicos suelen ser necesarios en el padre para borrar una entrada?",
          "options": [
            "w y x",
            "Solo r",
            "Solo permisos del archivo"
          ],
          "answers": [
            "w y x"
          ],
          "hint": "El borrado altera la lista de entradas del directorio.",
          "explanation": "La operación modifica el directorio padre; otras restricciones pueden impedirla."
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
      "title": "Linux manual — chmod(2)",
      "url": "https://man7.org/linux/man-pages/man2/chmod.2.html",
      "description": "Bits de modo y permisos."
    },
    {
      "title": "Linux manual — inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "description": "Metadatos, tipos de archivo y bits de modo."
    }
  ],
  "essentials": [
    "En directorios, x significa búsqueda o recorrido; w modifica entradas."
  ],
  "closing": ""
};
