ACADEMY.units["M.00.02.05"] = {
  "id": "M.00.02.05",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "AAA Model",
  "subtitle": "Identidad, permisos y actividad",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir Authentication, Authorization y Accounting."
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
              "Authentication · AuthN",
              "¿Quién presenta la solicitud? Verificar identidad."
            ],
            [
              "Authorization · AuthZ",
              "¿Qué acciones están permitidas? Evaluar permisos."
            ],
            [
              "Accounting",
              "¿Qué ocurrió? Registrar actividad relevante."
            ]
          ],
          "caption": "Esquema didáctico: los registros pueden generarse durante todas las fases."
        },
        {
          "kind": "p",
          "text": "AAA reúne tres funciones de gestión del acceso y la actividad. No sustituye a CIA: ayuda a aplicar y comprobar controles que protegen sus objetivos."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "CIA",
              "Qué propiedades hay que preservar."
            ],
            [
              "AAA",
              "Cómo verificar identidad, decidir permisos y registrar acciones."
            ]
          ]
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
          "id": "aaa-order",
          "type": "choice",
          "prompt": "Una persona inicia sesión y solicita modificar un fichero. ¿Qué función decide si puede modificarlo?",
          "options": [
            "Accounting",
            "Authentication",
            "Authorization"
          ],
          "answers": [
            "Authorization"
          ],
          "hint": "Una vez identificada, comprueba los permisos.",
          "explanation": "Authorization decide si la acción solicitada está permitida."
        },
        {
          "id": "aaa-record",
          "type": "choice",
          "prompt": "¿Qué función conserva evidencia de una sesión y de las acciones realizadas?",
          "options": [
            "Accounting",
            "Authorization",
            "Authentication"
          ],
          "answers": [
            "Accounting"
          ],
          "hint": "Se trata de registrar actividad.",
          "explanation": "Accounting proporciona registros relevantes de la actividad."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "RFC 2903 — Generic AAA Architecture",
      "url": "https://www.rfc-editor.org/rfc/rfc2903.html",
      "description": "Arquitectura experimental de referencia para comprender las tres funciones AAA."
    },
    {
      "title": "NIST CSRC — Information Security",
      "url": "https://csrc.nist.gov/glossary/term/information_security",
      "description": "Fundamentos de confidencialidad, integridad y disponibilidad."
    }
  ],
  "essentials": [
    "AAA separa tres preguntas: quién eres, qué puedes hacer y qué has hecho."
  ],
  "closing": ""
};
