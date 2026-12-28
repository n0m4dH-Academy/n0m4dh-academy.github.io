ACADEMY.units["M.00.04.04"] = {
  "id": "M.00.04.04",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Boot Process",
  "subtitle": "Del encendido a un sistema operativo disponible",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer las etapas generales del arranque."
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
              "Firmware (UEFI/BIOS)",
              "Inicializa la plataforma"
            ],
            [
              "Boot manager / loader",
              "Selecciona o carga el sistema"
            ],
            [
              "Kernel",
              "Inicializa recursos y componentes"
            ],
            [
              "Inicialización del sistema",
              "Arrancan servicios y entorno de trabajo"
            ]
          ],
          "caption": "Secuencia general simplificada; los detalles varían entre sistemas."
        },
        {
          "kind": "p",
          "text": "En Linux es común que un cargador como GRUB inicie el kernel y que un sistema init como systemd organice servicios. Windows emplea su propio gestor y cargador de arranque. Un fallo antes de cargar el kernel no es lo mismo que un fallo de una aplicación."
        },
        {
          "kind": "note",
          "text": "Durante una auditoría, identifica en qué fase aparece un problema; no modifiques el arranque sin autorización."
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
          "id": "boot-first",
          "type": "choice",
          "prompt": "¿Qué interviene antes de que arranque el sistema operativo?",
          "options": [
            "El editor de texto",
            "El navegador",
            "El firmware"
          ],
          "answers": [
            "El firmware"
          ],
          "hint": "Piensa en la primera capa tras encender la máquina.",
          "explanation": "El firmware prepara la plataforma."
        },
        {
          "id": "boot-service",
          "type": "choice",
          "prompt": "¿Qué etapa corresponde a poner en marcha servicios del sistema?",
          "options": [
            "Inicialización del sistema",
            "Apagado del monitor",
            "Creación de un documento"
          ],
          "answers": [
            "Inicialización del sistema"
          ],
          "hint": "Busca la etapa posterior al inicio del kernel.",
          "explanation": "La inicialización organiza el arranque de servicios."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — Windows startup",
      "url": "https://learn.microsoft.com/en-us/windows/client-management/advanced-troubleshooting-boot-problems",
      "description": "Fases de arranque de Windows."
    },
    {
      "title": "Debian Reference — System initialization",
      "url": "https://www.debian.org/doc/manuals/debian-reference/ch03.en.html",
      "description": "Inicialización y administración de servicios en Debian."
    }
  ],
  "essentials": [
    "El arranque va del firmware al cargador, kernel e inicialización."
  ],
  "closing": ""
};
