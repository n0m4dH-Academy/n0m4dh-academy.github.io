ACADEMY.units["M.00.05.14"] = {
  "id": "M.00.05.14",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Linux Numeric Modes",
  "subtitle": "El código 4–2–1",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Convertir el modo básico rwx de tres clases a números."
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
              "r = 4",
              "Lectura"
            ],
            [
              "w = 2",
              "Escritura"
            ],
            [
              "x = 1",
              "Ejecución o búsqueda"
            ],
            [
              "– = 0",
              "Bit no concedido"
            ]
          ],
          "caption": "Suma los valores de cada grupo por separado."
        },
        {
          "kind": "table",
          "headers": [
            "Modo",
            "Owner · Group · Others"
          ],
          "rows": [
            [
              "640",
              "rw- · r-- · ---"
            ],
            [
              "750",
              "rwx · r-x · ---"
            ],
            [
              "644",
              "rw- · r-- · r--"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Cada cifra representa una clase. Ejemplo: 6 = 4 + 2. El modo 640 no es una recomendación universal; la elección depende del objeto y de quienes necesitan acceso. Existen bits adicionales y ACL que estudiaremos en contenidos posteriores."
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
          "id": "mode-750",
          "type": "choice",
          "prompt": "¿Qué representa 750?",
          "options": [
            "rw- · r-- · ---",
            "rwx · rwx · rwx",
            "rwx · r-x · ---"
          ],
          "answers": [
            "rwx · r-x · ---"
          ],
          "hint": "7=4+2+1; 5=4+1; 0=ninguno.",
          "explanation": "750 corresponde a rwx r-x ---."
        },
        {
          "id": "mode-640",
          "type": "choice",
          "prompt": "¿Qué modo representa rw- · r-- · ---?",
          "options": [
            "740",
            "640",
            "644"
          ],
          "answers": [
            "640"
          ],
          "hint": "6=4+2, 4=4, 0=ninguno.",
          "explanation": "Las tres cifras son 6, 4 y 0."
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
      "title": "GNU Coreutils manual",
      "url": "https://www.gnu.org/software/coreutils/manual/coreutils.html",
      "description": "Herramientas de consulta y modos de acceso."
    }
  ],
  "essentials": [
    "Modo numérico: calcula cada cifra con r=4, w=2, x=1."
  ],
  "closing": ""
};
