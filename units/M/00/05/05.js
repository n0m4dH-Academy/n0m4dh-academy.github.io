ACADEMY.units["M.00.05.05"] = {
  "id": "M.00.05.05",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Program & Process",
  "subtitle": "Del archivo a la ejecución",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar un programa almacenado de un proceso en ejecución."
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
              "Program",
              "Código y datos almacenados"
            ],
            [
              "Ejecución",
              "El OS crea un contexto de ejecución"
            ],
            [
              "Process",
              "Instancia con memoria, identidad y recursos"
            ]
          ],
          "caption": "El mismo programa puede ejecutarse en varios procesos."
        },
        {
          "kind": "p",
          "text": "Un proceso es una instancia de ejecución gestionada por el sistema operativo. Tiene recursos y un contexto de seguridad. Varias instancias de una aplicación pueden compartir código, pero no son necesariamente el mismo proceso."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Archivo ejecutable",
              "Existe incluso cuando no se ejecuta"
            ],
            [
              "Proceso",
              "Existe durante la ejecución"
            ]
          ],
          "caption": "No confundas programa y proceso."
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
          "id": "proc-program",
          "type": "choice",
          "prompt": "¿Cuál es una instancia en ejecución?",
          "options": [
            "Archivo ejecutable cerrado",
            "Proceso",
            "Directorio"
          ],
          "answers": [
            "Proceso"
          ],
          "hint": "Busca lo que utiliza recursos en ejecución.",
          "explanation": "Un proceso es una instancia de ejecución."
        },
        {
          "id": "proc-multi",
          "type": "choice",
          "prompt": "¿Puede un programa tener varias instancias en ejecución?",
          "options": [
            "No",
            "Solo en servidores",
            "Sí"
          ],
          "answers": [
            "Sí"
          ],
          "hint": "Imagina abrir dos instancias del mismo software.",
          "explanation": "El OS puede crear más de un proceso a partir del mismo programa."
        }
      ]
    }
  ],
  "references": [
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
    "Programa = código; proceso = instancia de ejecución."
  ],
  "closing": ""
};
