ACADEMY.units["M.00.05.04"] = {
  "id": "M.00.05.04",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Links & Targets",
  "subtitle": "Nombre, referencia y destino",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir enlaces simbólicos y archivos referenciados."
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
              "Archivo destino",
              "/lab/datos.txt"
            ],
            [
              "Enlace simbólico",
              "/lab/acceso.txt → /lab/datos.txt"
            ]
          ],
          "caption": "El enlace contiene una referencia a una ruta, no una copia de los datos."
        },
        {
          "kind": "p",
          "text": "Un symbolic link referencia otro camino del sistema de archivos. Si el destino desaparece, el enlace puede quedar roto. Un hard link, en sistemas que lo admiten, es otro nombre para el mismo objeto; no es una copia independiente."
        },
        {
          "kind": "note",
          "text": "En auditoría identifica el destino antes de interpretar una ruta. No sigas enlaces fuera del alcance autorizado."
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
          "id": "link-broken",
          "type": "choice",
          "prompt": "¿Qué puede pasar si se elimina el destino de un enlace simbólico?",
          "options": [
            "El enlace conserva siempre una copia",
            "El enlace se convierte en directorio",
            "El enlace puede quedar roto"
          ],
          "answers": [
            "El enlace puede quedar roto"
          ],
          "hint": "Recuerda que contiene una referencia.",
          "explanation": "La ruta referenciada puede dejar de existir."
        },
        {
          "id": "link-hard",
          "type": "choice",
          "prompt": "¿Un enlace duro es una copia independiente?",
          "options": [
            "No",
            "Sí",
            "Solo si tiene otro nombre"
          ],
          "answers": [
            "No"
          ],
          "hint": "Piensa en dos nombres para un mismo objeto.",
          "explanation": "Ambos nombres apuntan al mismo objeto del sistema de archivos."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — symlink(7)",
      "url": "https://man7.org/linux/man-pages/man7/symlink.7.html",
      "description": "Enlaces simbólicos y rutas."
    },
    {
      "title": "Linux manual — inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "description": "Metadatos, tipos de archivo y bits de modo."
    }
  ],
  "essentials": [
    "Un enlace simbólico apunta a una ruta; un enlace duro añade otro nombre al mismo objeto."
  ],
  "closing": ""
};
