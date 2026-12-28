ACADEMY.units["M.00.01.09"] = {
  "id": "M.00.01.09",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Assessment Lifecycle",
  "subtitle": "Del alcance a la verificación",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender el ciclo general de una evaluación."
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
              "Planning & Scoping",
              "Definir objetivos, autorización y límites."
            ],
            [
              "Information Gathering",
              "Comprender el entorno evaluado."
            ],
            [
              "Security Assessment",
              "Identificar debilidades y evaluar controles."
            ],
            [
              "Validation",
              "Comprobar los hallazgos dentro del alcance autorizado."
            ],
            [
              "Reporting",
              "Documentar evidencias, impacto y recomendaciones."
            ],
            [
              "Remediation & Retesting",
              "Corregir y verificar la eficacia de las medidas."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "El desarrollo detallado de la metodología se abordará en la unidad M.00.10."
        },
        {
          "kind": "note",
          "text": "Este esquema es una vista general. Las fases se desarrollarán con detalle en las unidades de metodología."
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
          "id": "workflow-first",
          "type": "choice",
          "prompt": "¿Qué fase establece los objetivos y límites antes de evaluar?",
          "options": [
            "Reporting.",
            "Planning & Scoping.",
            "Remediation & Retesting."
          ],
          "answers": [
            "Planning & Scoping."
          ],
          "hint": "Es la primera fase.",
          "explanation": "Planning & Scoping establece objetivos, autorización y límites."
        },
        {
          "id": "workflow-retest",
          "type": "choice",
          "prompt": "¿Qué fase comprueba la eficacia de las medidas correctivas?",
          "options": [
            "Information Gathering.",
            "Validation.",
            "Remediation & Retesting."
          ],
          "answers": [
            "Remediation & Retesting."
          ],
          "hint": "Se realiza después de corregir.",
          "explanation": "El retesting verifica la eficacia de las correcciones."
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
    "Una evaluación es un proceso: planificar, comprender, evaluar, validar, documentar y verificar."
  ],
  "closing": ""
};
