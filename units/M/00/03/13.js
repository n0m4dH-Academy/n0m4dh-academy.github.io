ACADEMY.units["M.00.03.13"] = {
  "id": "M.00.03.13",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Case Study · Assets to Risk",
  "subtitle": "Una auditoría de un servicio ficticio",
  "duration": "6–8 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Integrar los conceptos anteriores en una ficha de riesgo."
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
              "Activo",
              "Portal de citas y sus registros"
            ],
            [
              "Evento",
              "Una cuenta legítima elimina citas accidentalmente"
            ],
            [
              "Debilidad",
              "La cuenta tiene permisos de borrado innecesarios"
            ],
            [
              "Impacto",
              "Registros perdidos e interrupción de atención"
            ]
          ],
          "caption": "Escenario ficticio; no se realiza ninguna prueba sobre sistemas externos."
        },
        {
          "kind": "table",
          "headers": [
            "Factor",
            "Estimación inicial"
          ],
          "rows": [
            [
              "Likelihood",
              "Media (2): hay permisos innecesarios y uso frecuente"
            ],
            [
              "Impact",
              "Alto (3): el servicio depende de esos registros"
            ],
            [
              "Risk",
              "Alto (6), según nuestra matriz didáctica"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Respuesta propuesta: aplicar mínimo privilegio y comprobar restauración de copias. Tras verificar los controles, el equipo estima probabilidad baja e impacto medio, con riesgo residual bajo (2) según la misma matriz. Son estimaciones hipotéticas, no resultados de una auditoría real."
        },
        {
          "kind": "note",
          "text": "En una auditoría real, conserva evidencias autorizadas, justifica los criterios, identifica al responsable y registra qué queda por verificar."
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
          "id": "case-vuln",
          "type": "choice",
          "prompt": "¿Cuál es la vulnerabilidad de este escenario?",
          "options": [
            "El portal de citas",
            "Los permisos de borrado innecesarios",
            "La interrupción de atención"
          ],
          "answers": [
            "Los permisos de borrado innecesarios"
          ],
          "hint": "Busca la debilidad del control de acceso.",
          "explanation": "Los permisos exceden las necesidades de la cuenta."
        },
        {
          "id": "case-risk",
          "type": "choice",
          "prompt": "¿Cuál es el riesgo inicial según la matriz de la unidad 10?",
          "options": [
            "Bajo (2)",
            "Medio (3)",
            "Alto (6)"
          ],
          "answers": [
            "Alto (6)"
          ],
          "hint": "Combina probabilidad 2 e impacto 3.",
          "explanation": "2 × 3 = 6; el criterio lo clasifica como alto."
        },
        {
          "id": "case-residual",
          "type": "choice",
          "prompt": "¿Qué hacemos después de aplicar y verificar las medidas?",
          "options": [
            "Afirmar que el riesgo es cero",
            "Reevaluar y registrar el riesgo residual",
            "Borrar las evidencias"
          ],
          "answers": [
            "Reevaluar y registrar el riesgo residual"
          ],
          "hint": "Recuerda que los controles reducen, pero no garantizan la ausencia de riesgo.",
          "explanation": "El registro conserva la evaluación residual y sus motivos."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    },
    {
      "title": "NIST CSRC — Residual Risk",
      "url": "https://csrc.nist.gov/glossary/term/residual_risk",
      "description": "Concepto de riesgo restante tras los controles."
    }
  ],
  "essentials": [
    "Activo → amenaza → vulnerabilidad → escenario → evaluación → tratamiento → riesgo residual."
  ],
  "closing": "Tema completado. Ya puedes describir un escenario de riesgo y justificar su prioridad. Puedes parar aquí."
};
