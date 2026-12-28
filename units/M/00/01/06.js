ACADEMY.units["M.00.01.06"] = {
  "id": "M.00.01.06",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Assessment Approaches",
  "subtitle": "Black Box · Grey Box · White Box",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar los enfoques según la información inicial disponible."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "boxes",
          "items": [
            [
              "Black Box",
              "Información interna limitada o inexistente"
            ],
            [
              "Grey Box",
              "Información interna parcial"
            ],
            [
              "White Box",
              "Información interna extensa"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Según el conocimiento previo que se proporcione a la pentester, podemos distinguir tres enfoques principales."
        },
        {
          "kind": "table",
          "headers": [
            "Enfoque",
            "Perspectiva simulada"
          ],
          "rows": [
            [
              "Black Box",
              "Adversario con escaso conocimiento previo del objetivo."
            ],
            [
              "Grey Box",
              "Persona usuaria o adversario con conocimiento o acceso inicial limitado."
            ],
            [
              "White Box",
              "Evaluación con acceso a documentación, arquitectura, configuraciones o código fuente."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "El enfoque determina el punto de partida de la evaluación, no necesariamente su profundidad ni su calidad."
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
          "id": "approach-grey",
          "type": "choice",
          "prompt": "¿Qué enfoque proporciona información interna parcial?",
          "options": [
            "Black Box",
            "Grey Box",
            "White Box"
          ],
          "answers": [
            "Grey Box"
          ],
          "hint": "Es el enfoque intermedio.",
          "explanation": "Grey Box parte de información interna parcial."
        },
        {
          "id": "approach-white",
          "type": "choice",
          "prompt": "Si se entrega documentación de arquitectura y código fuente, ¿qué enfoque se aproxima más a ese punto de partida?",
          "options": [
            "Black Box.",
            "White Box.",
            "Red Teaming."
          ],
          "answers": [
            "White Box."
          ],
          "hint": "La información inicial es extensa.",
          "explanation": "White Box parte de información interna extensa."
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
    "El enfoque define el conocimiento inicial, no la calidad de la evaluación."
  ],
  "closing": ""
};
