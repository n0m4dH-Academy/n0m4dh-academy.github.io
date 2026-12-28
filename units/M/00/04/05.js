ACADEMY.units["M.00.04.05"] = {
  "id": "M.00.04.05",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Linux Distributions",
  "subtitle": "Un kernel, diferentes ecosistemas",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir Linux como kernel y las distribuciones como sistemas completos."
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
              "Debian",
              "Sistema general y ecosistema APT"
            ],
            [
              "Ubuntu",
              "Distribución basada en Debian"
            ],
            [
              "Kali Linux",
              "Distribución basada en Debian orientada a seguridad"
            ],
            [
              "Fedora",
              "Otro ecosistema de distribución"
            ]
          ],
          "caption": "Distintas distribuciones utilizan el kernel Linux.",
          "root": "Linux kernel + software de sistema"
        },
        {
          "kind": "p",
          "text": "Una distribución reúne el kernel Linux, bibliotecas, herramientas, repositorios y configuración. Las versiones y políticas de mantenimiento pueden ser diferentes. Kali es útil como estación de auditoría; no representa todos los servidores Linux."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Kernel version",
              "Versión del núcleo ejecutado"
            ],
            [
              "Distribution release",
              "Identidad y versión de la distribución"
            ]
          ],
          "caption": "Son datos distintos para un inventario."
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
          "id": "distro-kali",
          "type": "choice",
          "prompt": "¿Kali Linux es una distribución o un kernel independiente de Linux?",
          "options": [
            "Un firmware",
            "Una distribución",
            "Un kernel sin Linux"
          ],
          "answers": [
            "Una distribución"
          ],
          "hint": "Sitúa Kali en el mapa de distribuciones.",
          "explanation": "Kali reúne Linux y un conjunto de herramientas."
        },
        {
          "id": "distro-vers",
          "type": "choice",
          "prompt": "¿La versión del kernel identifica por sí sola la distribución?",
          "options": [
            "Sí",
            "Solo en Debian",
            "No"
          ],
          "answers": [
            "No"
          ],
          "hint": "Varias distribuciones pueden utilizar versiones parecidas del núcleo.",
          "explanation": "Hay que identificar ambos datos."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Debian Reference",
      "url": "https://www.debian.org/doc/manuals/debian-reference/",
      "description": "Administración y estructura de un sistema Debian."
    },
    {
      "title": "systemd — os-release",
      "url": "https://www.freedesktop.org/software/systemd/man/latest/os-release.html",
      "description": "Datos de identificación del sistema operativo."
    }
  ],
  "essentials": [
    "Linux es el kernel; una distribución aporta el entorno completo."
  ],
  "closing": ""
};
