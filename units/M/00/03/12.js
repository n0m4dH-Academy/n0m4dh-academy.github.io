ACADEMY.units["M.00.03.12"] = {
  "id": "M.00.03.12",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Residual Risk",
  "subtitle": "Qué riesgo permanece tras los controles",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar riesgo inicial y residual sin asumir eliminación total."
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
              "Antes",
              "Permisos amplios: posibilidad de borrado alta"
            ],
            [
              "Control aplicado",
              "Permisos limitados y copias verificadas"
            ],
            [
              "Después",
              "Menor posibilidad y/o menor impacto; queda riesgo"
            ]
          ],
          "caption": "El control cambia la evaluación; su eficacia debe comprobarse."
        },
        {
          "kind": "p",
          "text": "Residual risk es el riesgo que permanece después de aplicar medidas. En este ejemplo, se compara la evaluación previa con la posterior. Comprueba la eficacia del control y vuelve a evaluar el escenario; no restes puntuaciones como si fueran cantidades exactas."
        },
        {
          "kind": "note",
          "text": "Un control planificado no equivale a un control aplicado y verificado."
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
          "id": "residual",
          "type": "choice",
          "prompt": "Tras limitar permisos, aún puede producirse un error autorizado. ¿Qué representa?",
          "options": [
            "Riesgo residual",
            "Ausencia total de riesgo",
            "Un activo nuevo"
          ],
          "answers": [
            "Riesgo residual"
          ],
          "hint": "Piensa en lo que queda después del control.",
          "explanation": "El control no elimina todas las vías de materialización."
        },
        {
          "id": "residual-check",
          "type": "choice",
          "prompt": "¿Qué permite justificar que un riesgo se ha reducido?",
          "options": [
            "Solo anunciar una medida",
            "Verificar el control y reevaluar el escenario",
            "Eliminar el registro de riesgo"
          ],
          "answers": [
            "Verificar el control y reevaluar el escenario"
          ],
          "hint": "Distingue intención de resultado.",
          "explanation": "La evidencia de eficacia permite revisar la estimación."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Residual Risk",
      "url": "https://csrc.nist.gov/glossary/term/residual_risk",
      "description": "Riesgo que permanece después de aplicar respuestas o medidas."
    },
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "El riesgo residual es el que permanece tras aplicar controles y debe reevaluarse."
  ],
  "closing": ""
};
