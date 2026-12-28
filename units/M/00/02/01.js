ACADEMY.units["M.00.02.01"] = {
  "id": "M.00.02.01",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "CIA Triad",
  "subtitle": "Tres dimensiones de la seguridad",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir las tres propiedades fundamentales de la seguridad de la información."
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
              "C · Confidentiality",
              "Solo accede quien está autorizado."
            ],
            [
              "I · Integrity",
              "La información conserva su exactitud y completitud."
            ],
            [
              "A · Availability",
              "La información y los servicios están accesibles cuando se necesitan."
            ]
          ],
          "root": "Información y sistemas",
          "caption": "CIA describe qué propiedades queremos preservar."
        },
        {
          "kind": "p",
          "text": "La tríada CIA organiza los objetivos de protección de la información. No son tres herramientas, sino tres propiedades que se evalúan conjuntamente."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Propiedad",
              "Lo que queremos preservar."
            ],
            [
              "Control",
              "La medida que ayuda a preservarlo."
            ]
          ],
          "caption": "Un mismo control puede proteger varias propiedades."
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
          "id": "cia-c",
          "type": "choice",
          "prompt": "Un expediente privado se hace público sin permiso. ¿Qué propiedad se ha comprometido principalmente?",
          "options": [
            "Integrity",
            "Confidentiality",
            "Availability"
          ],
          "answers": [
            "Confidentiality"
          ],
          "hint": "Piensa en quién debía poder leer el expediente.",
          "explanation": "Se ha divulgado información a personas no autorizadas."
        },
        {
          "id": "cia-a",
          "type": "choice",
          "prompt": "Un servicio no responde y sus usuarios legítimos no pueden utilizarlo. ¿Qué propiedad está afectada principalmente?",
          "options": [
            "Availability",
            "Confidentiality",
            "Integrity"
          ],
          "answers": [
            "Availability"
          ],
          "hint": "Piensa en el acceso al servicio cuando se necesita.",
          "explanation": "La indisponibilidad afecta a Availability."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Information Security",
      "url": "https://csrc.nist.gov/glossary/term/information_security",
      "description": "Fundamentos de confidencialidad, integridad y disponibilidad."
    }
  ],
  "essentials": [
    "Confidentiality protege el acceso; Integrity protege la información; Availability protege el acceso oportuno y fiable."
  ],
  "closing": ""
};
