ACADEMY.units["M.00.04.15"] = {
  "id": "M.00.04.15",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Case Study · OS Inventory",
  "subtitle": "Reconocimiento local en dos máquinas ficticias",
  "duration": "6–8 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Construir una ficha básica de sistema operativo sin modificar activos."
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
              "Scope",
              "Dos máquinas de laboratorio propias o autorizadas"
            ],
            [
              "Identificación",
              "Familia, edición/distribución, versión y build/kernel"
            ],
            [
              "Contexto",
              "Servicios, zonas de configuración y registros accesibles"
            ],
            [
              "Evidencia",
              "Fecha, origen, datos observados y limitaciones"
            ]
          ],
          "caption": "Reconocimiento local de solo lectura."
        },
        {
          "kind": "table",
          "headers": [
            "Dato",
            "Linux (VM ficticia)",
            "Windows (VM ficticia)"
          ],
          "rows": [
            [
              "Identidad",
              "Kali Linux",
              "Windows 11 Pro"
            ],
            [
              "Versión técnica",
              "Kernel identificado con uname -r",
              "Build identificado con winver o Get-ComputerInfo"
            ],
            [
              "Servicios / eventos",
              "systemctl / journalctl si usa systemd",
              "Get-Service / Get-WinEvent"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "En tu propio laboratorio puedes completar una ficha consultando los datos anteriores. No necesitas hacerlo para responder a esta unidad. Conserva los valores observados, no supongas versiones ni identidades. La identificación por sí sola no prueba una vulnerabilidad."
        },
        {
          "kind": "note",
          "text": "En M.00.05 profundizaremos en archivos, procesos, permisos y usuarios."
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
          "id": "case-linux",
          "type": "choice",
          "prompt": "¿Qué par de consultas permite identificar distribución y kernel Linux?",
          "options": [
            "pwd y Get-Service",
            "winver y Get-WinEvent",
            "cat /etc/os-release y uname -r"
          ],
          "answers": [
            "cat /etc/os-release y uname -r"
          ],
          "hint": "Necesitas identidad de distribución y versión del núcleo.",
          "explanation": "Ambas consultas proporcionan datos distintos y complementarios."
        },
        {
          "id": "case-win",
          "type": "choice",
          "prompt": "¿Qué permite justificar la identificación de una compilación Windows?",
          "options": [
            "Un dato observado mediante winver o Get-ComputerInfo",
            "El color de la pantalla",
            "Una suposición por el nombre del equipo"
          ],
          "answers": [
            "Un dato observado mediante winver o Get-ComputerInfo"
          ],
          "hint": "Busca evidencia directa y verificable.",
          "explanation": "La identificación debe apoyarse en resultados observados."
        },
        {
          "id": "case-scope",
          "type": "choice",
          "prompt": "¿Detectar un sistema operativo antiguo confirma automáticamente una vulnerabilidad explotable?",
          "options": [
            "Sí",
            "No, hay que comprobar configuración, mantenimiento y evidencia",
            "Sí, si está en una VM"
          ],
          "answers": [
            "No, hay que comprobar configuración, mantenimiento y evidencia"
          ],
          "hint": "Recuerda distinguir activo, exposición, vulnerabilidad y riesgo.",
          "explanation": "La versión es una pista; la conclusión exige validación contextual."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "systemd — os-release",
      "url": "https://www.freedesktop.org/software/systemd/man/latest/os-release.html",
      "description": "Datos de identificación del sistema operativo."
    },
    {
      "title": "Microsoft Learn — Get-ComputerInfo",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-computerinfo",
      "description": "Consulta de propiedades del sistema operativo en Windows."
    },
    {
      "title": "systemd — systemctl",
      "url": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
      "description": "Consulta del estado de unidades y servicios."
    },
    {
      "title": "Microsoft Learn — Get-Service",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service",
      "description": "Consulta del estado de servicios de Windows."
    }
  ],
  "essentials": [
    "Primero identifica el sistema y su contexto; después investiga posibles debilidades con autorización."
  ],
  "closing": "Tema completado. Ya puedes reconocer las capas de un OS y documentar un entorno Linux o Windows. Puedes parar aquí."
};
