ACADEMY.units["M.00.04.02"] = {
  "id": "M.00.04.02",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Kernel & User Space",
  "subtitle": "Separar el núcleo de los programas",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar kernel, espacio de usuario e interfaz entre ambos."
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
              "User space",
              "Aplicaciones y herramientas"
            ],
            [
              "System call / interfaz del OS",
              "Solicitud controlada de un servicio"
            ],
            [
              "Kernel",
              "Núcleo que gestiona recursos privilegiados"
            ],
            [
              "Hardware",
              "Dispositivos físicos o virtuales"
            ]
          ],
          "caption": "Una aplicación solicita operaciones al núcleo mediante interfaces del sistema."
        },
        {
          "kind": "p",
          "text": "El kernel es el núcleo del OS. Normalmente las aplicaciones se ejecutan en modo usuario, con restricciones; el modo kernel permite realizar operaciones privilegiadas. Esta separación ayuda a aislar fallos y limitar accesos."
        },
        {
          "kind": "note",
          "text": "Modo kernel no significa cuenta de administrador. Una aplicación de un administrador normalmente sigue ejecutándose en modo usuario."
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
          "id": "kernel",
          "type": "choice",
          "prompt": "¿Qué componente gestiona directamente operaciones privilegiadas del sistema?",
          "options": [
            "El escritorio",
            "Un documento",
            "El kernel"
          ],
          "answers": [
            "El kernel"
          ],
          "hint": "Identifica el núcleo.",
          "explanation": "El kernel implementa funciones centrales del OS."
        },
        {
          "id": "kernel-mode",
          "type": "choice",
          "prompt": "¿Un programa ejecutado por un administrador se ejecuta necesariamente en modo kernel?",
          "options": [
            "Sí",
            "No",
            "Solo con Windows"
          ],
          "answers": [
            "No"
          ],
          "hint": "Distingue privilegios de identidad de modo de CPU.",
          "explanation": "Una aplicación administrativa normalmente permanece en modo usuario."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux Kernel — User-space API",
      "url": "https://docs.kernel.org/userspace-api/index.html",
      "description": "Interfaz entre los programas y el kernel de Linux."
    },
    {
      "title": "Microsoft Learn — User mode and kernel mode",
      "url": "https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode",
      "description": "Separación de modos de ejecución en Windows."
    }
  ],
  "essentials": [
    "Kernel = núcleo privilegiado; user space = entorno de ejecución de aplicaciones."
  ],
  "closing": ""
};
