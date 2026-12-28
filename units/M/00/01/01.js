ACADEMY.units["M.00.01.01"] = {
  "id": "M.00.01.01",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Security Audit",
  "subtitle": "¿Para qué auditamos?",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender la finalidad de una auditoría de ciberseguridad."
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
              "¿Qué protegemos?",
              "Activos"
            ],
            [
              "¿A qué estamos expuestas?",
              "Amenazas y debilidades"
            ],
            [
              "¿Estamos protegidas?",
              "Controles"
            ],
            [
              "¿Qué mejoramos?",
              "Medidas correctivas"
            ]
          ],
          "root": "Security Audit · Evaluación basada en evidencias"
        },
        {
          "kind": "p",
          "text": "La auditoría de ciberseguridad (Cybersecurity Auditing) es un proceso sistemático, documentado y basado en evidencias mediante el cual se evalúa la seguridad de un sistema, infraestructura u organización conforme a unos criterios previamente establecidos."
        },
        {
          "kind": "p",
          "text": "Su finalidad no consiste únicamente en descubrir vulnerabilidades, sino en proporcionar conocimiento verificable sobre el estado de seguridad del entorno evaluado."
        },
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Criterios"
            ],
            [
              "Evaluación"
            ],
            [
              "Evidencias"
            ],
            [
              "Conclusiones"
            ]
          ],
          "caption": "Conocimiento verificable del estado de seguridad."
        },
        {
          "kind": "p",
          "text": "Evalúa los controles técnicos, organizativos y procedimentales respecto a unos criterios. Puede revisar configuraciones, políticas, identidades, accesos, controles, requisitos y documentación."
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
          "id": "audit-purpose",
          "type": "choice",
          "prompt": "¿Qué objetivo tiene una auditoría de ciberseguridad?",
          "options": [
            "Demostrar que no existen riesgos.",
            "Evaluar el estado de seguridad mediante evidencias.",
            "Comprometer el mayor número de sistemas."
          ],
          "answers": [
            "Evaluar el estado de seguridad mediante evidencias."
          ],
          "hint": "Piensa en el resultado verificable.",
          "explanation": "La auditoría evalúa el estado de seguridad según criterios y evidencias."
        },
        {
          "id": "audit-review",
          "type": "choice",
          "prompt": "¿Qué elemento puede evaluar una Security Audit?",
          "options": [
            "La eficacia de los controles de seguridad.",
            "Únicamente el número de puertos abiertos.",
            "Solo la actuación de un adversario."
          ],
          "answers": [
            "La eficacia de los controles de seguridad."
          ],
          "hint": "Una auditoría no se limita a pruebas ofensivas.",
          "explanation": "Los controles técnicos, organizativos y procedimentales pueden ser evaluados."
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
    "Una auditoría genera conocimiento sobre el estado de seguridad de un entorno."
  ],
  "closing": ""
};
