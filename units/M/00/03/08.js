ACADEMY.units["M.00.03.08"] = {
  "id": "M.00.03.08",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Likelihood",
  "subtitle": "Qué probabilidad tiene el escenario",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Estimar la probabilidad considerando evidencias y contexto."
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
              "Amenaza",
              "Frecuencia o posibilidad del evento"
            ],
            [
              "Exposición y debilidad",
              "Facilidad de que afecte al activo"
            ],
            [
              "Controles",
              "Medidas que reducen la posibilidad de daño"
            ]
          ],
          "caption": "La probabilidad se estima para un escenario y periodo concretos.",
          "root": "Likelihood"
        },
        {
          "kind": "p",
          "text": "La estimación puede ser cualitativa (baja, media, alta) si no existen datos suficientes para cuantificarla. Define el horizonte temporal y documenta evidencias, supuestos e incertidumbre."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Evidencia",
              "Registro de errores anteriores"
            ],
            [
              "Supuesto",
              "Estimamos que la frecuencia continuará"
            ]
          ],
          "caption": "Una suposición debe identificarse como tal."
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
          "id": "likelihood",
          "type": "choice",
          "prompt": "¿Qué ayuda a estimar la probabilidad de un error repetido?",
          "options": [
            "El precio del servidor por sí solo",
            "Registros de errores y eficacia de controles",
            "El color de la interfaz"
          ],
          "answers": [
            "Registros de errores y eficacia de controles"
          ],
          "hint": "Busca evidencia sobre eventos y barreras.",
          "explanation": "La información histórica y los controles ayudan a justificar la estimación."
        },
        {
          "id": "likelihood-unknown",
          "type": "choice",
          "prompt": "Si faltan datos, ¿qué debe hacer quien evalúa?",
          "options": [
            "Inventar un porcentaje exacto",
            "Afirmar que es imposible que ocurra",
            "Documentar incertidumbre y supuestos"
          ],
          "answers": [
            "Documentar incertidumbre y supuestos"
          ],
          "hint": "Evita crear falsa precisión.",
          "explanation": "Una estimación transparente reconoce sus límites."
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
    "Likelihood estima qué probable es que el escenario cause daño, no su gravedad."
  ],
  "closing": ""
};
