ACADEMY.units["M.00.01.05"] = {
  "id": "M.00.01.05",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Security Assessment Domains",
  "subtitle": "¿Qué parte del entorno evaluamos?",
  "duration": "5–7 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer los ámbitos de una evaluación de seguridad."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "domains",
          "items": [
            [
              "Network Security",
              "Redes, comunicaciones, dispositivos y servicios."
            ],
            [
              "Host Security",
              "Sistemas operativos, servidores y estaciones de trabajo."
            ],
            [
              "Web Application Security",
              "Aplicaciones web, APIs y lógica de negocio."
            ],
            [
              "Identity & Access Security",
              "Identidades, autenticación, permisos y privilegios."
            ],
            [
              "Cloud Security",
              "Infraestructuras, servicios y configuraciones cloud."
            ],
            [
              "Mobile Security",
              "Aplicaciones y dispositivos móviles."
            ],
            [
              "Human & Physical Security",
              "Factor humano, procesos y accesos físicos."
            ],
            [
              "AI Security",
              "Modelos, agentes, datos e infraestructuras de inteligencia artificial."
            ]
          ],
          "root": "Entorno evaluado",
          "caption": "La clasificación ayuda a delimitar la cobertura de una evaluación."
        },
        {
          "kind": "p",
          "text": "Una auditoría puede abarcar uno o varios de estos ámbitos, dependiendo de sus objetivos y del alcance autorizado."
        },
        {
          "kind": "note",
          "text": "El ámbito indica qué parte del entorno se evalúa; la disciplina indica qué queremos comprobar."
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
          "id": "domains-identity",
          "type": "choice",
          "prompt": "¿En qué ámbito evaluarías permisos y privilegios de una cuenta?",
          "options": [
            "Cloud Security.",
            "Identity & Access Security.",
            "Mobile Security."
          ],
          "answers": [
            "Identity & Access Security."
          ],
          "hint": "Piensa en quién puede acceder y con qué permisos.",
          "explanation": "La gestión de identidades y accesos evalúa permisos y privilegios."
        },
        {
          "id": "domains-web",
          "type": "choice",
          "prompt": "¿En qué ámbito evaluarías una API y su lógica de negocio?",
          "options": [
            "Web Application Security.",
            "Host Security.",
            "Human & Physical Security."
          ],
          "answers": [
            "Web Application Security."
          ],
          "hint": "Una API es una interfaz de una aplicación o servicio.",
          "explanation": "Las APIs y la lógica de negocio pertenecen al ámbito de aplicaciones web."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final",
      "description": "Guía de planificación, ejecución y análisis de evaluaciones técnicas de seguridad."
    },
    {
      "title": "OWASP Web Security Testing Guide",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "description": "Marco metodológico para la evaluación de seguridad de aplicaciones web."
    }
  ],
  "essentials": [
    "Una evaluación puede cubrir uno o varios ámbitos, según el alcance."
  ],
  "closing": ""
};
