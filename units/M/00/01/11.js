ACADEMY.units["M.00.01.11"] = {
  "id": "M.00.01.11",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Case Study",
  "subtitle": "Integra lo aprendido en un entorno ficticio",
  "duration": "6–8 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "micro": true,
  "objectives": [
    "Aplicar los conceptos del tema a una organización de ejemplo."
  ],
  "theory": [
    {
      "letter": "",
      "title": "Mapa conceptual",
      "blocks": [
        {
          "kind": "diagram",
          "mode": "network",
          "items": [
            [
              "Base de datos"
            ],
            [
              "10 estaciones de trabajo"
            ],
            [
              "Gestión de identidades"
            ]
          ],
          "root": "Servidor web",
          "caption": "Mapa funcional del caso ficticio; no representa una topología de red comprobada."
        },
        {
          "kind": "p",
          "text": "Una organización dispone de un servidor web, una base de datos, diez estaciones de trabajo y un sistema de gestión de identidades."
        },
        {
          "kind": "p",
          "text": "La organización solicita conocer su estado de seguridad."
        },
        {
          "kind": "details",
          "title": "Consultar mapa comparativo de disciplinas",
          "blocks": [
            {
              "kind": "diagram",
              "mode": "branch",
              "items": [
                [
                  "Security Audit",
                  "Controles y requisitos"
                ],
                [
                  "Vulnerability Assessment",
                  "Identificación de debilidades"
                ],
                [
                  "Penetration Testing",
                  "Validación de explotabilidad"
                ],
                [
                  "Red Teaming",
                  "Simulación de adversarios"
                ]
              ],
              "root": "Security Assessment · Evaluación de seguridad",
              "caption": "Disciplinas complementarias de evaluación de la seguridad."
            },
            {
              "kind": "table",
              "headers": [
                "Disciplina",
                "Objetivo principal",
                "Resultado"
              ],
              "rows": [
                [
                  "Security Audit",
                  "Evaluar controles y cumplimiento de requisitos",
                  "Conformidades y deficiencias"
                ],
                [
                  "Vulnerability Assessment",
                  "Identificar y evaluar vulnerabilidades",
                  "Inventario priorizado"
                ],
                [
                  "Penetration Testing",
                  "Validar debilidades mediante pruebas controladas",
                  "Impacto técnico demostrado"
                ],
                [
                  "Red Teaming",
                  "Simular un adversario orientado a objetivos",
                  "Evaluación de la capacidad defensiva"
                ]
              ]
            },
            {
              "kind": "p",
              "text": "Estas disciplinas pueden combinarse dentro de un mismo programa de seguridad."
            }
          ]
        },
        {
          "kind": "p",
          "text": "La alumna deberá determinar:"
        },
        {
          "kind": "list",
          "items": [
            "Qué disciplinas de evaluación podrían aplicarse.",
            "Qué ámbitos de seguridad están presentes.",
            "Qué información necesitaría antes de iniciar la intervención.",
            "Qué limitaciones deberían establecerse.",
            "Qué resultados debería entregar al finalizar."
          ],
          "ordered": true
        },
        {
          "kind": "p",
          "text": "Esta actividad es conceptual. No requiere herramientas ofensivas ni ejecutar comandos."
        }
      ]
    }
  ],
  "exercises": [
    {
      "title": "Comprueba el concepto",
      "description": "Responde sin memorizar literalmente las definiciones.",
      "questions": [
        {
          "id": "case-method",
          "type": "choice",
          "prompt": "La organización quiere conocer si sus controles cumplen los criterios acordados. ¿Qué disciplina utilizarías como evaluación de base?",
          "options": [
            "Security Audit.",
            "Red Teaming exclusivamente.",
            "Pentesting sin autorización."
          ],
          "answers": [
            "Security Audit."
          ],
          "hint": "El objetivo es evaluar controles y criterios.",
          "explanation": "Security Audit evalúa controles y requisitos."
        },
        {
          "id": "case-scope",
          "type": "choice",
          "prompt": "Antes de evaluar el servidor web y la base de datos, ¿qué necesitas confirmar?",
          "options": [
            "Únicamente que estén conectados a Internet.",
            "Que están incluidos en el alcance y las pruebas están autorizadas.",
            "Que existen vulnerabilidades."
          ],
          "answers": [
            "Que están incluidos en el alcance y las pruebas están autorizadas."
          ],
          "hint": "Los activos deben formar parte del alcance autorizado.",
          "explanation": "Autorización y scope son previos a las pruebas."
        },
        {
          "id": "case-result",
          "type": "choice",
          "prompt": "¿Qué deberías entregar al finalizar?",
          "options": [
            "Una lista de comandos sin contexto.",
            "Un informe basado en evidencias con hallazgos, impacto y recomendaciones.",
            "Una garantía absoluta de seguridad."
          ],
          "answers": [
            "Un informe basado en evidencias con hallazgos, impacto y recomendaciones."
          ],
          "hint": "El objetivo es generar conocimiento aplicable.",
          "explanation": "Los hallazgos documentados permiten priorizar mejoras."
        }
      ]
    }
  ],
  "references": [
    {
      "title": "NIST SP 800-115 — Technical Guide to Information Security Testing and Assessment",
      "url": "https://csrc.nist.gov/pubs/sp/800/115/final",
      "description": "Guía de planificación, ejecución y análisis de evaluaciones técnicas de seguridad."
    },
    {
      "title": "OWASP Web Security Testing Guide",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "description": "Marco metodológico para la evaluación de seguridad de aplicaciones web."
    }
  ],
  "essentials": [
    "El valor de la evaluación reside en transformar debilidades identificadas en conocimiento útil para reducir el riesgo."
  ],
  "closing": "El valor de una auditora de ciberseguridad no reside en su capacidad para comprometer un sistema, sino en su capacidad para transformar las debilidades identificadas en conocimiento útil para reducir el riesgo."
};
