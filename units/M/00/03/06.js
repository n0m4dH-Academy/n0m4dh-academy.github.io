ACADEMY.units["M.00.03.06"] = {
  "id": "M.00.03.06",
  "module": "M.00",
  "topic": "M.00.03",
  "title": "Exposure",
  "subtitle": "Qué queda al alcance",
  "duration": "4–5 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Distinguir exposición de vulnerabilidad."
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
              "Servicio accesible desde Internet",
              "Exposición externa"
            ],
            [
              "Servicio limitado a una red interna",
              "Exposición interna más restringida"
            ]
          ],
          "caption": "El alcance depende de quién puede interactuar con el activo."
        },
        {
          "kind": "p",
          "text": "En este curso, exposure describe el grado de accesibilidad de un activo o interfaz para una fuente de amenaza. Un portal público correctamente protegido está expuesto, pero su exposición no demuestra por sí sola una vulnerabilidad."
        },
        {
          "kind": "diagram",
          "mode": "compare",
          "items": [
            [
              "Exposición",
              "El portal acepta conexiones externas"
            ],
            [
              "Vulnerabilidad",
              "Sus permisos de acceso están mal definidos"
            ]
          ],
          "caption": "Pueden coexistir, pero no son equivalentes."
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
          "id": "exp-public",
          "type": "choice",
          "prompt": "Un portal público bien configurado, ¿está necesariamente libre de exposición?",
          "options": [
            "Sí",
            "No, es accesible desde Internet",
            "Sí, si usa HTTPS"
          ],
          "answers": [
            "No, es accesible desde Internet"
          ],
          "hint": "Piensa en quién puede comunicarse con el servicio.",
          "explanation": "La accesibilidad externa es una exposición, incluso con controles."
        },
        {
          "id": "exp-vuln",
          "type": "choice",
          "prompt": "Una aplicación interna tiene permisos excesivos. ¿Puede ser vulnerable?",
          "options": [
            "Sí",
            "No, solo las públicas son vulnerables",
            "Solo si hay un incidente"
          ],
          "answers": [
            "Sí"
          ],
          "hint": "Una red interna también tiene usuarios y amenazas.",
          "explanation": "La ausencia de exposición pública no elimina las debilidades."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments",
      "url": "https://csrc.nist.gov/pubs/sp/800/30/r1/final",
      "description": "Marco de referencia para identificar y evaluar riesgos de seguridad."
    }
  ],
  "essentials": [
    "Exposición indica alcance; vulnerabilidad indica debilidad."
  ],
  "closing": ""
};
