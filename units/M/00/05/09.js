ACADEMY.units["M.00.05.09"] = {
  "id": "M.00.05.09",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Groups",
  "subtitle": "Agrupar identidades para asignar acceso",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender cómo los grupos facilitan la gestión de permisos."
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
              "Arya",
              "Miembro del grupo laboratorio"
            ],
            [
              "Cuenta de revisión",
              "Miembro del grupo laboratorio"
            ],
            [
              "Permiso del grupo",
              "Lectura del directorio compartido"
            ]
          ],
          "caption": "Ejemplo ficticio: el grupo reúne identidades para aplicar reglas comunes.",
          "root": "Grupo laboratorio"
        },
        {
          "kind": "p",
          "text": "Los grupos permiten asignar permisos o facultades a conjuntos de cuentas. Linux usa GID para identificar grupos; Windows usa SID para usuarios y grupos. Una pertenencia no significa automáticamente que toda acción esté permitida."
        },
        {
          "kind": "table",
          "headers": [
            "Consulta local",
            "Qué muestra"
          ],
          "rows": [
            [
              "Linux: id",
              "UID, GID y grupos de la cuenta actual"
            ],
            [
              "Windows: whoami /groups",
              "Grupos del contexto de ejecución actual"
            ]
          ]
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
          "id": "group",
          "type": "choice",
          "prompt": "¿Qué ventaja ofrece un grupo?",
          "options": [
            "Asignar reglas comunes sin repetirlas cuenta por cuenta",
            "Eliminar la autenticación",
            "Convertir todos los miembros en administradores"
          ],
          "answers": [
            "Asignar reglas comunes sin repetirlas cuenta por cuenta"
          ],
          "hint": "Piensa en gestionar a varias cuentas juntas.",
          "explanation": "Una asignación al grupo simplifica la administración."
        },
        {
          "id": "group-id",
          "type": "choice",
          "prompt": "¿Qué identifica un GID en Linux?",
          "options": [
            "Un proceso",
            "Un fichero",
            "Un grupo"
          ],
          "answers": [
            "Un grupo"
          ],
          "hint": "Group ID.",
          "explanation": "GID identifica un grupo."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Linux manual — credentials(7)",
      "url": "https://man7.org/linux/man-pages/man7/credentials.7.html",
      "description": "Identificadores de procesos, usuarios y grupos."
    },
    {
      "title": "Microsoft Learn — whoami",
      "url": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/whoami",
      "description": "Consulta de identidad, grupos y privilegios."
    }
  ],
  "essentials": [
    "Con los grupos se administran accesos comunes a varias identidades."
  ],
  "closing": ""
};
