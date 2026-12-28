ACADEMY.units["M.00.04.12"] = {
  "id": "M.00.04.12",
  "module": "M.00",
  "topic": "M.00.04",
  "title": "Windows Registry",
  "subtitle": "El mapa de configuración",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer la estructura de claves y valores del registro."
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
              "HKEY_LOCAL_MACHINE (HKLM)",
              "Configuración relacionada con el equipo"
            ],
            [
              "HKEY_CURRENT_USER (HKCU)",
              "Configuración del usuario actual"
            ]
          ],
          "caption": "Dos ramas habituales del registro, no una lista completa.",
          "root": "Windows Registry"
        },
        {
          "kind": "diagram",
          "mode": "steps",
          "items": [
            [
              "Hive / rama lógica",
              "Conjunto de información del registro"
            ],
            [
              "Key",
              "Estructura jerárquica"
            ],
            [
              "Value",
              "Dato asociado a una clave"
            ]
          ],
          "caption": "Modelo simplificado de organización."
        },
        {
          "kind": "p",
          "text": "El registro es una base de datos jerárquica de configuración. No es el único lugar donde Windows y sus aplicaciones guardan ajustes. En auditoría se puede consultar configuración pertinente, pero cambiar valores puede alterar el sistema."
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
          "id": "reg-hkcu",
          "type": "choice",
          "prompt": "¿Qué rama se relaciona con el usuario actual?",
          "options": [
            "HKCU",
            "HKLM",
            "C:"
          ],
          "answers": [
            "HKCU"
          ],
          "hint": "Current User significa usuario actual.",
          "explanation": "HKCU corresponde al contexto del usuario actual."
        },
        {
          "id": "reg-write",
          "type": "choice",
          "prompt": "En una revisión de solo lectura, ¿debemos cambiar valores del registro?",
          "options": [
            "Sí, para comprobarlos",
            "Sí, si parecen incorrectos",
            "No, salvo autorización y procedimiento explícitos"
          ],
          "answers": [
            "No, salvo autorización y procedimiento explícitos"
          ],
          "hint": "Distingue observar de cambiar.",
          "explanation": "La modificación es una acción distinta que requiere autorización."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — Registry",
      "url": "https://learn.microsoft.com/en-us/windows/win32/sysinfo/registry",
      "description": "Descripción del registro de Windows."
    }
  ],
  "essentials": [
    "El Registry almacena configuración en claves y valores."
  ],
  "closing": ""
};
