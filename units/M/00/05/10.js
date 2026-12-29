ACADEMY.units["M.00.05.10"] = {
  "id": "M.00.05.10",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Execution Identity & Privilege",
  "subtitle": "Quién ejecuta y con qué facultades",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Relacionar procesos, identidad efectiva y privilegios."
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
              "Cuenta",
              "Identidad autenticada"
            ],
            [
              "Contexto de ejecución",
              "Identificadores, grupos y privilegios"
            ],
            [
              "Proceso",
              "Solicita una operación"
            ],
            [
              "OS",
              "Evalúa si puede realizarla"
            ]
          ],
          "caption": "El contexto efectivo determina qué facultades tiene la ejecución."
        },
        {
          "kind": "p",
          "text": "En Linux los identificadores efectivos y otros mecanismos, como capacidades, participan en las comprobaciones. En Windows un token de acceso contiene información de identidad, grupos y privilegios. UAC puede distinguir contextos elevados y no elevados."
        },
        {
          "kind": "note",
          "text": "root y administración de Windows tienen facultades amplias, pero privilegios, políticas y restricciones concretas importan. Aplica mínimo privilegio; no eleves por comodidad."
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
          "id": "exec-token",
          "type": "choice",
          "prompt": "¿Qué contiene un token de acceso de Windows?",
          "options": [
            "Solo el PID",
            "Identidad, grupos y privilegios",
            "Solo el contenido de un archivo"
          ],
          "answers": [
            "Identidad, grupos y privilegios"
          ],
          "hint": "Piensa en la ficha de seguridad del proceso.",
          "explanation": "El token representa su contexto de seguridad."
        },
        {
          "id": "exec-least",
          "type": "choice",
          "prompt": "¿Por qué ejecutar una consulta normal sin elevación?",
          "options": [
            "Para aplicar mínimo privilegio",
            "Para eliminar los logs",
            "Para ocultar la identidad"
          ],
          "answers": [
            "Para aplicar mínimo privilegio"
          ],
          "hint": "Conecta con M.00.02.",
          "explanation": "Usar solo las facultades necesarias reduce consecuencias de errores."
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
    "El acceso depende del contexto efectivo del proceso, no solo del nombre de la cuenta."
  ],
  "closing": ""
};
