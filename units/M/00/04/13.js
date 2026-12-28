ACADEMY.units["M.00.04.13"] = {
  "id": "M.00.04.13",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Windows Shells",
  "subtitle": "CMD, PowerShell y terminal",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar las interfaces de línea de comandos en Windows."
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
              "cmd.exe",
              "Intérprete tradicional de comandos"
            ],
            [
              "PowerShell",
              "Shell y lenguaje de automatización basado en objetos"
            ]
          ],
          "caption": "Ambos pueden aparecer dentro de una aplicación de terminal."
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local",
            "Entorno"
          ],
          "rows": [
            [
              "ver",
              "CMD: versión del OS"
            ],
            [
              "Get-Location",
              "PowerShell: ubicación actual"
            ],
            [
              "Get-ComputerInfo",
              "PowerShell en Windows: propiedades del equipo y OS"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Windows Terminal es una aplicación que puede alojar diferentes shells. PowerShell no es lo mismo que CMD: su canalización normalmente transmite objetos entre cmdlets. Los comandos no son siempre intercambiables."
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
          "id": "win-shell",
          "type": "choice",
          "prompt": "¿Cuál es un cmdlet de PowerShell?",
          "options": [
            "ver",
            "Get-Location",
            "C:\\Windows"
          ],
          "answers": [
            "Get-Location"
          ],
          "hint": "Busca la forma Verbo-Sustantivo.",
          "explanation": "Get-Location es un cmdlet de PowerShell."
        },
        {
          "id": "win-terminal",
          "type": "choice",
          "prompt": "¿Windows Terminal y PowerShell son exactamente lo mismo?",
          "options": [
            "No, uno puede alojar al otro",
            "Sí",
            "Sí, si muestran texto"
          ],
          "answers": [
            "No, uno puede alojar al otro"
          ],
          "hint": "Recuerda la distinción terminal/intérprete.",
          "explanation": "Windows Terminal aloja shells; PowerShell interpreta comandos."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — What is PowerShell?",
      "url": "https://learn.microsoft.com/en-us/powershell/scripting/overview",
      "description": "Shell, lenguaje y plataforma de automatización."
    },
    {
      "title": "Microsoft Learn — Get-ComputerInfo",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-computerinfo",
      "description": "Consulta de propiedades del sistema operativo en Windows."
    }
  ],
  "essentials": [
    "CMD y PowerShell son shells diferentes; el terminal los puede alojar."
  ],
  "closing": ""
};
