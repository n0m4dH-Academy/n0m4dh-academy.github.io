ACADEMY.units["M.00.02.10"] = {
  "id": "M.00.02.10",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Defense in Depth",
  "subtitle": "Proteger mediante capas complementarias",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender por qué se combinan varias barreras de seguridad."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "boundary",
          "items": [
            [
              "Capa de acceso",
              "Autenticación y controles de entrada."
            ],
            [
              "Capa de red",
              "Segmentación y filtrado de comunicaciones."
            ],
            [
              "Capa de aplicación y datos",
              "Autorización, protección de datos y validación."
            ]
          ],
          "root": "Sistema protegido",
          "caption": "Representación conceptual: si una barrera falla, otras pueden limitar el impacto.",
          "center": "Datos y servicio"
        },
        {
          "kind": "p",
          "text": "Defense in Depth combina medidas técnicas, organizativas y operativas para que la protección no dependa de un único control. Las capas deben complementarse; varias copias del mismo control pueden compartir el mismo fallo."
        },
        {
          "kind": "note",
          "text": "La defensa en profundidad reduce el riesgo, no garantiza que todas las amenazas se bloqueen. La independencia, cobertura, monitorización y mantenimiento de los controles importan."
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
          "id": "did-layer",
          "type": "choice",
          "prompt": "¿Por qué combinar autenticación, segmentación y autorización de aplicación?",
          "options": [
            "Para que un único control sea infalible.",
            "Para reducir la dependencia de una única barrera.",
            "Para eliminar la necesidad de auditorías."
          ],
          "answers": [
            "Para reducir la dependencia de una única barrera."
          ],
          "hint": "Considera lo que queda cuando una barrera falla.",
          "explanation": "Las capas complementarias pueden limitar el impacto aunque otra falle."
        },
        {
          "id": "did-commonfail",
          "type": "choice",
          "prompt": "Tres controles dependen de la misma configuración vulnerable. ¿Qué problema existe?",
          "options": [
            "Pueden compartir un punto de fallo.",
            "Las capas garantizan seguridad absoluta.",
            "No existe ningún problema."
          ],
          "answers": [
            "Pueden compartir un punto de fallo."
          ],
          "hint": "Piensa en una causa común que afecta a las tres barreras.",
          "explanation": "La dependencia común reduce la independencia de la protección."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Defense in Depth",
      "url": "https://csrc.nist.gov/glossary/term/defense_in_depth",
      "description": "Estrategia de protección mediante múltiples capas y capacidades."
    },
    {
      "title": "NIST SP 800-53 Rev. 5 — Security and Privacy Controls",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "description": "Catálogo de controles de seguridad y privacidad, incluidos acceso, auditoría y continuidad."
    }
  ],
  "essentials": [
    "Defense in Depth evita depender de una única barrera de seguridad."
  ],
  "closing": ""
};
