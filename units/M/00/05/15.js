ACADEMY.units["M.00.05.15"] = {
  "id": "M.00.05.15",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Windows ACLs & ACEs",
  "subtitle": "Reglas de acceso por identidad",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir DACL y entradas ACE de un objeto Windows."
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
              "ACE 1",
              "Grupo Lectura → Allow Read"
            ],
            [
              "ACE 2",
              "Grupo Edición → Allow Modify"
            ],
            [
              "ACE 3",
              "Otra regla → derechos específicos"
            ]
          ],
          "caption": "Ejemplo simplificado de reglas; no representa todos los detalles de evaluación.",
          "root": "DACL del archivo"
        },
        {
          "kind": "p",
          "text": "En Windows, el descriptor de seguridad de un objeto puede contener una DACL que define reglas de acceso. Cada ACE puede identificar una cuenta o grupo mediante SID, derechos y tipo de regla. Una SACL tiene otra función, relacionada entre otras cosas con auditoría."
        },
        {
          "kind": "table",
          "headers": [
            "Consulta de solo lectura",
            "Resultado"
          ],
          "rows": [
            [
              "Get-Acl .\\informe.txt",
              "Descriptor de seguridad accesible del archivo"
            ],
            [
              "Explorador → Propiedades → Seguridad",
              "Consulta de configuración y permisos"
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
          "id": "acl-ace",
          "type": "choice",
          "prompt": "¿Qué es una ACE?",
          "options": [
            "Un proceso de Windows",
            "Una ruta absoluta",
            "Una entrada de control de acceso"
          ],
          "answers": [
            "Una entrada de control de acceso"
          ],
          "hint": "Access Control Entry.",
          "explanation": "Es una regla individual que participa en la evaluación."
        },
        {
          "id": "acl-tool",
          "type": "choice",
          "prompt": "¿Qué cmdlet consulta el descriptor de seguridad?",
          "options": [
            "Get-Acl",
            "Get-Process",
            "Get-Location"
          ],
          "answers": [
            "Get-Acl"
          ],
          "hint": "ACL está en su nombre.",
          "explanation": "Get-Acl consulta información del descriptor."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — Access control lists",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-lists",
      "description": "ACL y entradas de control de acceso."
    },
    {
      "title": "Microsoft Learn — Get-Acl",
      "url": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-acl",
      "description": "Consulta de descriptores de seguridad."
    },
    {
      "title": "Microsoft Learn — Access tokens",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens",
      "description": "Identidad, grupos y privilegios del contexto de ejecución."
    }
  ],
  "essentials": [
    "DACL = lista de reglas de acceso; ACE = entrada individual."
  ],
  "closing": ""
};
