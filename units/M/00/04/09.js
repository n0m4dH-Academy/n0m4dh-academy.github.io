ACADEMY.units["M.00.04.09"] = {
  "id": "M.00.04.09",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Linux Services & Logs",
  "subtitle": "Qué está funcionando y qué ha ocurrido",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir estado de un servicio y sus eventos registrados."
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
              "Service / daemon",
              "Programa que ofrece una función, a menudo en segundo plano"
            ],
            [
              "Service manager",
              "Gestiona su estado"
            ],
            [
              "Logs",
              "Registro de eventos observados"
            ]
          ],
          "caption": "En sistemas con systemd, las unidades de servicio y el journal permiten obtener información.",
          "root": "Linux"
        },
        {
          "kind": "table",
          "headers": [
            "Consulta de solo lectura (systemd)",
            "Resultado"
          ],
          "rows": [
            [
              "systemctl list-units --type=service",
              "Unidades de servicio cargadas según el filtro predeterminado"
            ],
            [
              "journalctl -n 10 --no-pager",
              "Hasta 10 entradas recientes accesibles del journal"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "No todos los sistemas Linux usan systemd y no todos los logs están en el journal. La visibilidad puede depender de permisos y configuración. Una ausencia de registros no prueba que no hayan ocurrido eventos."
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
          "id": "lnx-service",
          "type": "choice",
          "prompt": "¿Qué consulta el estado de unidades de servicio en systemd?",
          "options": [
            "systemctl",
            "pwd",
            "uname"
          ],
          "answers": [
            "systemctl"
          ],
          "hint": "Busca la herramienta del gestor de servicios.",
          "explanation": "systemctl permite consultar las unidades."
        },
        {
          "id": "lnx-logs",
          "type": "choice",
          "prompt": "¿No ver un evento demuestra que nunca ocurrió?",
          "options": [
            "Sí",
            "Solo si el servicio está activo",
            "No, puede faltar registro o acceso"
          ],
          "answers": [
            "No, puede faltar registro o acceso"
          ],
          "hint": "Distingue ausencia de evidencia de evidencia de ausencia.",
          "explanation": "La retención, configuración y permisos condicionan la visibilidad."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "systemd — systemctl",
      "url": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
      "description": "Consulta del estado de unidades y servicios."
    },
    {
      "title": "systemd — journalctl",
      "url": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
      "description": "Consulta de registros del journal."
    },
    {
      "title": "Debian Reference — System initialization",
      "url": "https://www.debian.org/doc/manuals/debian-reference/ch03.en.html",
      "description": "Inicialización y administración de servicios en Debian."
    }
  ],
  "essentials": [
    "Servicios muestran funciones y estados; logs muestran eventos registrados."
  ],
  "closing": ""
};
