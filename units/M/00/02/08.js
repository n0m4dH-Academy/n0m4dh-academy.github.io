ACADEMY.units["M.00.02.08"] = {
  "id": "M.00.02.08",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Accounting",
  "subtitle": "Registrar actividad para reconstruir los hechos",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Identificar los elementos mínimos de un registro útil para la trazabilidad."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Acción o sesión"
            ],
            [
              "Evento registrado"
            ],
            [
              "Revisión y correlación"
            ],
            [
              "Evidencia"
            ]
          ]
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Quién",
              "Identidad o identificador."
            ],
            [
              "Qué",
              "Acción y recurso."
            ],
            [
              "Cuándo",
              "Fecha y hora."
            ],
            [
              "Resultado",
              "Permitida, denegada o error."
            ]
          ],
          "root": "Registro de actividad",
          "caption": "Ejemplo conceptual: el formato depende del sistema."
        },
        {
          "kind": "p",
          "text": "Accounting registra información del uso y la actividad del sistema. Los logs pueden contribuir a la trazabilidad y la rendición de cuentas (Accountability), pero deben protegerse y revisarse: no prueban por sí solos todo lo que ocurrió."
        },
        {
          "kind": "note",
          "text": "No registrar contraseñas ni secretos; limitar acceso y retención de los registros según su finalidad."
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
          "id": "accounting-purpose",
          "type": "choice",
          "prompt": "¿Qué función AAA contribuye a reconstruir la actividad de una sesión?",
          "options": [
            "Authorization",
            "Accounting",
            "Authentication"
          ],
          "answers": [
            "Accounting"
          ],
          "hint": "Se trata de registros de actividad.",
          "explanation": "Accounting registra el uso y los eventos relevantes."
        },
        {
          "id": "accounting-log",
          "type": "choice",
          "prompt": "¿Qué conjunto de datos es más útil para investigar una operación?",
          "options": [
            "Contraseña de la usuaria y clave privada.",
            "Identidad, acción, recurso, fecha y resultado.",
            "Solo el nombre del archivo."
          ],
          "answers": [
            "Identidad, acción, recurso, fecha y resultado."
          ],
          "hint": "Busca trazabilidad sin exponer secretos.",
          "explanation": "Estos atributos contextualizan una operación sin incluir credenciales."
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
      "title": "NIST SP 800-53 Rev. 5 — Security and Privacy Controls",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "description": "Catálogo de controles de seguridad y privacidad, incluidos acceso, auditoría y continuidad."
    }
  ],
  "essentials": [
    "Accounting registra actividad; Accountability es la responsabilidad que la evidencia ayuda a establecer."
  ],
  "closing": ""
};
