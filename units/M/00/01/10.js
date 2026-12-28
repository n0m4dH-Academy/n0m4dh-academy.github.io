ACADEMY.units["M.00.01.10"] = {
  "id": "M.00.01.10",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Evidence & Findings",
  "subtitle": "De una observación al conocimiento verificable",
  "duration": "5–7 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir una observación, una evidencia y un hallazgo."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Observación"
            ],
            [
              "Evidencia"
            ],
            [
              "Hallazgo"
            ]
          ],
          "root": null,
          "caption": "Conocimiento aplicable a la reducción del riesgo"
        },
        {
          "kind": "p",
          "text": "Una evaluación profesional debe producir conocimiento verificable, reproducible cuando sea posible y útil para la toma de decisiones."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Qué",
              "Identificador, activo y descripción."
            ],
            [
              "Cómo se sabe",
              "Evidencias obtenidas."
            ],
            [
              "Por qué importa",
              "Impacto potencial o demostrado y nivel de riesgo."
            ],
            [
              "Qué hacer",
              "Recomendaciones de mitigación."
            ]
          ],
          "root": "Finding · Registro documentado"
        },
        {
          "kind": "p",
          "text": "La ausencia de hallazgos en una evaluación no demuestra la inexistencia de vulnerabilidades. Toda evaluación está condicionada por su alcance, metodología, recursos y cobertura."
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
          "id": "findings-absence",
          "type": "choice",
          "prompt": "¿Qué significa que una auditoría no haya encontrado vulnerabilidades?",
          "options": [
            "No se han identificado vulnerabilidades dentro de las condiciones de la evaluación.",
            "El sistema no contiene vulnerabilidades.",
            "El sistema no necesita nuevas evaluaciones."
          ],
          "answers": [
            "No se han identificado vulnerabilidades dentro de las condiciones de la evaluación."
          ],
          "hint": "La cobertura y los recursos condicionan las conclusiones.",
          "explanation": "La ausencia de hallazgos no demuestra la inexistencia de vulnerabilidades."
        },
        {
          "id": "findings-proof",
          "type": "choice",
          "prompt": "¿Qué permite sostener un hallazgo de manera verificable?",
          "options": [
            "Una afirmación sin documentación.",
            "Una evidencia pertinente y una descripción del contexto.",
            "Una estimación sin comprobar."
          ],
          "answers": [
            "Una evidencia pertinente y una descripción del contexto."
          ],
          "hint": "El hallazgo debe poder sustentarse.",
          "explanation": "La evidencia y el contexto sostienen el hallazgo."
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
    "Las conclusiones profesionales se sustentan en evidencias."
  ],
  "closing": ""
};
