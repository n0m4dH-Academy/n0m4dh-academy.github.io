ACADEMY.units['M.00.01.01'] = {
  "id": "M.00.01.01",
  "module": "M.00",
  "topic": "M.00.01",
  "title": "Cybersecurity Auditing & Pentesting",
  "subtitle": "Auditoría de ciberseguridad y pruebas de penetración",
  "duration": "30–40 min",
  "level": "Fundamentos",
  "layout": "lesson",
  "objectives": [
    "Comprender la finalidad de una auditoría de ciberseguridad.",
    "Diferenciar auditoría, evaluación de vulnerabilidades, pentesting y Red Teaming.",
    "Identificar los principales ámbitos de evaluación.",
    "Comprender los diferentes enfoques de una prueba de penetración.",
    "Reconocer los límites éticos y operativos de una intervención.",
    "Comprender el valor de las evidencias y la documentación técnica."
  ],
  "theory": [
    {
      "letter": "2",
      "title": "Introducción a la auditoría de ciberseguridad",
      "blocks": [
        {
          "kind": "p",
          "text": "La auditoría de ciberseguridad (Cybersecurity Auditing) es un proceso sistemático, documentado y basado en evidencias mediante el cual se evalúa la seguridad de un sistema, infraestructura u organización conforme a unos criterios previamente establecidos."
        },
        {
          "kind": "p",
          "text": "Su finalidad no consiste únicamente en descubrir vulnerabilidades, sino en proporcionar conocimiento verificable sobre el estado de seguridad del entorno evaluado."
        },
        {
          "kind": "p",
          "text": "Una auditoría trata de responder a cuatro preguntas fundamentales:"
        },
        {
          "kind": "cards",
          "items": [
            [
              "¿Qué estamos protegiendo?",
              "Activos, información, identidades e infraestructuras."
            ],
            [
              "¿A qué estamos expuestas?",
              "Amenazas, vulnerabilidades y superficies de ataque."
            ],
            [
              "¿Estamos suficientemente protegidas?",
              "Eficacia de los controles de seguridad."
            ],
            [
              "¿Qué necesitamos mejorar?",
              "Mitigación de riesgos y medidas correctivas."
            ]
          ],
          "mode": "stack"
        }
      ]
    },
    {
      "letter": "3",
      "title": "Disciplinas de evaluación de seguridad",
      "blocks": [
        {
          "kind": "p",
          "text": "Existen diferentes disciplinas de evaluación que, aunque relacionadas entre sí, responden a objetivos distintos."
        },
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
        },
        {
          "kind": "heading",
          "text": "3.1. Security Audit"
        },
        {
          "kind": "p",
          "text": "Evalúa los controles técnicos, organizativos y procedimentales de una organización respecto a unos criterios de referencia."
        },
        {
          "kind": "p",
          "text": "Puede incluir:"
        },
        {
          "kind": "list",
          "items": [
            "Revisión de configuraciones.",
            "Revisión de políticas de seguridad.",
            "Gestión de identidades y accesos.",
            "Evaluación de controles técnicos.",
            "Verificación de requisitos normativos.",
            "Análisis de documentación y evidencias."
          ],
          "ordered": false
        },
        {
          "kind": "heading",
          "text": "3.2. Vulnerability Assessment"
        },
        {
          "kind": "p",
          "text": "Identifica, analiza, clasifica y prioriza las vulnerabilidades presentes en un entorno."
        },
        {
          "kind": "p",
          "text": "No requiere necesariamente demostrar su explotación. La existencia de una vulnerabilidad y la posibilidad real de aprovecharla en un contexto determinado son cuestiones diferentes."
        },
        {
          "kind": "heading",
          "text": "3.3. Penetration Testing"
        },
        {
          "kind": "p",
          "text": "El pentesting es una evaluación técnica autorizada en la que se emplean técnicas ofensivas controladas para identificar y validar vulnerabilidades, determinar su explotabilidad y evaluar sus posibles consecuencias."
        },
        {
          "kind": "p",
          "text": "Su propósito no es comprometer sistemas indiscriminadamente, sino demostrar, mediante evidencias, cómo determinadas debilidades podrían afectar a la seguridad de una organización."
        },
        {
          "kind": "heading",
          "text": "3.4. Red Teaming"
        },
        {
          "kind": "p",
          "text": "Simula el comportamiento de un adversario realista dentro de un escenario autorizado y orientado a objetivos específicos."
        },
        {
          "kind": "p",
          "text": "Además de evaluar las defensas técnicas, puede evaluar la capacidad de la organización para prevenir, detectar y responder ante amenazas."
        },
        {
          "kind": "p",
          "text": "Un Red Team no tiene necesariamente como objetivo encontrar el mayor número posible de vulnerabilidades."
        }
      ]
    },
    {
      "letter": "4",
      "title": "Ámbitos de evaluación",
      "blocks": [
        {
          "kind": "cards",
          "items": [
            [
              "Network Security",
              "Redes, comunicaciones, dispositivos y servicios."
            ],
            [
              "Host Security",
              "Sistemas operativos, servidores y estaciones de trabajo."
            ],
            [
              "Web Application Security",
              "Aplicaciones web, APIs y lógica de negocio."
            ],
            [
              "Identity & Access Security",
              "Identidades, autenticación, permisos y privilegios."
            ],
            [
              "Cloud Security",
              "Infraestructuras, servicios y configuraciones cloud."
            ],
            [
              "Mobile Security",
              "Aplicaciones y dispositivos móviles."
            ],
            [
              "Human & Physical Security",
              "Factor humano, procesos y accesos físicos."
            ],
            [
              "AI Security",
              "Modelos, agentes, datos e infraestructuras de inteligencia artificial."
            ]
          ],
          "mode": "grid"
        },
        {
          "kind": "p",
          "text": "Una auditoría puede abarcar uno o varios de estos ámbitos, dependiendo de sus objetivos y del alcance autorizado."
        }
      ]
    },
    {
      "letter": "5",
      "title": "Enfoques de un pentesting",
      "blocks": [
        {
          "kind": "p",
          "text": "Según el conocimiento previo que se proporcione a la pentester, podemos distinguir tres enfoques principales."
        },
        {
          "kind": "diagram",
          "mode": "boxes",
          "items": [
            [
              "Black Box",
              "Información interna limitada o inexistente"
            ],
            [
              "Grey Box",
              "Información interna parcial"
            ],
            [
              "White Box",
              "Información interna extensa"
            ]
          ]
        },
        {
          "kind": "table",
          "headers": [
            "Enfoque",
            "Perspectiva simulada"
          ],
          "rows": [
            [
              "Black Box",
              "Adversario con escaso conocimiento previo del objetivo."
            ],
            [
              "Grey Box",
              "Persona usuaria o adversario con conocimiento o acceso inicial limitado."
            ],
            [
              "White Box",
              "Evaluación con acceso a documentación, arquitectura, configuraciones o código fuente."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "El enfoque determina el punto de partida de la evaluación, no necesariamente su profundidad ni su calidad."
        }
      ]
    },
    {
      "letter": "6",
      "title": "Marco ético y operativo",
      "blocks": [
        {
          "kind": "p",
          "text": "Toda intervención debe estar sujeta a un marco de autorización previamente establecido."
        },
        {
          "kind": "table",
          "headers": [
            "Concepto",
            "Definición"
          ],
          "rows": [
            [
              "Authorization",
              "Permiso otorgado para realizar la actividad."
            ],
            [
              "Scope",
              "Activos, sistemas y límites de la evaluación."
            ],
            [
              "Rules of Engagement (RoE)",
              "Condiciones y restricciones de la intervención."
            ],
            [
              "Confidentiality",
              "Protección de la información obtenida."
            ],
            [
              "Accountability",
              "Responsabilidad y trazabilidad de las acciones realizadas."
            ]
          ]
        },
        {
          "kind": "note",
          "text": "Que un sistema sea accesible desde Internet no significa que exista autorización para someterlo a pruebas de penetración."
        },
        {
          "kind": "p",
          "text": "La pentester debe minimizar los impactos innecesarios, preservar las evidencias, respetar la confidencialidad de los datos y detener la intervención cuando se alcancen los límites acordados."
        }
      ]
    },
    {
      "letter": "7",
      "title": "Ciclo de una evaluación",
      "blocks": [
        {
          "kind": "p",
          "text": "El desarrollo detallado de la metodología se abordará en la unidad M.00.10."
        },
        {
          "kind": "diagram",
          "mode": "steps",
          "items": [
            [
              "Planning & Scoping",
              "Definir objetivos, autorización y límites."
            ],
            [
              "Information Gathering",
              "Comprender el entorno evaluado."
            ],
            [
              "Security Assessment",
              "Identificar debilidades y evaluar controles."
            ],
            [
              "Validation",
              "Comprobar los hallazgos dentro del alcance autorizado."
            ],
            [
              "Reporting",
              "Documentar evidencias, impacto y recomendaciones."
            ],
            [
              "Remediation & Retesting",
              "Corregir y verificar la eficacia de las medidas."
            ]
          ]
        }
      ]
    },
    {
      "letter": "8",
      "title": "Evidencias y documentación",
      "blocks": [
        {
          "kind": "p",
          "text": "Una evaluación profesional debe producir conocimiento verificable, reproducible cuando sea posible y útil para la toma de decisiones."
        },
        {
          "kind": "p",
          "text": "Un hallazgo (Finding) debería documentar, como mínimo:"
        },
        {
          "kind": "list",
          "items": [
            "Identificador.",
            "Activo afectado.",
            "Descripción de la debilidad.",
            "Evidencias obtenidas.",
            "Impacto potencial o demostrado.",
            "Nivel de riesgo.",
            "Recomendaciones de mitigación."
          ],
          "ordered": false
        },
        {
          "kind": "diagram",
          "mode": "flow",
          "items": [
            [
              "Observación"
            ],
            [
              "Evidencia"
            ],
            [
              "Hallazgo"
            ]
          ],
          "root": null,
          "caption": "Conocimiento aplicable a la reducción del riesgo"
        },
        {
          "kind": "p",
          "text": "La ausencia de hallazgos en una evaluación no demuestra la inexistencia de vulnerabilidades. Toda evaluación está condicionada por su alcance, metodología, recursos y cobertura."
        }
      ]
    },
    {
      "letter": "9",
      "title": "Caso práctico",
      "blocks": [
        {
          "kind": "p",
          "text": "Una organización dispone de un servidor web, una base de datos, diez estaciones de trabajo y un sistema de gestión de identidades."
        },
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
          "root": "Servidor web"
        },
        {
          "kind": "p",
          "text": "La organización solicita conocer su estado de seguridad."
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
      "title": "Test de consolidación",
      "description": "Selecciona la respuesta correcta a cada pregunta.",
      "questions": [
        {
          "id": "q1",
          "type": "choice",
          "prompt": "¿Cuál es la finalidad principal del pentesting?",
          "options": [
            "Encontrar el mayor número posible de puertos abiertos.",
            "Validar debilidades y su impacto mediante pruebas autorizadas.",
            "Demostrar que un sistema es completamente seguro."
          ],
          "answers": [
            "Validar debilidades y su impacto mediante pruebas autorizadas."
          ],
          "hint": "Piensa en la validación controlada del impacto.",
          "explanation": "El pentesting busca validar debilidades y su impacto en un marco autorizado."
        },
        {
          "id": "q2",
          "type": "choice",
          "prompt": "¿Qué enfoque proporciona información interna parcial?",
          "options": [
            "Black Box",
            "Grey Box",
            "White Box"
          ],
          "answers": [
            "Grey Box"
          ],
          "hint": "Es el enfoque intermedio.",
          "explanation": "Grey Box parte de información interna parcial."
        },
        {
          "id": "q3",
          "type": "choice",
          "prompt": "¿Qué disciplina simula un adversario orientado a objetivos?",
          "options": [
            "Red Teaming",
            "Vulnerability Assessment",
            "Security Audit"
          ],
          "answers": [
            "Red Teaming"
          ],
          "hint": "Evalúa las defensas frente a objetivos de un adversario.",
          "explanation": "Red Teaming simula un adversario orientado a objetivos."
        },
        {
          "id": "q4",
          "type": "choice",
          "prompt": "¿Qué debe estar establecido antes de intervenir?",
          "options": [
            "El exploit que se utilizará.",
            "El número de vulnerabilidades que se encontrarán.",
            "La autorización, el alcance y las reglas de intervención."
          ],
          "answers": [
            "La autorización, el alcance y las reglas de intervención."
          ],
          "hint": "Revisa el marco ético y operativo.",
          "explanation": "La autorización, el alcance y las reglas de intervención delimitan las pruebas."
        },
        {
          "id": "q5",
          "type": "choice",
          "prompt": "¿Qué significa que una auditoría no haya encontrado vulnerabilidades?",
          "options": [
            "No se han identificado vulnerabilidades dentro de las condiciones de la evaluación.",
            "El sistema no contiene vulnerabilidades.",
            "El sistema no necesita nuevas evaluaciones."
          ],
          "answers": [
            "No se han identificado vulnerabilidades dentro de las condiciones de la evaluación."
          ],
          "hint": "La cobertura y los recursos condicionan las conclusiones.",
          "explanation": "La ausencia de hallazgos no demuestra la inexistencia de vulnerabilidades."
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
    "Una auditoría genera conocimiento sobre el estado de seguridad de un entorno.",
    "Un pentesting valida debilidades mediante pruebas controladas.",
    "Un Red Team evalúa la seguridad desde la perspectiva de un adversario orientado a objetivos.",
    "Toda intervención está condicionada por su autorización y alcance.",
    "Las conclusiones profesionales se sustentan en evidencias."
  ],
  "closing": "El valor de una auditora de ciberseguridad no reside en su capacidad para comprometer un sistema, sino en su capacidad para transformar las debilidades identificadas en conocimiento útil para reducir el riesgo."
};
