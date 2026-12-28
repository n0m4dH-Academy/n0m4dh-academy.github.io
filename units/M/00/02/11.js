ACADEMY.units["M.00.02.11"] = {
  "id": "M.00.02.11",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Prevent, Detect & Recover",
  "subtitle": "Combinar controles según su función",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer el papel de los controles preventivos, detectivos y de recuperación."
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
              "Prevent · Prevención",
              "Reducir la probabilidad del evento: MFA o restricciones de acceso."
            ],
            [
              "Detect · Detección",
              "Identificar actividad anómala: registros y alertas."
            ],
            [
              "Recover · Recuperación",
              "Restaurar operaciones: copias probadas y procedimientos."
            ]
          ],
          "caption": "No es una secuencia rígida: las tres capacidades operan de forma complementaria."
        },
        {
          "kind": "p",
          "text": "La defensa en profundidad no consiste solo en impedir acciones. También necesita reconocer fallos e incidentes, responder a ellos y recuperar el funcionamiento cuando sea necesario."
        },
        {
          "kind": "note",
          "text": "Un control puede cumplir varias funciones dependiendo de cómo se configure y utilice."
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
          "id": "control-detect",
          "type": "choice",
          "prompt": "Una alerta informa de múltiples intentos de acceso anómalos. ¿Qué función cumple principalmente?",
          "options": [
            "Prevención",
            "Detección",
            "Recuperación"
          ],
          "answers": [
            "Detección"
          ],
          "hint": "La alerta identifica un evento.",
          "explanation": "Una alerta es una capacidad de detección."
        },
        {
          "id": "control-recovery",
          "type": "choice",
          "prompt": "¿Qué control cumple principalmente una función de recuperación?",
          "options": [
            "Copia de seguridad con restauración comprobada.",
            "Una política de contraseñas.",
            "Un aviso de acceso denegado."
          ],
          "answers": [
            "Copia de seguridad con restauración comprobada."
          ],
          "hint": "La medida debe ayudar a restablecer el sistema.",
          "explanation": "Las copias recuperables contribuyen a restaurar datos y operaciones."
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
    "Una protección sólida combina prevención, detección y recuperación, no solo bloqueo."
  ],
  "closing": ""
};
