ACADEMY.units["M.00.05.06"] = {
  "id": "M.00.05.06",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Process IDs & Relationships",
  "subtitle": "Identidad y árbol de procesos",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Interpretar PID y relación padre-hijo."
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
              "PID 410",
              "Proceso hijo: editor"
            ],
            [
              "PID 411",
              "Proceso hijo: utilidad"
            ]
          ],
          "caption": "Ejemplo ficticio; en Linux los procesos tienen una relación de parentesco.",
          "root": "Proceso padre · PID 400"
        },
        {
          "kind": "p",
          "text": "PID identifica un proceso dentro de su contexto de identificación mientras existe. PPID identifica su padre actual en Linux. El PID puede reutilizarse tras la terminación. Un árbol de procesos describe relaciones, no una garantía de confianza."
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local",
            "Resultado"
          ],
          "rows": [
            [
              "Linux: ps -eo pid,ppid,comm",
              "Identificadores, padres y nombres"
            ],
            [
              "PowerShell: Get-Process",
              "Procesos y sus identificadores"
            ]
          ]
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
          "id": "pid",
          "type": "choice",
          "prompt": "¿Qué significa PID?",
          "options": [
            "Identificador de proceso",
            "Permiso del directorio",
            "Identificador de discos"
          ],
          "answers": [
            "Identificador de proceso"
          ],
          "hint": "Process ID.",
          "explanation": "Identifica un proceso."
        },
        {
          "id": "ppid",
          "type": "choice",
          "prompt": "Si PID 411 tiene PPID 400, ¿qué indica?",
          "options": [
            "Que 411 es el padre de 400",
            "Que 400 es el padre actual de 411",
            "Que tienen los mismos permisos"
          ],
          "answers": [
            "Que 400 es el padre actual de 411"
          ],
          "hint": "PPID significa Parent Process ID.",
          "explanation": "400 identifica al padre actual."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — ps(1)",
      "url": "https://man7.org/linux/man-pages/man1/ps.1.html",
      "description": "Consulta de procesos activos."
    },
    {
      "title": "Linux manual — proc(5)",
      "url": "https://man7.org/linux/man-pages/man5/proc.5.html",
      "description": "Información del sistema y procesos."
    },
    {
      "title": "Microsoft Learn — Get-Process",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process",
      "description": "Consulta de procesos."
    }
  ],
  "essentials": [
    "PID identifica una instancia; PPID indica el padre actual en Linux."
  ],
  "closing": ""
};
