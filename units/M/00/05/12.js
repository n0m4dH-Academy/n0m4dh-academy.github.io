ACADEMY.units["M.00.05.12"] = {
  "id": "M.00.05.12",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Linux Permissions · rwx",
  "subtitle": "Leer, escribir y ejecutar archivos",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Interpretar los bits r, w y x de un archivo regular."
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
              "Leer contenido"
            ],
            [
              "w · write",
              "Modificar contenido"
            ],
            [
              "x · execute",
              "Permitir ejecución, si las demás condiciones lo permiten"
            ]
          ],
          "caption": "Las operaciones son independientes en el modelo básico.",
          "root": "rwx"
        },
        {
          "kind": "table",
          "headers": [
            "Modo de ejemplo",
            "Interpretación"
          ],
          "rows": [
            [
              "-rw-r-----",
              "Archivo regular: owner lee/escribe; group lee; others sin acceso por modo"
            ],
            [
              "-rwxr-x---",
              "Owner lee/escribe/ejecuta; group lee/ejecuta; others sin acceso por modo"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "El primer carácter de ls -l indica tipo; los nueve siguientes suelen mostrar tres grupos de bits. Otros mecanismos de acceso pueden afectar al resultado. La ausencia de w en el archivo no garantiza que no pueda eliminarse desde un directorio accesible."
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
          "id": "rwx-owner",
          "type": "choice",
          "prompt": "En -rw-r-----, ¿qué puede hacer el propietario según el modo?",
          "options": [
            "Leer y escribir",
            "Solo ejecutar",
            "Nada"
          ],
          "answers": [
            "Leer y escribir"
          ],
          "hint": "Lee los primeros tres bits tras el tipo.",
          "explanation": "rw- permite lectura y escritura."
        },
        {
          "id": "rwx-other",
          "type": "choice",
          "prompt": "En -rwxr-x---, ¿qué indica el último grupo ---?",
          "options": [
            "Todos ejecutan",
            "Owner sin acceso",
            "Others sin acceso por los bits básicos"
          ],
          "answers": [
            "Others sin acceso por los bits básicos"
          ],
          "hint": "El último grupo representa others.",
          "explanation": "--- no concede r, w ni x."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — chmod(2)",
      "url": "https://man7.org/linux/man-pages/man2/chmod.2.html",
      "description": "Bits de modo y permisos."
    },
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
    "r, w y x describen acceso al contenido o ejecución de archivos regulares."
  ],
  "closing": ""
};
