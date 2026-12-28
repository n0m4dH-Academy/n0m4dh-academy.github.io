ACADEMY.units["M.00.04.01"] = {
  "id": "M.00.04.01",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Operating System",
  "subtitle": "La capa que conecta software y hardware",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender la función de un sistema operativo."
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
              "Usuario",
              "Solicita una acción"
            ],
            [
              "Aplicación",
              "Por ejemplo, un editor"
            ],
            [
              "Operating system",
              "Organiza y controla los recursos"
            ],
            [
              "Hardware",
              "CPU, RAM, almacenamiento y dispositivos"
            ]
          ],
          "caption": "Representación de capas: las aplicaciones utilizan servicios del sistema operativo."
        },
        {
          "kind": "p",
          "text": "Un sistema operativo (OS) permite ejecutar programas, gestionar recursos y establecer mecanismos de aislamiento y acceso. Linux y Windows organizan estas funciones de formas diferentes, pero resuelven necesidades similares."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Sin OS de propósito general",
              "El software necesita gestionar directamente muchos recursos"
            ],
            [
              "Con OS",
              "Las aplicaciones utilizan interfaces y servicios comunes"
            ]
          ],
          "caption": "Modelo simplificado."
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
          "id": "os-layer",
          "type": "choice",
          "prompt": "¿Qué capa asigna recursos a las aplicaciones?",
          "options": [
            "El teclado",
            "El sistema operativo",
            "El archivo de texto"
          ],
          "answers": [
            "El sistema operativo"
          ],
          "hint": "Busca la capa que conecta aplicaciones y hardware.",
          "explanation": "El sistema operativo administra los recursos."
        },
        {
          "id": "os-common",
          "type": "choice",
          "prompt": "¿Linux y Windows comparten funciones básicas?",
          "options": [
            "Sí, ambos gestionan recursos y ejecución",
            "No",
            "Solo si tienen el mismo escritorio"
          ],
          "answers": [
            "Sí, ambos gestionan recursos y ejecución"
          ],
          "hint": "Distingue función de aspecto visual.",
          "explanation": "Ambos son familias de sistemas operativos."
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
    "El OS coordina las aplicaciones y los recursos de la máquina."
  ],
  "closing": ""
};
