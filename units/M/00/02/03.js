ACADEMY.units["M.00.02.03"] = {
  "id": "M.00.02.03",
  "module": "M.00",
  "topic": "M.00.02",
  "title": "Integrity",
  "subtitle": "Conservar la información correcta y completa",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Reconocer alteraciones no autorizadas y controles de integridad."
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
              "Estado esperado",
              "Saldo: 150 € · registro válido"
            ],
            [
              "Estado alterado",
              "Saldo: 950 € · modificación no autorizada"
            ]
          ],
          "caption": "La diferencia afecta a la fiabilidad de la información."
        },
        {
          "kind": "p",
          "text": "La integridad protege los datos y sistemas frente a modificaciones o destrucciones indebidas. Una modificación legítima y autorizada no es, por sí misma, una pérdida de integridad."
        },
        {
          "kind": "diagram",
          "mode": "branch",
          "items": [
            [
              "Permisos de escritura",
              "Restringen cambios."
            ],
            [
              "Hash de referencia",
              "Ayuda a detectar cambios si la referencia es confiable."
            ],
            [
              "Registros y versiones",
              "Permiten reconstruir cambios y su contexto."
            ]
          ],
          "root": "Medidas de integridad"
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
          "id": "integrity-tamper",
          "type": "choice",
          "prompt": "Se altera sin permiso el importe de una factura. ¿Qué propiedad falla directamente?",
          "options": [
            "Availability",
            "Integrity",
            "Confidentiality"
          ],
          "answers": [
            "Integrity"
          ],
          "hint": "El contenido deja de ser correcto.",
          "explanation": "La alteración indebida compromete la integridad."
        },
        {
          "id": "integrity-hash",
          "type": "choice",
          "prompt": "Si el hash de un archivo difiere del hash esperado y confiable, ¿qué indica?",
          "options": [
            "Que su contenido probablemente ha cambiado.",
            "Que el archivo es necesariamente malicioso.",
            "Que el archivo está cifrado."
          ],
          "answers": [
            "Que su contenido probablemente ha cambiado."
          ],
          "hint": "El hash sirve para comparar contenidos, no para determinar su intención.",
          "explanation": "La discrepancia señala un cambio de contenido; no determina por sí sola si es malicioso."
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
    "Integridad es preservar la exactitud y completitud frente a cambios indebidos."
  ],
  "closing": ""
};
