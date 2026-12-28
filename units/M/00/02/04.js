ACADEMY.units["M.00.02.04"] = {
  "id": "M.00.02.04",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Availability",
  "subtitle": "Mantener los servicios accesibles y operativos",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir disponibilidad de confidencialidad e integridad."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Servicio disponible",
              "La usuaria autorizada puede utilizarlo cuando lo necesita."
            ],
            [
              "Servicio indisponible",
              "La solicitud legítima falla o no recibe respuesta a tiempo."
            ]
          ],
          "caption": "La disponibilidad incluye acceso oportuno y fiable."
        },
        {
          "kind": "p",
          "text": "La información debe poder utilizarse cuando una actividad legítima la requiere. Una avería, un fallo de capacidad o una interrupción de red pueden impedirlo, sin que necesariamente se hayan divulgado los datos."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Redundancia",
              "Reduce puntos únicos de fallo."
            ],
            [
              "Monitorización",
              "Detecta degradación o interrupciones."
            ],
            [
              "Copias y recuperación",
              "Facilitan restaurar el servicio y los datos."
            ]
          ],
          "root": "Medidas de disponibilidad"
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
          "id": "availability-outage",
          "type": "choice",
          "prompt": "Un servidor deja de funcionar tras una avería. ¿Qué objetivo se ve afectado principalmente?",
          "options": [
            "Integrity",
            "Availability",
            "Confidentiality"
          ],
          "answers": [
            "Availability"
          ],
          "hint": "Las personas autorizadas no pueden usarlo.",
          "explanation": "Una avería que interrumpe el servicio compromete su disponibilidad."
        },
        {
          "id": "availability-restore",
          "type": "choice",
          "prompt": "¿Qué medida ayuda a recuperar datos después de una pérdida?",
          "options": [
            "Copia de seguridad probada y recuperable.",
            "Un nombre de usuario más largo.",
            "Ocultar la dirección del servidor."
          ],
          "answers": [
            "Copia de seguridad probada y recuperable."
          ],
          "hint": "Piensa en restaurar un estado anterior.",
          "explanation": "Una copia comprobada permite recuperar datos; no garantiza continuidad instantánea."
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
      "title": "NIST SP 800-53 Rev. 5 — Security and Privacy Controls",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "description": "Catálogo de controles de seguridad y privacidad, incluidos acceso, auditoría y continuidad."
    }
  ],
  "essentials": [
    "Disponibilidad es que quienes están autorizados puedan usar sistemas e información cuando los necesitan."
  ],
  "closing": ""
};
