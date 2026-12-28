ACADEMY.units["M.00.01.03"] = {
  "id": "M.00.01.03",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Penetration Testing",
  "subtitle": "Validar la explotabilidad y el impacto",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender el objetivo de una prueba de penetración autorizada."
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
              "Debilidad"
            ],
            [
              "Prueba controlada"
            ],
            [
              "Evidencia"
            ],
            [
              "Impacto"
            ]
          ],
          "caption": "Demostrar qué consecuencias puede tener la debilidad."
        },
        {
          "kind": "p",
          "text": "El pentesting es una evaluación técnica autorizada en la que se emplean técnicas ofensivas controladas para identificar y validar vulnerabilidades, determinar su explotabilidad y evaluar sus posibles consecuencias."
        },
        {
          "kind": "p",
          "text": "Su propósito no es comprometer sistemas indiscriminadamente, sino demostrar, mediante evidencias, cómo determinadas debilidades podrían afectar a la seguridad de una organización."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Vulnerability Assessment",
              "¿Qué debilidades existen?"
            ],
            [
              "Penetration Testing",
              "¿Qué impacto se puede validar?"
            ]
          ],
          "caption": "Dos evaluaciones complementarias."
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
          "id": "pentest-purpose",
          "type": "choice",
          "prompt": "¿Cuál es la finalidad principal del pentesting?",
          "options": [
            "Encontrar el mayor número posible de puertos abiertos.",
            "Validar debilidades y su impacto mediante pruebas autorizadas.",
            "Demostrar que un sistema es completamente seguro."
          ],
          "answers": [
            "Validar debilidades y su impacto mediante pruebas autorizadas."
          ],
          "hint": "Piensa en la validación controlada del impacto.",
          "explanation": "El pentesting busca validar debilidades y su impacto en un marco autorizado."
        },
        {
          "id": "pentest-impact",
          "type": "choice",
          "prompt": "Una prueba demuestra que una cuenta autorizada puede ver datos que no debería. ¿Qué aporta al hallazgo?",
          "options": [
            "Evidencia del impacto de una debilidad.",
            "La certeza de que todo el sistema es seguro.",
            "Solo una lista de activos."
          ],
          "answers": [
            "Evidencia del impacto de una debilidad."
          ],
          "hint": "La prueba constata una consecuencia concreta.",
          "explanation": "Se ha validado un impacto de seguridad dentro de una prueba controlada."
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
    "Un pentesting valida debilidades mediante pruebas controladas."
  ],
  "closing": ""
};
