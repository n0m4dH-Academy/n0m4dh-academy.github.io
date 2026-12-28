ACADEMY.units["M.00.02.02"] = {
  "id": "M.00.02.02",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Confidentiality",
  "subtitle": "Controlar quién puede acceder a la información",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Comprender la confidencialidad y reconocer un fallo de exposición."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Acceso autorizado",
              "La profesional puede leer el expediente que necesita."
            ],
            [
              "Acceso no autorizado",
              "Una persona ajena no debe poder leerlo."
            ]
          ],
          "caption": "La misma información tiene diferentes permisos según la identidad y el contexto."
        },
        {
          "kind": "p",
          "text": "La confidencialidad protege la información frente al acceso o divulgación no autorizados. No significa que nadie pueda verla, sino que su acceso respeta las restricciones establecidas."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Control de acceso",
              "Limita quién puede leer."
            ],
            [
              "Cifrado",
              "Protege el contenido frente a quien no tiene la clave adecuada."
            ],
            [
              "Clasificación",
              "Identifica qué tratamiento necesita la información."
            ]
          ],
          "root": "Medidas de protección"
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
          "id": "confidentiality-exposure",
          "type": "choice",
          "prompt": "Una carpeta con datos personales es accesible para cualquiera. ¿Qué propiedad revisas primero?",
          "options": [
            "Confidentiality",
            "Availability",
            "Integrity"
          ],
          "answers": [
            "Confidentiality"
          ],
          "hint": "El problema es quién puede acceder.",
          "explanation": "Una exposición indebida afecta a la confidencialidad."
        },
        {
          "id": "confidentiality-encryption",
          "type": "choice",
          "prompt": "¿Qué medida ayuda a impedir que una persona sin la clave lea un archivo cifrado?",
          "options": [
            "Aumentar la capacidad del disco.",
            "Cifrado correctamente implementado.",
            "Registrar el tiempo de respuesta."
          ],
          "answers": [
            "Cifrado correctamente implementado."
          ],
          "hint": "La medida debe proteger el contenido.",
          "explanation": "El cifrado correctamente implementado limita la lectura a quienes disponen de la clave adecuada."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST CSRC — Information Security",
      "url": "https://csrc.nist.gov/glossary/term/information_security",
      "description": "Fundamentos de confidencialidad, integridad y disponibilidad."
    },
    {
      "title": "NIST SP 800-53 Rev. 5 — Security and Privacy Controls",
      "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
      "description": "Catálogo de controles de seguridad y privacidad, incluidos acceso, auditoría y continuidad."
    }
  ],
  "essentials": [
    "Confidencialidad significa acceso y divulgación limitados a quienes están autorizados."
  ],
  "closing": ""
};
