ACADEMY.units["M.00.03.02"] = {
  "id": "M.00.03.02",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Asset Inventory & Criticality",
  "subtitle": "Localizar y priorizar lo que protegemos",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Relacionar inventario, dependencias y criticidad."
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
              "Identidad",
              "Qué es y dónde está"
            ],
            [
              "Responsable",
              "Quién lo gestiona"
            ],
            [
              "Dependencias y criticidad",
              "Qué necesita y qué se detiene si falla"
            ]
          ],
          "caption": "El inventario convierte recursos dispersos en un mapa.",
          "root": "Ficha de activo"
        },
        {
          "kind": "table",
          "headers": [
            "Activo",
            "Depende de",
            "Criticidad (ejemplo)"
          ],
          "rows": [
            [
              "Portal de citas",
              "Base de datos",
              "Alta"
            ],
            [
              "Base de datos",
              "Almacenamiento",
              "Alta"
            ],
            [
              "Web informativa",
              "Servidor web",
              "Media"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "La criticidad depende de las consecuencias para el servicio o la misión, no solo del precio del activo. El inventario debe mantenerse actualizado; lo desconocido es difícil de proteger."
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
          "id": "inv-id",
          "type": "choice",
          "prompt": "¿Qué dato ayuda a identificar a quién consultar sobre un activo?",
          "options": [
            "Color del equipo",
            "Responsable del activo",
            "Número de alertas de otro sistema"
          ],
          "answers": [
            "Responsable del activo"
          ],
          "hint": "Busca la persona o equipo que lo gestiona.",
          "explanation": "El responsable permite validar información y coordinar acciones."
        },
        {
          "id": "inv-dep",
          "type": "choice",
          "prompt": "Si una base de datos sostiene un servicio esencial, ¿qué indica esto?",
          "options": [
            "Que su criticidad puede ser alta",
            "Que siempre es pública",
            "Que no necesita inventario"
          ],
          "answers": [
            "Que su criticidad puede ser alta"
          ],
          "hint": "Piensa qué ocurre si la base de datos deja de funcionar.",
          "explanation": "Las dependencias ayudan a estimar el impacto de una pérdida."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "Inventariar es saber qué existe y por qué importa."
  ],
  "closing": ""
};
