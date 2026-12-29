ACADEMY.units["M.00.05.17"] = {
  "id": "M.00.05.17",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Case Study · Access Review",
  "subtitle": "Quién puede hacer qué y sobre qué",
  "duration": "6–8 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Integrar archivos, procesos, identidades y permisos en una revisión de acceso."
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
              "Identidad",
              "Cuenta revisora del laboratorio"
            ],
            [
              "Proceso",
              "Editor ejecutado como esa cuenta"
            ],
            [
              "Objeto",
              "informe.txt"
            ],
            [
              "Control",
              "Permisos o DACL"
            ],
            [
              "Evidencia",
              "Identidad, permisos, operación requerida y limitaciones"
            ]
          ],
          "caption": "Escenario ficticio de revisión de solo lectura."
        },
        {
          "kind": "table",
          "headers": [
            "Entorno",
            "Observación hipotética"
          ],
          "rows": [
            [
              "Linux",
              "Owner arya, grupo laboratorio, modo 640; cuenta revisora pertenece a laboratorio y no es propietaria"
            ],
            [
              "Windows",
              "Una ACE permite Read al grupo Revisión; no se han evaluado las demás reglas"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "En Linux, según el modo básico y sin restricciones adicionales, la revisora puede leer, pero no escribir el archivo. En Windows, la ACE de lectura es una evidencia parcial; hay que evaluar el contexto, el resto de reglas y controles."
        },
        {
          "kind": "note",
          "text": "En una VM propia puedes consultar id, ls -l, ps y, en Windows, whoami, Get-Process y Get-Acl sobre un archivo de prueba. No necesitas cambiar permisos ni ejecutar pruebas sobre sistemas ajenos."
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
          "id": "review-linux",
          "type": "choice",
          "prompt": "Según el modo 640 y las condiciones del ejemplo Linux, ¿qué acceso tiene la revisora?",
          "options": [
            "Lectura, no escritura",
            "Lectura y escritura",
            "Ejecución únicamente"
          ],
          "answers": [
            "Lectura, no escritura"
          ],
          "hint": "El grupo tiene cifra 4.",
          "explanation": "El grupo obtiene lectura por el modo básico."
        },
        {
          "id": "review-windows",
          "type": "choice",
          "prompt": "¿La ACE Read de Windows demuestra acceso efectivo sin más comprobaciones?",
          "options": [
            "Sí",
            "Sí si es heredada",
            "No, es evidencia parcial"
          ],
          "answers": [
            "No, es evidencia parcial"
          ],
          "hint": "Recuerda la unidad de acceso efectivo.",
          "explanation": "Hay que evaluar el contexto y todas las reglas relevantes."
        },
        {
          "id": "review-evidence",
          "type": "choice",
          "prompt": "¿Qué debe registrar una auditora?",
          "options": [
            "Solo el nombre del archivo",
            "Identidad, objeto, controles, operación y limitaciones",
            "Una afirmación sin evidencias"
          ],
          "answers": [
            "Identidad, objeto, controles, operación y limitaciones"
          ],
          "hint": "Describe quién, qué, cómo y qué falta comprobar.",
          "explanation": "Esos elementos permiten justificar una conclusión reproducible."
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
      "title": "Linux manual — chmod(2)",
      "url": "https://man7.org/linux/man-pages/man2/chmod.2.html",
      "description": "Bits de modo y permisos."
    },
    {
      "title": "Microsoft Learn — Get-Acl",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-acl",
      "description": "Consulta de descriptores de seguridad."
    },
    {
      "title": "Microsoft Learn — How DACLs control access",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object",
      "description": "Evaluación de solicitudes de acceso por DACL."
    }
  ],
  "essentials": [
    "Identidad + proceso + objeto + operación + reglas = evaluación de acceso contextual."
  ],
  "closing": "Tema completado. Ya puedes relacionar identidades, procesos y objetos con decisiones de acceso. Puedes parar aquí."
};
