ACADEMY.units["M.00.03.03"] = {
  "id": "M.00.03.03",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Threats",
  "subtitle": "Qué puede causar daño",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir una amenaza de un activo o una protección."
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
              "Intencionada",
              "Fraude o sabotaje"
            ],
            [
              "Accidental",
              "Error de administración"
            ],
            [
              "Ambiental o técnica",
              "Inundación, avería, corte eléctrico"
            ]
          ],
          "caption": "No todas las amenazas son ataques deliberados.",
          "root": "Threat"
        },
        {
          "kind": "p",
          "text": "Una threat (amenaza) es una circunstancia o evento con capacidad de producir consecuencias negativas. La existencia de una amenaza no significa que el daño haya ocurrido."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Amenaza",
              "Posible corte eléctrico"
            ],
            [
              "Incidente",
              "El corte ocurre y afecta al servicio"
            ]
          ],
          "caption": "Posibilidad y materialización no son lo mismo."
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
          "id": "threat-acc",
          "type": "choice",
          "prompt": "¿Cuál es una amenaza no intencionada?",
          "options": [
            "Una copia de seguridad",
            "Un error humano que borra datos",
            "Un inventario actualizado"
          ],
          "answers": [
            "Un error humano que borra datos"
          ],
          "hint": "Busca algo que pueda causar daño sin intención.",
          "explanation": "Un error involuntario puede comprometer la información."
        },
        {
          "id": "threat-event",
          "type": "choice",
          "prompt": "Se anuncia una tormenta que podría interrumpir un centro de datos. ¿Ya ha ocurrido un incidente?",
          "options": [
            "Sí, necesariamente",
            "No; existe una amenaza potencial",
            "No existe amenaza"
          ],
          "answers": [
            "No; existe una amenaza potencial"
          ],
          "hint": "Distingue posibilidad de hecho observado.",
          "explanation": "La tormenta constituye una amenaza; la interrupción todavía no se ha producido."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Threat",
      "url": "https://csrc.nist.gov/glossary/term/threat",
      "description": "Definiciones de amenaza y daño potencial."
    },
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "Una amenaza es una posibilidad de daño, no necesariamente un incidente."
  ],
  "closing": ""
};
