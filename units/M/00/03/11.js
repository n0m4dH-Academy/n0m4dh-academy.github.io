ACADEMY.units["M.00.03.11"] = {
  "id": "M.00.03.11",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Risk Treatment",
  "subtitle": "Decidir qué hacer con un riesgo",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir las respuestas principales frente a un riesgo."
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
              "Avoid · Evitar",
              "Dejar de realizar la actividad de riesgo"
            ],
            [
              "Mitigate · Reducir",
              "Aplicar controles para disminuir probabilidad o impacto"
            ],
            [
              "Transfer/share · Transferir o compartir",
              "Distribuir ciertas consecuencias mediante acuerdos"
            ],
            [
              "Accept · Aceptar",
              "Asumir el riesgo de forma autorizada y documentada"
            ]
          ],
          "caption": "Cada opción exige una decisión contextual.",
          "root": "Risk response"
        },
        {
          "kind": "p",
          "text": "La evaluación informa la decisión, pero no la sustituye. Se debe definir quién decide, qué medidas corresponden y cuándo se revisará el riesgo. Transferir parte del riesgo no elimina todas las responsabilidades."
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
          "id": "treat-mitigate",
          "type": "choice",
          "prompt": "Reducir permisos innecesarios para evitar borrados, ¿qué respuesta es?",
          "options": [
            "Mitigate",
            "Accept",
            "Transfer"
          ],
          "answers": [
            "Mitigate"
          ],
          "hint": "Identifica si se introduce un control.",
          "explanation": "El control reduce la posibilidad de daño."
        },
        {
          "id": "treat-accept",
          "type": "choice",
          "prompt": "¿Quién debe aceptar formalmente un riesgo?",
          "options": [
            "Cualquier usuario",
            "La persona o autoridad responsable según la organización",
            "El software de escaneo"
          ],
          "answers": [
            "La persona o autoridad responsable según la organización"
          ],
          "hint": "Busca quién tiene responsabilidad para decidir.",
          "explanation": "La aceptación requiere autoridad y documentación."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Risk Response",
      "url": "https://csrc.nist.gov/glossary/term/risk_response",
      "description": "Opciones de tratamiento de riesgos."
    },
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "Tratar un riesgo es elegir y documentar una respuesta; no siempre significa eliminarlo."
  ],
  "closing": ""
};
