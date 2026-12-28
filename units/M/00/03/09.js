ACADEMY.units["M.00.03.09"] = {
  "id": "M.00.03.09",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Impact",
  "subtitle": "Qué daño produciría",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Relacionar consecuencias con los objetivos de seguridad y el funcionamiento real."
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
              "Confidentiality",
              "Divulgación de datos privados"
            ],
            [
              "Integrity",
              "Registros incorrectos o incompletos"
            ],
            [
              "Availability",
              "Interrupción del servicio"
            ]
          ],
          "caption": "Cada pérdida técnica puede tener consecuencias humanas y operativas.",
          "root": "Impact"
        },
        {
          "kind": "p",
          "text": "Impact es la gravedad de las consecuencias si se materializa un escenario: costes, interrupciones, efectos sobre personas o reputación. Se valora en función del activo y las necesidades reales."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Web informativa",
              "Una hora caída: impacto limitado en este ejemplo"
            ],
            [
              "Servicio de citas urgente",
              "Una hora caída: impacto mayor en este ejemplo"
            ]
          ],
          "caption": "Mismo tiempo de caída, distinto contexto."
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
          "id": "impact",
          "type": "choice",
          "prompt": "¿Qué dato ayuda más a estimar el impacto de una caída?",
          "options": [
            "La duración y los servicios o personas afectados",
            "El nombre del sistema operativo solamente",
            "La frecuencia de otro evento"
          ],
          "answers": [
            "La duración y los servicios o personas afectados"
          ],
          "hint": "Busca las consecuencias del evento.",
          "explanation": "Duración, alcance y necesidades son relevantes para el daño."
        },
        {
          "id": "impact-likelihood",
          "type": "choice",
          "prompt": "Un escenario poco probable puede tener un impacto alto. ¿Es correcto?",
          "options": [
            "No",
            "Sí",
            "Solo en sistemas públicos"
          ],
          "answers": [
            "Sí"
          ],
          "hint": "Probabilidad y gravedad son dimensiones distintas.",
          "explanation": "Un evento raro puede tener consecuencias graves."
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
    "Impact mide el daño potencial si el evento sucede."
  ],
  "closing": ""
};
