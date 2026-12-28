ACADEMY.units["M.00.04.14"] = {
  "id": "M.00.04.14",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Windows Services & Event Logs",
  "subtitle": "Funciones en segundo plano y evidencias",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer herramientas de consulta de servicios y eventos de Windows."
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
              "Services",
              "Funciones gestionadas por el sistema"
            ],
            [
              "Service Control Manager",
              "Coordina el estado de servicios"
            ],
            [
              "Event Logs",
              "Registros como System, Application y Security"
            ]
          ],
          "caption": "El estado actual y el historial de eventos aportan información distinta.",
          "root": "Windows"
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local (PowerShell)",
            "Qué muestra"
          ],
          "rows": [
            [
              "Get-Service",
              "Estado y nombre de servicios accesibles"
            ],
            [
              "Get-WinEvent -LogName System -MaxEvents 5",
              "Hasta cinco eventos recientes del registro System"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Event Viewer permite consultar registros gráficamente. Los eventos disponibles dependen de la configuración, retención y permisos. Un servicio detenido no implica por sí mismo una vulnerabilidad."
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
          "id": "win-svc",
          "type": "choice",
          "prompt": "¿Qué cmdlet consulta servicios?",
          "options": [
            "Get-Location",
            "ver",
            "Get-Service"
          ],
          "answers": [
            "Get-Service"
          ],
          "hint": "Busca el sustantivo Service.",
          "explanation": "Get-Service devuelve información sobre servicios."
        },
        {
          "id": "win-events",
          "type": "choice",
          "prompt": "¿Qué herramienta consulta eventos históricos?",
          "options": [
            "Get-Location",
            "Get-WinEvent",
            "El árbol de carpetas por sí solo"
          ],
          "answers": [
            "Get-WinEvent"
          ],
          "hint": "Busca Event.",
          "explanation": "Get-WinEvent recupera eventos de registros accesibles."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — Get-Service",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service",
      "description": "Consulta del estado de servicios de Windows."
    },
    {
      "title": "Microsoft Learn — Get-WinEvent",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.diagnostics/get-winevent",
      "description": "Consulta de registros y proveedores de eventos."
    }
  ],
  "essentials": [
    "Consulta el estado de los servicios y los eventos sin confundirlos con hallazgos."
  ],
  "closing": ""
};
