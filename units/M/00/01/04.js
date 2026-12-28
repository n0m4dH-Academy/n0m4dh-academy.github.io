ACADEMY.units["M.00.01.04"] = {
  "id": "M.00.01.04",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Red Teaming",
  "subtitle": "Simular a un adversario orientado a objetivos",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir Red Teaming de una evaluación centrada en vulnerabilidades."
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
              "Prevención",
              "¿Las defensas impiden la actividad?"
            ],
            [
              "Detección",
              "¿La organización identifica la actividad?"
            ],
            [
              "Respuesta",
              "¿Puede reaccionar adecuadamente?"
            ]
          ],
          "root": "Adversario simulado · Objetivo autorizado"
        },
        {
          "kind": "p",
          "text": "Simula el comportamiento de un adversario realista dentro de un escenario autorizado y orientado a objetivos específicos."
        },
        {
          "kind": "p",
          "text": "Además de evaluar las defensas técnicas, puede evaluar la capacidad de la organización para prevenir, detectar y responder ante amenazas."
        },
        {
          "kind": "p",
          "text": "Un Red Team no tiene necesariamente como objetivo encontrar el mayor número posible de vulnerabilidades."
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
          "id": "redteam-purpose",
          "type": "choice",
          "prompt": "¿Qué disciplina simula un adversario orientado a objetivos?",
          "options": [
            "Red Teaming",
            "Vulnerability Assessment",
            "Security Audit"
          ],
          "answers": [
            "Red Teaming"
          ],
          "hint": "Evalúa las defensas frente a objetivos de un adversario.",
          "explanation": "Red Teaming simula un adversario orientado a objetivos."
        },
        {
          "id": "redteam-difference",
          "type": "choice",
          "prompt": "¿Qué diferencia un Red Team de una búsqueda indiscriminada de vulnerabilidades?",
          "options": [
            "El número de vulnerabilidades es siempre el objetivo.",
            "Está orientado a objetivos y a evaluar las defensas.",
            "No requiere autorización."
          ],
          "answers": [
            "Está orientado a objetivos y a evaluar las defensas."
          ],
          "hint": "Recuerda prevención, detección y respuesta.",
          "explanation": "Red Teaming se centra en objetivos y capacidad defensiva."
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
    "Un Red Team evalúa la seguridad desde la perspectiva de un adversario orientado a objetivos."
  ],
  "closing": ""
};
