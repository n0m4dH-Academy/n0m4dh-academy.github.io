ACADEMY.units["M.00.05.07"] = {
  "id": "M.00.05.07",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Process Lifecycle & Threads",
  "subtitle": "Qué hace un proceso mientras existe",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer el ciclo de ejecución y la función de los hilos."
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
              "Creación",
              "Se establece el contexto"
            ],
            [
              "Ejecución o espera",
              "Los hilos ejecutan instrucciones o esperan recursos"
            ],
            [
              "Terminación",
              "El proceso finaliza y el OS gestiona su liberación"
            ]
          ],
          "caption": "Modelo simplificado: ejecución y espera pueden alternarse repetidamente."
        },
        {
          "kind": "p",
          "text": "Un thread (hilo) es una unidad de ejecución dentro de un proceso. Los hilos de un mismo proceso suelen compartir su espacio de memoria, aunque cada uno dispone de su propio contexto de ejecución. Un proceso en espera no está necesariamente fallando."
        },
        {
          "kind": "note",
          "text": "Consultar estado o consumo es observación. Terminar procesos, reiniciar servicios o modificar prioridades puede afectar a disponibilidad."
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
          "id": "thread",
          "type": "choice",
          "prompt": "¿Qué comparten normalmente los hilos de un mismo proceso?",
          "options": [
            "Todos los datos de otros procesos",
            "El mismo archivo de configuración de cualquier sistema",
            "El espacio de memoria del proceso"
          ],
          "answers": [
            "El espacio de memoria del proceso"
          ],
          "hint": "Están dentro del mismo contexto de proceso.",
          "explanation": "Los hilos comparten buena parte de sus recursos."
        },
        {
          "id": "proc-wait",
          "type": "choice",
          "prompt": "¿Un proceso esperando entrada está necesariamente averiado?",
          "options": [
            "No",
            "Sí",
            "Solo en Windows"
          ],
          "answers": [
            "No"
          ],
          "hint": "Esperar puede formar parte del ciclo normal.",
          "explanation": "La espera puede ser un estado normal de ejecución."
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
      "title": "Microsoft Learn — Processes and threads",
      "url": "https://learn.microsoft.com/en-us/windows/win32/procthread/processes-and-threads",
      "description": "Conceptos de procesos e hilos."
    }
  ],
  "essentials": [
    "El proceso contiene recursos; los hilos ejecutan instrucciones dentro de él."
  ],
  "closing": ""
};
