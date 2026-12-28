ACADEMY.units["M.00.03.04"] = {
  "id": "M.00.03.04",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Threat Source & Threat Event",
  "subtitle": "Origen y evento",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar la fuente de una amenaza del evento que puede provocar."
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
              "Threat source",
              "Un fallo eléctrico"
            ],
            [
              "Threat event",
              "Interrupción del suministro"
            ],
            [
              "Posible consecuencia",
              "Servicio inaccesible"
            ]
          ],
          "caption": "La fuente puede originar un evento; el impacto depende del contexto."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Fuente",
              "Una persona que comete un error"
            ],
            [
              "Evento",
              "Eliminación accidental de un fichero"
            ]
          ],
          "caption": "Una fuente no siempre es una persona."
        },
        {
          "kind": "p",
          "text": "Separar el origen del evento permite formular escenarios precisos. Una fuente puede originar diferentes eventos; un mismo evento puede tener distintas fuentes."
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
          "id": "source",
          "type": "choice",
          "prompt": "En un escenario de fuga por error de configuración, ¿cuál puede ser la fuente?",
          "options": [
            "La persona que cometió el error",
            "La divulgación de datos",
            "La pérdida de confidencialidad"
          ],
          "answers": [
            "La persona que cometió el error"
          ],
          "hint": "Identifica de dónde surge el evento.",
          "explanation": "La persona es la fuente; la divulgación es el evento."
        },
        {
          "id": "event",
          "type": "choice",
          "prompt": "En el escenario de una inundación en una sala de servidores, ¿qué es un evento?",
          "options": [
            "El valor económico del servidor",
            "La entrada de agua en la sala",
            "El inventario de activos"
          ],
          "answers": [
            "La entrada de agua en la sala"
          ],
          "hint": "Busca lo que ocurre físicamente.",
          "explanation": "La entrada de agua es un evento capaz de afectar a los activos."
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
    "Threat source = origen; threat event = lo que puede suceder."
  ],
  "closing": ""
};
