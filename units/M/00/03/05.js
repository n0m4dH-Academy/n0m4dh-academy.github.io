ACADEMY.units["M.00.03.05"] = {
  "id": "M.00.03.05",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Vulnerabilities",
  "subtitle": "Dónde puede fallar la protección",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Identificar debilidades técnicas, humanas u organizativas."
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
              "Tecnológica",
              "Software sin una actualización necesaria"
            ],
            [
              "Configuración",
              "Permisos excesivos"
            ],
            [
              "Organizativa",
              "Ausencia de revisión de accesos"
            ]
          ],
          "caption": "Una debilidad puede existir sin que se haya producido un incidente.",
          "root": "Vulnerability"
        },
        {
          "kind": "p",
          "text": "Una vulnerability (vulnerabilidad) es una debilidad que puede favorecer un evento perjudicial. No todas las vulnerabilidades son fallos de software ni tienen un identificador CVE."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Amenaza",
              "Posible borrado accidental"
            ],
            [
              "Vulnerabilidad",
              "Permisos de borrado innecesarios"
            ]
          ],
          "caption": "El evento y la debilidad son cosas distintas."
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
          "id": "vuln-perm",
          "type": "choice",
          "prompt": "¿Cuál es la vulnerabilidad?",
          "options": [
            "Un permiso de escritura innecesario",
            "El registro de un incidente",
            "Un usuario legítimo"
          ],
          "answers": [
            "Un permiso de escritura innecesario"
          ],
          "hint": "Busca la debilidad que permite una acción no deseada.",
          "explanation": "Los permisos innecesarios amplían las acciones posibles."
        },
        {
          "id": "vuln-cve",
          "type": "choice",
          "prompt": "¿Toda vulnerabilidad necesita un CVE para existir?",
          "options": [
            "Sí",
            "No",
            "Solo si afecta a permisos"
          ],
          "answers": [
            "No"
          ],
          "hint": "Recuerda las debilidades de configuración y procesos.",
          "explanation": "Las debilidades pueden ser reales sin un identificador CVE."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Vulnerability",
      "url": "https://csrc.nist.gov/glossary/term/vulnerability",
      "description": "Definiciones y alcance de las debilidades de seguridad."
    },
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "Vulnerabilidad = debilidad que puede ser aprovechada o desencadenada."
  ],
  "closing": ""
};
