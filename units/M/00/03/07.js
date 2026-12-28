ACADEMY.units["M.00.03.07"] = {
  "id": "M.00.03.07",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Risk Scenario",
  "subtitle": "Conectar activos, amenazas y debilidades",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Formular un escenario de riesgo contextualizado."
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
              "Base de datos de citas"
            ],
            [
              "Amenaza",
              "Borrado accidental"
            ],
            [
              "Vulnerabilidad",
              "Permisos de borrado innecesarios"
            ],
            [
              "Consecuencia posible",
              "Pérdida de registros y continuidad afectada"
            ]
          ],
          "caption": "El escenario muestra cómo podría producirse daño."
        },
        {
          "kind": "p",
          "text": "El riesgo expresa la posibilidad de consecuencias adversas y su gravedad. Se evalúa considerando la probabilidad y el impacto, junto con el contexto, los controles y las incertidumbres."
        },
        {
          "kind": "note",
          "text": "Plantilla: [evento] podría afectar a [activo] debido a [debilidad o condición], provocando [consecuencia]. No es necesario que el evento haya ocurrido."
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
          "id": "risk-scenario",
          "type": "choice",
          "prompt": "¿Qué descripción es un escenario de riesgo completo?",
          "options": [
            "Servidor A",
            "Permisos excesivos",
            "Borrado accidental de las citas por permisos excesivos, con interrupción del servicio"
          ],
          "answers": [
            "Borrado accidental de las citas por permisos excesivos, con interrupción del servicio"
          ],
          "hint": "Busca el vínculo entre evento, activo, debilidad y consecuencia.",
          "explanation": "El escenario relaciona los factores y el daño posible."
        },
        {
          "id": "risk-cia",
          "type": "choice",
          "prompt": "Si se borran registros de citas, ¿qué propiedad CIA puede afectarse?",
          "options": [
            "Integrity y Availability",
            "Solo Confidentiality",
            "Ninguna"
          ],
          "answers": [
            "Integrity y Availability"
          ],
          "hint": "Piensa en la completitud y disponibilidad de los registros.",
          "explanation": "Los datos pueden perder integridad y dejar de estar disponibles."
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
    "Un riesgo es un escenario de daño potencial contextualizado, no una lista de vulnerabilidades."
  ],
  "closing": ""
};
