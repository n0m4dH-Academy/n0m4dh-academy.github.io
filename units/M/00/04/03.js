ACADEMY.units["M.00.04.03"] = {
  "id": "M.00.04.03",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "System Resources",
  "subtitle": "Cómo se distribuyen los recursos",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Identificar los principales recursos gestionados por el OS."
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
              "CPU",
              "Tiempo de ejecución"
            ],
            [
              "RAM",
              "Memoria de trabajo"
            ],
            [
              "Storage",
              "Datos persistentes"
            ],
            [
              "I/O y red",
              "Comunicación con dispositivos y otros sistemas"
            ]
          ],
          "caption": "Los programas reciben recursos a través del sistema.",
          "root": "Operating system"
        },
        {
          "kind": "p",
          "text": "El OS coordina recursos compartidos. Una aplicación puede competir con otras por CPU o memoria. La RAM y el almacenamiento no son equivalentes: la primera se utiliza como memoria de trabajo y el segundo conserva datos de forma persistente."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "RAM",
              "Espacio temporal de trabajo"
            ],
            [
              "Storage",
              "Espacio persistente para datos"
            ]
          ],
          "caption": "Ejemplo: editar un fichero utiliza memoria; guardarlo utiliza almacenamiento."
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
          "id": "res-ram",
          "type": "choice",
          "prompt": "¿Qué recurso usa un programa como memoria de trabajo?",
          "options": [
            "Monitor",
            "RAM",
            "Teclado"
          ],
          "answers": [
            "RAM"
          ],
          "hint": "Piensa en datos que se manipulan mientras el programa trabaja.",
          "explanation": "La RAM proporciona memoria de trabajo."
        },
        {
          "id": "res-cpu",
          "type": "choice",
          "prompt": "Una tarea utiliza mucho tiempo de cálculo. ¿Qué recurso está ocupando principalmente?",
          "options": [
            "CPU",
            "La ruta del fichero",
            "El nombre del usuario"
          ],
          "answers": [
            "CPU"
          ],
          "hint": "Busca el componente que ejecuta instrucciones.",
          "explanation": "La CPU ejecuta las instrucciones."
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
    "El OS reparte CPU, memoria, almacenamiento y acceso a dispositivos."
  ],
  "closing": ""
};
