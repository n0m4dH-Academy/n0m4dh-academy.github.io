ACADEMY.units["M.00.03.10"] = {
  "id": "M.00.03.10",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Risk Assessment & Matrix",
  "subtitle": "Combinar probabilidad e impacto",
  "duration": "5–7 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Aplicar una matriz cualitativa sencilla para priorizar escenarios."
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
              "Likelihood",
              "Qué probable es"
            ],
            [
              "Impact",
              "Qué grave sería"
            ]
          ],
          "caption": "Las dimensiones se combinan con criterios acordados.",
          "root": "Risk level"
        },
        {
          "kind": "table",
          "headers": [
            "Probabilidad ↓ / Impacto →",
            "Bajo (1)",
            "Medio (2)",
            "Alto (3)"
          ],
          "rows": [
            [
              "Alta (3)",
              "3 · Medio",
              "6 · Alto",
              "9 · Alto"
            ],
            [
              "Media (2)",
              "2 · Bajo",
              "4 · Medio",
              "6 · Alto"
            ],
            [
              "Baja (1)",
              "1 · Bajo",
              "2 · Bajo",
              "3 · Medio"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Ejemplo didáctico: multiplicamos los ordinales 1–3 y asignamos bajo a 1–2, medio a 3–4 y alto a 6–9. No mide probabilidades reales ni pérdidas monetarias; cada organización define su propia matriz, umbrales y excepciones."
        },
        {
          "kind": "note",
          "text": "Una gravedad técnica elevada no equivale automáticamente a riesgo elevado en todos los entornos. Documenta el alcance, los controles y la justificación."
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
          "id": "matrix-score",
          "type": "choice",
          "prompt": "En esta matriz, probabilidad media (2) e impacto alto (3) producen…",
          "options": [
            "2 · Bajo",
            "6 · Alto",
            "9 · Alto"
          ],
          "answers": [
            "6 · Alto"
          ],
          "hint": "Multiplica 2 por 3 y consulta la tabla.",
          "explanation": "2 × 3 = 6, clasificado como alto en este ejemplo."
        },
        {
          "id": "matrix-limit",
          "type": "choice",
          "prompt": "¿La puntuación 6 equivale a una probabilidad del 60 %?",
          "options": [
            "Sí",
            "No",
            "Solo en Internet"
          ],
          "answers": [
            "No"
          ],
          "hint": "Son categorías ordinales, no porcentajes.",
          "explanation": "El número es una ayuda para priorizar, no una probabilidad cuantitativa."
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
    "El riesgo se prioriza combinando probabilidad e impacto con criterios explícitos."
  ],
  "closing": ""
};
