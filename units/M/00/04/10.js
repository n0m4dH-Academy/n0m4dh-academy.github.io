ACADEMY.units["M.00.04.10"] = {
  "id": "M.00.04.10",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Windows Editions & Versions",
  "subtitle": "Identificar el entorno Windows",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar familia, edición, versión y compilación."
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
              "Familia",
              "Windows cliente o Windows Server"
            ],
            [
              "Edición",
              "Por ejemplo, Pro o Enterprise"
            ],
            [
              "Versión / build",
              "Identificación de la versión y compilación"
            ],
            [
              "Estado de mantenimiento",
              "Actualizaciones y ciclo de soporte"
            ]
          ],
          "caption": "La ficha de un activo debe identificar el sistema con suficiente precisión.",
          "root": "Windows"
        },
        {
          "kind": "p",
          "text": "Windows cliente y Windows Server tienen usos y características diferenciados. Una auditoría necesita la versión y compilación exactas, edición cuando sea relevante y estado de mantenimiento. El nombre comercial no basta."
        },
        {
          "kind": "note",
          "text": "En una máquina Windows propia, winver muestra información de versión. Get-ComputerInfo permite consultar más propiedades desde Windows PowerShell 5.1 o PowerShell compatible en Windows."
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
          "id": "win-ver",
          "type": "choice",
          "prompt": "¿Qué dato permite diferenciar compilaciones de una misma versión?",
          "options": [
            "Nombre de la carpeta personal",
            "Build",
            "Tamaño de pantalla"
          ],
          "answers": [
            "Build"
          ],
          "hint": "Busca un identificador de compilación.",
          "explanation": "El build identifica una compilación del sistema."
        },
        {
          "id": "win-platform",
          "type": "choice",
          "prompt": "¿Windows Server y Windows cliente son exactamente el mismo producto?",
          "options": [
            "No, tienen funciones y ciclos de mantenimiento diferentes",
            "Sí",
            "Sí si el escritorio es parecido"
          ],
          "answers": [
            "No, tienen funciones y ciclos de mantenimiento diferentes"
          ],
          "hint": "Distingue el rol del sistema, no su apariencia.",
          "explanation": "Las familias tienen usos y mantenimiento diferenciados."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — Windows release health",
      "url": "https://learn.microsoft.com/en-us/windows/release-health/",
      "description": "Información de versiones, compilaciones y mantenimiento de Windows."
    },
    {
      "title": "Microsoft Learn — Get-ComputerInfo",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-computerinfo",
      "description": "Consulta de propiedades del sistema operativo en Windows."
    }
  ],
  "essentials": [
    "Para evaluar un Windows, identifica familia, edición, versión y build."
  ],
  "closing": ""
};
