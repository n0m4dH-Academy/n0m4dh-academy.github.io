ACADEMY.units["M.00.05.11"] = {
  "id": "M.00.05.11",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Linux Ownership",
  "subtitle": "Propietario y grupo de un objeto",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Identificar propietario y grupo asociado en Linux."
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
              "Owner",
              "Cuenta propietaria"
            ],
            [
              "Group",
              "Grupo asociado al objeto"
            ],
            [
              "Others",
              "Otras identidades que no encajan en las clases anteriores"
            ]
          ],
          "caption": "Las clases básicas se usan para evaluar los bits de modo.",
          "root": "Archivo Linux"
        },
        {
          "kind": "table",
          "headers": [
            "Campo ficticio de ls -l",
            "Interpretación"
          ],
          "rows": [
            [
              "arya",
              "Cuenta propietaria"
            ],
            [
              "laboratorio",
              "Grupo asociado"
            ],
            [
              "informe.txt",
              "Nombre del archivo"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "El propietario y el grupo asociado son metadatos utilizados por el modelo de permisos. En el modelo básico del modo, si el proceso coincide con la clase del propietario, se evalúan sus bits; no se acumulan automáticamente las tres clases."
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
          "id": "owner",
          "type": "choice",
          "prompt": "¿Qué representa laboratorio en el ejemplo?",
          "options": [
            "El PID",
            "El nombre del archivo",
            "El grupo asociado"
          ],
          "answers": [
            "El grupo asociado"
          ],
          "hint": "Consulta la ficha.",
          "explanation": "El grupo es un atributo de propiedad."
        },
        {
          "id": "owner-classes",
          "type": "choice",
          "prompt": "¿Los bits owner, group y others se suman siempre para decidir acceso?",
          "options": [
            "Sí",
            "No",
            "Solo si el archivo es de texto"
          ],
          "answers": [
            "No"
          ],
          "hint": "Las clases se seleccionan según la identidad.",
          "explanation": "El modelo básico selecciona la clase aplicable."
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
      "title": "Linux manual — chmod(2)",
      "url": "https://man7.org/linux/man-pages/man2/chmod.2.html",
      "description": "Bits de modo y permisos."
    }
  ],
  "essentials": [
    "Cada objeto tiene propietario y grupo asociado; el modo distingue tres clases de acceso."
  ],
  "closing": ""
};
