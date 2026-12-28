ACADEMY.units["M.00.02.06"] = {
  "id": "M.00.02.06",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Authentication (AuthN)",
  "subtitle": "Demostrar la identidad declarada",
  "duration": "4–6 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir identificación de autenticación y reconocer los factores de autenticación."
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
              "Identificación",
              "La usuaria declara su identidad: cuenta ana."
            ],
            [
              "Prueba de identidad",
              "Presenta credenciales o un autenticador."
            ],
            [
              "Verificación",
              "El sistema valida la prueba o deniega el acceso."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Identificar una cuenta no demuestra que la persona sea quien dice ser. La autenticación verifica una identidad declarada mediante una prueba."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Know",
              "Algo que sabes: contraseña."
            ],
            [
              "Have",
              "Algo que posees: llave de seguridad."
            ],
            [
              "Are",
              "Algo que eres: rasgo biométrico."
            ]
          ],
          "root": "Factores de autenticación",
          "caption": "MFA combina factores de categorías diferentes; dos contraseñas no son dos factores."
        },
        {
          "kind": "note",
          "text": "Autenticarse correctamente no concede automáticamente permiso para acceder a todos los recursos."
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
          "id": "authn-verify",
          "type": "choice",
          "prompt": "Introducir únicamente un nombre de usuario, ¿demuestra por sí solo la identidad de la persona?",
          "options": [
            "Sí, si el nombre existe.",
            "No, declara una identidad pero falta verificarla."
          ],
          "answers": [
            "No, declara una identidad pero falta verificarla."
          ],
          "hint": "Distingue declarar de demostrar.",
          "explanation": "La autenticación requiere comprobar una prueba vinculada a la identidad."
        },
        {
          "id": "authn-mfa",
          "type": "choice",
          "prompt": "¿Cuál combina dos categorías de factores diferentes?",
          "options": [
            "Contraseña y PIN.",
            "Dos contraseñas.",
            "Contraseña y llave física de seguridad."
          ],
          "answers": [
            "Contraseña y llave física de seguridad."
          ],
          "hint": "Conocimiento y posesión son categorías distintas.",
          "explanation": "La contraseña representa conocimiento y la llave física, posesión."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "RFC 2903 — Generic AAA Architecture",
      "url": "https://www.rfc-editor.org/rfc/rfc2903.html",
      "description": "Arquitectura experimental de referencia para comprender las tres funciones AAA."
    },
    {
      "title": "NIST CSRC — Multi-factor Authentication",
      "url": "https://csrc.nist.gov/glossary/term/multi_factor_authentication",
      "description": "Definición de autenticación multifactor."
    }
  ],
  "essentials": [
    "Authentication verifica quién solicita el acceso; no determina por sí misma qué está autorizado."
  ],
  "closing": ""
};
