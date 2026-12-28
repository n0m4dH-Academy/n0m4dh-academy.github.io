ACADEMY.units["M.00.02.07"] = {
  "id": "M.00.02.07",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Authorization (AuthZ)",
  "subtitle": "Decidir qué puede hacer cada identidad",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender cómo se permite o deniega cada acción sobre un recurso."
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
              "Read · Leer",
              "PERMITIDO"
            ],
            [
              "Edit · Modificar",
              "DENEGADO"
            ],
            [
              "Delete · Eliminar",
              "DENEGADO"
            ]
          ],
          "root": "Usuario autenticado · recurso informe.pdf",
          "caption": "Ejemplo: una política concede lectura, pero no escritura."
        },
        {
          "kind": "p",
          "text": "La autorización comprueba si una identidad tiene permiso para realizar una acción sobre un recurso concreto, según la política de acceso aplicable."
        },
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Identidad"
            ],
            [
              "Acción"
            ],
            [
              "Recurso"
            ],
            [
              "Decisión: permitir o denegar"
            ]
          ],
          "caption": "El acceso debe evaluarse en el sistema que protege el recurso."
        },
        {
          "kind": "note",
          "text": "Ocultar un botón en la interfaz no equivale a hacer cumplir una política de autorización."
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
          "id": "authz-action",
          "type": "choice",
          "prompt": "Una cuenta puede leer un documento pero no editarlo. ¿Qué función establece esa diferencia?",
          "options": [
            "Authorization",
            "Accounting",
            "Authentication"
          ],
          "answers": [
            "Authorization"
          ],
          "hint": "La identidad ya ha sido comprobada.",
          "explanation": "Authorization determina qué operaciones permite la política."
        },
        {
          "id": "authz-ui",
          "type": "choice",
          "prompt": "¿Es suficiente ocultar el botón de eliminar para impedir una operación no autorizada?",
          "options": [
            "Sí, si el botón no aparece.",
            "No, la autorización debe aplicarse al recurso y a la operación."
          ],
          "answers": [
            "No, la autorización debe aplicarse al recurso y a la operación."
          ],
          "hint": "La interfaz no es una frontera de seguridad por sí sola.",
          "explanation": "Un control de autorización debe verificar la operación en el sistema que la ejecuta."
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
      "title": "NIST CSRC — Access Control",
      "url": "https://csrc.nist.gov/glossary/term/access_control",
      "description": "Conceptos de control de acceso y decisiones de autorización."
    }
  ],
  "essentials": [
    "Authorization decide qué operación puede realizar una identidad sobre un recurso."
  ],
  "closing": ""
};
