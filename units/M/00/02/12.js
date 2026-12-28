ACADEMY.units["M.00.02.12"] = {
  "id": "M.00.02.12",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Case Study · Security Principles",
  "subtitle": "Aplica CIA, AAA y defensa en profundidad",
  "duration": "6–8 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Relacionar los tres modelos con un caso ficticio de auditoría."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "network",
          "items": [
            [
              "Identidades",
              "MFA y permisos de las cuentas."
            ],
            [
              "Base de datos",
              "Expedientes y copias recuperables."
            ],
            [
              "Registro de actividad",
              "Eventos de acceso y modificación."
            ]
          ],
          "root": "Portal interno",
          "caption": "Mapa conceptual de un portal de expedientes de una organización ficticia."
        },
        {
          "kind": "p",
          "text": "La organización permite consultar expedientes desde un portal. Durante una evaluación autorizada se observa que una cuenta ordinaria puede leer expedientes ajenos, que no se registran operaciones sensibles y que la recuperación de datos no se ha probado."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "CIA",
              "¿Qué propiedad está afectada?"
            ],
            [
              "AAA",
              "¿Qué función del acceso o registro falla?"
            ],
            [
              "Defense in Depth",
              "¿Qué barreras o capacidades faltan?"
            ]
          ],
          "root": "Tres perspectivas de una auditoría"
        },
        {
          "kind": "note",
          "text": "El caso es conceptual. No requiere herramientas ofensivas ni ejecutar comandos."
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
          "id": "case-cia",
          "type": "choice",
          "prompt": "La cuenta ordinaria puede leer expedientes ajenos sin permiso. ¿Qué propiedad se ve afectada directamente?",
          "options": [
            "Availability",
            "Integrity",
            "Confidentiality"
          ],
          "answers": [
            "Confidentiality"
          ],
          "hint": "El problema está en quién puede leer.",
          "explanation": "El acceso indebido a expedientes afecta directamente a la confidencialidad."
        },
        {
          "id": "case-aaa",
          "type": "choice",
          "prompt": "¿Qué función AAA debe controlar el acceso a cada expediente?",
          "options": [
            "Authorization",
            "Accounting",
            "Authentication"
          ],
          "answers": [
            "Authorization"
          ],
          "hint": "La cuenta ya está autenticada, pero se debe decidir qué recurso puede leer.",
          "explanation": "Authorization debe hacer cumplir los permisos sobre cada expediente."
        },
        {
          "id": "case-did",
          "type": "choice",
          "prompt": "¿Qué combinación mejora la defensa ante los tres problemas observados?",
          "options": [
            "MFA por sí sola.",
            "Permisos por expediente, registro protegido de eventos y restauración probada.",
            "Una política de interfaz que esconda los expedientes."
          ],
          "answers": [
            "Permisos por expediente, registro protegido de eventos y restauración probada."
          ],
          "hint": "Combina controles de acceso, detección y recuperación.",
          "explanation": "Las medidas abordan el acceso indebido, la trazabilidad y la capacidad de recuperación."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Information Security",
      "url": "https://csrc.nist.gov/glossary/term/information_security",
      "description": "Fundamentos de confidencialidad, integridad y disponibilidad."
    },
    {
      "title": "RFC 2903 — Generic AAA Architecture",
      "url": "https://www.rfc-editor.org/rfc/rfc2903.html",
      "description": "Arquitectura experimental de referencia para comprender las tres funciones AAA."
    },
    {
      "title": "NIST CSRC — Defense in Depth",
      "url": "https://csrc.nist.gov/glossary/term/defense_in_depth",
      "description": "Estrategia de protección mediante múltiples capas y capacidades."
    }
  ],
  "essentials": [
    "CIA define qué proteger; AAA organiza el acceso y la trazabilidad; Defense in Depth combina barreras y capacidades."
  ],
  "closing": ""
};
