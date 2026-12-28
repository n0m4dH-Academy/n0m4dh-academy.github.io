ACADEMY.units["M.00.04.07"] = {
  "id": "M.00.04.07",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Linux Shell & Terminal",
  "subtitle": "La interfaz de texto",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Diferenciar terminal, shell y comando."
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
              "Terminal",
              "Ventana o interfaz de entrada y salida"
            ],
            [
              "Shell (Bash, Zsh…)",
              "Interpreta la instrucción"
            ],
            [
              "Comando",
              "Ejecuta una operación solicitada"
            ],
            [
              "Resultado",
              "Salida visible en el terminal"
            ]
          ],
          "caption": "El terminal y el shell cooperan, pero no son lo mismo."
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local",
            "Qué muestra"
          ],
          "rows": [
            [
              "pwd",
              "Directorio de trabajo actual"
            ],
            [
              "uname -r",
              "Versión del kernel en ejecución"
            ],
            [
              "cat /etc/os-release",
              "Identidad de la distribución, si existe el fichero"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Prueba estas consultas de solo lectura en tu propia VM Linux. Los resultados pueden variar. El módulo M.00.09 desarrollará el uso de CLI."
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
          "id": "shell",
          "type": "choice",
          "prompt": "¿Qué componente interpreta instrucciones como pwd?",
          "options": [
            "La pantalla",
            "El firmware",
            "El shell"
          ],
          "answers": [
            "El shell"
          ],
          "hint": "Piensa en el intérprete de comandos.",
          "explanation": "El shell interpreta el comando."
        },
        {
          "id": "shell-release",
          "type": "choice",
          "prompt": "¿Qué consulta identifica la distribución habitual?",
          "options": [
            "cat /etc/os-release",
            "uname -r",
            "pwd"
          ],
          "answers": [
            "cat /etc/os-release"
          ],
          "hint": "Busca el fichero que almacena identidad del OS.",
          "explanation": "os-release contiene datos de identificación de la distribución."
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
    "El terminal ofrece la interfaz; el shell interpreta instrucciones."
  ],
  "closing": ""
};
