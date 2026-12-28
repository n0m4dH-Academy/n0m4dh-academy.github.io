ACADEMY.units["M.00.01.02"] = {
  "id": "M.00.01.02",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Vulnerability Assessment",
  "subtitle": "Identificar y priorizar debilidades",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender qué aporta una evaluación de vulnerabilidades."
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
              "Identificar",
              "Registrar una posible debilidad."
            ],
            [
              "Analizar",
              "Determinar su naturaleza y contexto."
            ],
            [
              "Clasificar y priorizar",
              "Ordenar los hallazgos para actuar."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Identifica, analiza, clasifica y prioriza las vulnerabilidades presentes en un entorno."
        },
        {
          "kind": "p",
          "text": "No requiere necesariamente demostrar su explotación. La existencia de una vulnerabilidad y la posibilidad real de aprovecharla en un contexto determinado son cuestiones diferentes."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Vulnerabilidad identificada",
              "Una debilidad ha sido detectada."
            ],
            [
              "Explotabilidad validada",
              "Existe evidencia de que puede aprovecharse en el contexto evaluado."
            ]
          ],
          "caption": "Son resultados distintos. La evaluación de vulnerabilidades no exige demostrar la explotación."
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
          "id": "va-purpose",
          "type": "choice",
          "prompt": "¿Cuál es el resultado habitual de una evaluación de vulnerabilidades?",
          "options": [
            "Un inventario de vulnerabilidades priorizado.",
            "Una simulación completa de adversario.",
            "Una garantía de seguridad."
          ],
          "answers": [
            "Un inventario de vulnerabilidades priorizado."
          ],
          "hint": "Piensa en identificar, analizar y priorizar.",
          "explanation": "Su resultado es un inventario evaluado y priorizado."
        },
        {
          "id": "va-validation",
          "type": "choice",
          "prompt": "¿Es obligatorio demostrar la explotación de todas las vulnerabilidades para realizar un Vulnerability Assessment?",
          "options": [
            "Sí, siempre.",
            "No, identificar y evaluar no exige demostrar explotación."
          ],
          "answers": [
            "No, identificar y evaluar no exige demostrar explotación."
          ],
          "hint": "Distingue identificación de validación.",
          "explanation": "La explotabilidad puede requerir una prueba adicional."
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
    "Identificar una vulnerabilidad no equivale a demostrar que es explotable."
  ],
  "closing": ""
};
