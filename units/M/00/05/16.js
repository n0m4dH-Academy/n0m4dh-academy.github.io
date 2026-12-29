ACADEMY.units["M.00.05.16"] = {
  "id": "M.00.05.16",
  "module": "M.00",
  "topic": "M.00.05",
  "title": "Windows Inheritance & Effective Access",
  "subtitle": "Permisos configurados frente a acceso real",
  "duration": "5–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir reglas explícitas, heredadas y acceso efectivo."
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
              "Carpeta padre",
              "Puede contener ACE heredables"
            ],
            [
              "Archivo hijo",
              "Puede recibir reglas heredadas y tener reglas explícitas"
            ],
            [
              "Solicitud de un proceso",
              "Se evalúan derechos y contexto de seguridad"
            ],
            [
              "Resultado",
              "Acceso concedido o denegado"
            ]
          ],
          "caption": "La herencia depende de la configuración; no todos los hijos heredan todas las reglas."
        },
        {
          "kind": "p",
          "text": "El acceso efectivo depende de la identidad y los grupos del token, del orden y alcance de las ACE, del derecho solicitado y de otros controles. No basta con mirar una sola regla. Cuando se accede por una carpeta compartida, también pueden intervenir los permisos de la compartición."
        },
        {
          "kind": "note",
          "text": "No des por hecho que cualquier regla Deny gana siempre a cualquier Allow: la evaluación sigue el orden y las reglas aplicables de la DACL."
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
          "id": "inherit",
          "type": "choice",
          "prompt": "¿Qué significa una ACE heredada?",
          "options": [
            "Se creó siempre a mano en el archivo",
            "Procede de una regla heredable de un objeto superior",
            "No afecta a ninguna operación"
          ],
          "answers": [
            "Procede de una regla heredable de un objeto superior"
          ],
          "hint": "Piensa en la relación padre-hijo.",
          "explanation": "Puede proceder de la configuración de un contenedor superior."
        },
        {
          "id": "effective",
          "type": "choice",
          "prompt": "¿Basta una ACE Allow para afirmar que una cuenta puede escribir?",
          "options": [
            "Sí siempre",
            "Sí cuando existe un nombre de usuario",
            "No, hay que evaluar contexto y reglas aplicables"
          ],
          "answers": [
            "No, hay que evaluar contexto y reglas aplicables"
          ],
          "hint": "Considera los grupos y restricciones.",
          "explanation": "El acceso efectivo depende de la evaluación completa."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "Microsoft Learn — How DACLs control access",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object",
      "description": "Evaluación de solicitudes de acceso por DACL."
    },
    {
      "title": "Microsoft Learn — Access control lists",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-control-lists",
      "description": "ACL y entradas de control de acceso."
    },
    {
      "title": "Microsoft Learn — Access tokens",
      "url": "https://learn.microsoft.com/en-us/windows/win32/secauthz/access-tokens",
      "description": "Identidad, grupos y privilegios del contexto de ejecución."
    }
  ],
  "essentials": [
    "El acceso efectivo es el resultado de evaluar reglas y contexto, no una sola ACE."
  ],
  "closing": ""
};
