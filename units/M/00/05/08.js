ACADEMY.units["M.00.05.08"] = {
  "id": "M.00.05.08",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Users & Accounts",
  "subtitle": "Identidades del sistema",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir personas, cuentas y cuentas de servicio."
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
              "Cuenta personal",
              "Identidad de una persona"
            ],
            [
              "Cuenta de servicio",
              "Identidad usada por software o servicio"
            ],
            [
              "Cuenta administrativa",
              "Identidad con facultades de administración"
            ]
          ],
          "caption": "Una cuenta es una identidad lógica; no necesariamente representa a una persona.",
          "root": "Accounts"
        },
        {
          "kind": "p",
          "text": "El sistema asigna identidades a cuentas para controlar acciones. Linux utiliza identificadores numéricos UID; Windows emplea SID en su modelo de seguridad. El nombre visible no basta siempre para identificar inequívocamente una cuenta."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Nombre",
              "Etiqueta legible"
            ],
            [
              "Identificador",
              "Referencia de seguridad usada por el OS"
            ]
          ],
          "caption": "Los nombres pueden cambiar o coincidir en ámbitos distintos."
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
          "id": "account",
          "type": "choice",
          "prompt": "¿Una cuenta de servicio debe representar a una persona?",
          "options": [
            "Sí",
            "No",
            "Solo si tiene nombre"
          ],
          "answers": [
            "No"
          ],
          "hint": "Piensa en software que necesita identidad.",
          "explanation": "Los servicios pueden utilizar cuentas propias."
        },
        {
          "id": "account-id",
          "type": "choice",
          "prompt": "¿Cuál es el identificador de usuario en Linux?",
          "options": [
            "PID",
            "UID",
            "PPID"
          ],
          "answers": [
            "UID"
          ],
          "hint": "User ID.",
          "explanation": "UID identifica al usuario en Linux."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — credentials(7)",
      "url": "https://man7.org/linux/man-pages/man7/credentials.7.html",
      "description": "Identificadores de procesos, usuarios y grupos."
    },
    {
      "title": "Microsoft Learn — Access tokens",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens",
      "description": "Identidad, grupos y privilegios del contexto de ejecución."
    }
  ],
  "essentials": [
    "Una cuenta es una identidad lógica identificada por el sistema."
  ],
  "closing": ""
};
