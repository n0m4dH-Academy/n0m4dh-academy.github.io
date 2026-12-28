ACADEMY.units["M.00.02.09"] = {
  "id": "M.00.02.09",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Least Privilege",
  "subtitle": "Conceder solo los permisos necesarios",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Aplicar el principio de mínimo privilegio a un puesto o proceso."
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
              "Permisos necesarios",
              "Lectura de informes para una analista."
            ],
            [
              "Permisos excesivos",
              "Lectura, borrado de informes y administración global."
            ]
          ],
          "caption": "Un acceso más amplio del necesario aumenta la exposición."
        },
        {
          "kind": "p",
          "text": "El principio de mínimo privilegio requiere que cada persona, proceso o servicio disponga únicamente de los permisos necesarios para su función y durante el tiempo necesario."
        },
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Tarea"
            ],
            [
              "Permisos mínimos"
            ],
            [
              "Acceso concedido"
            ],
            [
              "Revisión"
            ]
          ],
          "caption": "Los permisos deben revisarse cuando cambia la función o deja de ser necesario el acceso."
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
          "id": "lp-permissions",
          "type": "choice",
          "prompt": "Una cuenta de consulta solo necesita leer informes. ¿Cuál es la concesión más adecuada?",
          "options": [
            "Permiso de administración global.",
            "Permiso de lectura de todos los recursos de la organización.",
            "Permiso de lectura limitado a los informes necesarios."
          ],
          "answers": [
            "Permiso de lectura limitado a los informes necesarios."
          ],
          "hint": "Ajusta los permisos a la función.",
          "explanation": "Conceder lectura solo sobre los informes necesarios aplica mínimo privilegio."
        },
        {
          "id": "lp-impact",
          "type": "choice",
          "prompt": "¿Por qué es relevante el permiso excesivo en una auditoría de exposición?",
          "options": [
            "Puede ampliar las acciones que una cuenta comprometida podría realizar.",
            "Hace que el servidor siempre sea más rápido.",
            "Impide por completo cualquier incidente."
          ],
          "answers": [
            "Puede ampliar las acciones que una cuenta comprometida podría realizar."
          ],
          "hint": "Piensa en las consecuencias de una cuenta comprometida.",
          "explanation": "El permiso excesivo puede ampliar el impacto potencial."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Least Privilege",
      "url": "https://csrc.nist.gov/glossary/term/least_privilege",
      "description": "Principio de concesión del mínimo acceso necesario."
    },
    {
      "title": "NIST CSRC — Access Control",
      "url": "https://csrc.nist.gov/glossary/term/access_control",
      "description": "Conceptos de control de acceso y decisiones de autorización."
    }
  ],
  "essentials": [
    "Conceder únicamente el acceso necesario reduce la exposición y el impacto potencial."
  ],
  "closing": ""
};
