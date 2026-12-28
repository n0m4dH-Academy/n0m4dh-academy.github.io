ACADEMY.units["M.00.01.07"] = {
  "id": "M.00.01.07",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Authorization, Scope & RoE",
  "subtitle": "El marco que delimita una intervención",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir autorización, alcance y reglas de intervención."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "boundary",
          "items": [
            [
              "Authorization",
              "¿Tenemos permiso?"
            ],
            [
              "Scope",
              "¿Qué podemos evaluar?"
            ],
            [
              "Rules of Engagement",
              "¿Cómo y dentro de qué límites?"
            ]
          ],
          "root": "Intervención autorizada",
          "caption": "Las pruebas se mantienen dentro de los límites acordados."
        },
        {
          "kind": "p",
          "text": "Toda intervención debe estar sujeta a un marco de autorización previamente establecido."
        },
        {
          "kind": "table",
          "headers": [
            "Concepto",
            "Definición"
          ],
          "rows": [
            [
              "Authorization",
              "Permiso otorgado para realizar la actividad."
            ],
            [
              "Scope",
              "Activos, sistemas y límites de la evaluación."
            ],
            [
              "Rules of Engagement (RoE)",
              "Condiciones y restricciones de la intervención."
            ]
          ]
        },
        {
          "kind": "note",
          "text": "Que un sistema sea accesible desde Internet no significa que exista autorización para someterlo a pruebas de penetración."
        }
      ]
    }
  ],
  "exercises": [
    {
      "title": "Comprueba el concepto",
      "description": "Responde sin memorizar literalmente las definiciones.",
      "questions": [
        {
          "id": "authorization-required",
          "type": "choice",
          "prompt": "¿Qué debe estar establecido antes de intervenir?",
          "options": [
            "El exploit que se utilizará.",
            "El número de vulnerabilidades que se encontrarán.",
            "La autorización, el alcance y las reglas de intervención."
          ],
          "answers": [
            "La autorización, el alcance y las reglas de intervención."
          ],
          "hint": "Revisa el marco ético y operativo.",
          "explanation": "La autorización, el alcance y las reglas de intervención delimitan las pruebas."
        },
        {
          "id": "scope-internet",
          "type": "choice",
          "prompt": "Un servidor es accesible desde Internet. ¿Equivale a una autorización de pentesting?",
          "options": [
            "Sí, porque es público.",
            "No, necesita un marco de autorización."
          ],
          "answers": [
            "No, necesita un marco de autorización."
          ],
          "hint": "Accesibilidad y autorización son condiciones distintas.",
          "explanation": "La accesibilidad no concede autorización para pruebas de penetración."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final",
      "description": "Guía de planificación, ejecución y análisis de evaluaciones técnicas de seguridad."
    }
  ],
  "essentials": [
    "Toda intervención está condicionada por su autorización y alcance."
  ],
  "closing": ""
};
