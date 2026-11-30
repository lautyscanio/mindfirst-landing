// MIND FIRST — landing en tres idiomas. El HTML viene en ingles (y es el respaldo para cualquier otro idioma);
// este archivo lo pasa a espanol o portugues segun el idioma del navegador. Un boton en la barra permite pasar a
// ingles y volver al idioma detectado (?lang=en / sin parametro).
// Terminos alineados con los catalogos de la app (Frontend/i18n/es.json y pt.json): etapas, "Mi progreso", etc.
(() => {
  const TEXTOS = {
    es: {
      _titulo: "MIND FIRST · Dejá de depender de la IA. Sin dejar de usarla.",
      _descripcion: "MIND FIRST es un agente de IA que no hace la tarea por vos: cuestiona tu plan, te hace pensarla y después arma con vos un borrador que muestra qué ideas son tuyas. Para estudiantes y docentes.",
      saltar: "Saltar al contenido",
      nav: "Principal",
      nav_pie: "Pie de página",
      nav_alumnos: "Para estudiantes",
      nav_docentes: "Para docentes",
      nav_faq: "Preguntas",
      ir_app: "Ir a la aplicación",
      h1_a: "Dejá de depender de la IA.",
      h1_b: "Sin dejar de usarla.",
      bajada: "Un agente de IA que trabaja con vos, no en tu lugar. Pregunta antes de responder, arma el borrador con tus ideas y te muestra cuánto pensaste vos. Para estudiantes y sus docentes.",
      ver_como: "Ver cómo funciona",
      publico_titulo: "¿Para quién es?",
      tab_alumnos: "Para estudiantes",
      tab_docentes: "Para docentes",

      s1_titulo: "Siete etapas, siempre en este orden",
      s1_entrada: "Cada sesión sigue el mismo camino. La IA solo escribe después de que escribiste vos.",
      e1: "Consigna", e1_t: "Pegás la tarea tal como te la dieron y, si tenés material, lo adjuntás.",
      e2: "Plan", e2_t: "Escribís qué querés lograr y cómo. Una plantilla te guía; nunca es un formulario para completar.",
      e3: "Auditoría del plan", e3_t: "El agente revisa que tu plan tenga cuatro cosas: problema, objetivo, restricción y criterio de éxito.",
      e4: "Preguntas", e4_t: "Una pregunta a la vez sobre lo que falta. Pregunta; no responde por vos.",
      e5: "Solución", e5_t: "Solo entonces escribe: un borrador hecho con tus respuestas que cita tus propias palabras.",
      e6: "Revisión", e6_t: "Revisás el borrador. Un simple «ok» no alcanza: te pregunta por qué te sirve.",
      e7: "Cierre", e7_t: "Ves cuánto del pensamiento fue tuyo. Podés cerrar en cualquier etapa.",

      s2_titulo: "Tus palabras siguen siendo tuyas",
      s2_entrada: "El borrador cita lo que escribiste y lo marca en azul. Lo que agregó la IA aparece en violeta. Probalo: escribí una respuesta como si fueras el estudiante.",
      s2_label: "Tu respuesta",
      s2_valor: "El nacionalismo hizo que un conflicto local en los Balcanes se volviera mundial.",
      s2_nota: "Ejemplo ilustrativo. En la aplicación, el borrador se crea con toda tu conversación.",
      b_cab: "Borrador · versión 1",
      b_toggle: "Ver quién escribió cada parte",
      b_titulo: "Las causas de la Primera Guerra Mundial",
      b_p1t: "«Las causas de fondo fueron el sistema de alianzas y la carrera armamentista; el detonante, el atentado de Sarajevo.»",
      b_p1i: "Ese orden separa las presiones de largo plazo de la chispa, y organiza el resto del informe.",
      b_p2i: "Austria-Hungría y Rusia se disputaban la región, y las alianzas convirtieron esa rivalidad en una guerra europea.",
      b_p3t: "«El imperialismo enfrentó a las potencias por las colonias en África.»",
      b_p3i: "Esa competencia aumentó la tensión en los años previos a 1914.",
      b_p4i: "Conclusión:",
      b_p4t: "«Sin las alianzas, el atentado habría quedado como un conflicto regional.»",
      q_a: "«", q_b: "»",
      b_tuyo: "Tuyo",
      b_ia: "Agregado por la IA",
      _cuenta: "{n}% de las palabras son tuyas",

      s3_titulo: "Todo empieza con tu consigna",
      s3_entrada: "Escribís lo que tenés que resolver. El agente nunca responde primero: te pide tu plan.",
      s4_titulo: "Un progreso que se mide contra vos",
      s4_entrada: "Mi progreso muestra cuánto aportaste en cada trabajo: tu índice de participación, tus ideas en el borrador y tu curva de aprendizaje. Nunca te compara con nadie.",
      cap_demo: "Pantallas de la aplicación con una cuenta de demostración y datos sintéticos.",

      t1_titulo: "Asigná tareas, no respuestas",
      t1_entrada: "La institución crea las cuentas y las clases. Vos publicás una tarea con su consigna y una fecha de entrega, y cada estudiante la trabaja con el agente, a su ritmo.",
      t1_p2: "Los estudiantes empiezan la tarea con un clic; la conversación se abre con ella.",
      t1_p3: "Podés exportar el avance de cada tarea como planilla de cálculo.",
      t2_titulo: "Mirá quién empezó y cómo va",
                  
      t5_titulo: "Tus estudiantes saben qué ves",

      r_titulo: "Lo que el agente nunca va a hacer",
      r_entrada: "Para estudiantes y para docentes, las mismas reglas. No se pueden desactivar.",
      r1: "Resolverte la tarea", r1_t: "No escribe una solución antes de la etapa Solución.",
      r2: "Responder por vos", r2_t: "En la etapa Preguntas, pregunta; no te da el contenido.",
      r3: "Darte la razón porque sí", r3_t: "Si un plan es débil, lo dice y explica por qué.",
      r4: "Aceptar un «ok» vacío", r4_t: "Si aceptás un borrador sin justificar, te hace dos o tres preguntas.",
      r5: "Encerrarte en una sesión", r5_t: "Podés cerrarla cuando quieras, en cualquier etapa.",
      r6: "Compararte con otros", r6_t: "El progreso se mide solo contra tus propias sesiones.",
       r8_t: "Los docentes ven números, nunca lo que escribes.",

      f_titulo: "Preguntas",
      
      f3: "¿Para quién es?", f3_r: "Para estudiantes de secundaria y universidad que usan IA y quieren entender lo que entregan, y para escuelas que quieren que sus estudiantes usen IA sin delegar el pensamiento.",
            f5: "¿Puedo subir el material de la consigna?", f5_r: "Sí: fotos, PDF y documentos de Word. El agente pregunta sobre ese texto, sin resolverlo por vos.",
       
      f8: "¿Qué datos personales piden?", f8_r: "Un correo electrónico y una contraseña, o el usuario que te da tu escuela. Te pedimos que no escribas datos personales ni sensibles en el chat.",
      f9: "¿Funciona en el celular?", f9_r: "Sí. Funciona en el navegador y se puede instalar como aplicación, sin pasar por ninguna tienda.",
      f10: "¿Busca en internet?", f10_r: "No. Trabaja con tu consigna, tu material y tus respuestas.",
      f12: "¿Le avisa al docente quién usó IA?", f12_r: "No. El panel docente nunca muestra marcas de uso de IA ni puntuaciones de sospecha. Muestra cuánto pensó cada estudiante por sí mismo, comparado con su propio trabajo.",
      
      f11: "¿Cómo empieza una escuela?", f11_r: "La institución recibe su cuenta, registra a docentes y estudiantes (uno por uno o con una planilla) y crea las clases. Escribinos y lo organizamos juntos.",

      cierre_titulo: "Tu próxima consigna puede salir distinta.",
      cierre_texto: "Pensala primero. Para el resto, MIND FIRST te acompaña.",
      cierre_escuelas: "MIND FIRST para mi escuela",
      empresa: "Un producto de SORS Intelligence",
      legal: "© 2026 MIND FIRST. Pensá primero.",

            alt_progreso: "La pantalla Mi progreso (en inglés): una curva de aprendizaje que sube de 38 a 80 puntos en ocho sesiones, con una cuenta de demostración.",
                  c0_titulo: "Pensás conversando",
      c0_entrada: "El agente pregunta en lugar de responder, y al lado del chat ves cómo vas avanzando.",
      c0_aria: "Conversación de ejemplo",
      m_yo: "Vos",
      m_ia: "Agente",
      m1: "Tengo que hacer un informe sobre las causas de la Primera Guerra Mundial. ¿Me decís cuáles fueron?",
      m2: "No te voy a dar la lista, pero te ayudo a construirla. Primero, tu plan: ¿qué tiene que mostrar el informe y cómo vas a saber que está bien?",
      m3: "Quiero separar las causas de fondo del detonante, con un ejemplo concreto de cada una.",
            m_compositor: "Escribí tu respuesta…",
      p_titulo: "Tu sesión",
            p_avanzar: "Para pasar de etapa",
                                          p_part: "Tu participación",
      p_part_t: "de las ideas hasta ahora son tuyas",
      c0_nota: "Ejemplo ilustrativo de una sesión.",
            t4_titulo: "Prepará la tarea con IA, si querés",
      pronto: "Próximamente.",
      t4_entrada: "Le indicás el tema, qué querés que aprendan y el nivel. Propone la consigna, de tres a cinco criterios observables e instrucciones para el agente. Vos editás todo y decidís cuándo publicar: nunca publica solo ni inventa fuentes.",
      t4_ajustes: "También podés ajustar cuánto exige el agente en cada clase o tarea: cuántas respuestas con ideas propias, cuántas preguntas, un máximo de respuestas y si se pueden adjuntar archivos. Siempre dentro de límites que nunca le permiten resolver la tarea por el estudiante.",
      t5_entrada: "Podés leer el chat de las tareas de tu clase, con un resumen hecho con IA y si aparece cada criterio, citando al estudiante. Las conversaciones libres siguen siendo privadas. Cada vez que abrís un chat queda registrado, y cada estudiante ve en su pantalla exactamente qué se comparte.",
      ve_t: "Lo que ves",
      ve1: "Estado, etapa y participación en cada tarea",
      ve2: "El chat de las tareas de tu clase, con un resumen hecho con IA",
      ve3: "Si aparece cada criterio, con la cita del propio estudiante",
      nove_t: "Lo que nunca ves",
      nv1: "Las conversaciones libres, que no son de una tarea",
      nv2: "El borrador del estudiante",
      nv3: "Los archivos que adjunta",
      r8: "Mostrar tus conversaciones libres a un docente",
      r8_t: "Los docentes solo ven el chat de las tareas de su clase, y cada acceso queda registrado.",
      
      m4: "Tu problema y tu objetivo están claros. Ahora buscá información sobre el sistema de alianzas y el atentado de Sarajevo, y contame qué te pareció lo más importante.",
      p_etapa: "Etapa 4 de 7 · Preguntas",
      p_aportes: "Respuestas con ideas propias",
      p_aportes_v: "1 de 2",
      p_preguntas: "Preguntas respondidas",
      p_preguntas_v: "2 de 4",
      k_rotulo: "¿Qué tenés que resolver?",
      k_texto: "Hacer un informe de historia sobre las causas de la Primera Guerra Mundial.",
      k_aviso: "No escribas datos personales ni sensibles.",
      k_boton: "Empezar a pensar",
      t2_entrada: "Una fila por estudiante: estado, etapa, participación, ideas propias, cómo cerró y última actividad. Ordenados por apellido, nunca un ranking.",
      t3_titulo: "Mirá cómo trabajó cada uno",
      t3_entrada: "Por cada criterio que pusiste en la tarea, muestra la frase en la que el estudiante lo cumplió, enlazada al chat, junto con un resumen de la conversación hecho con IA. La IA no pone notas: decidís vos.",
      alt_tabla: "La tabla de avance de una tarea en el panel docente (en inglés): cada estudiante con estado, etapa, participación, ideas propias, cierre, última actividad, intentos y avisos.",
      cr_meta: "Causas de la Primera Guerra Mundial · con borrador",
      cr_cuenta: "Aparecen 2 de 3",
      cr1: "Defiende una postura propia",
      cr2: "Usa al menos una fuente obligatoria",
      cr3: "Revisa y corrige su borrador",
      cr_aparece: "Aparece",
      cr_noaun: "Todavía no",
      cr1_cita: "“Mi postura es que la rivalidad industrial entre Alemania y Gran Bretaña fue lo que más pesó.”",
      cr2_cita: "“Me apoyo en Hobsbawm, cap. 13: las potencias competían por mercados.”",
    },

    pt: {
      _titulo: "MIND FIRST · Pare de depender da IA. Sem deixar de usá-la.",
      _descripcion: "MIND FIRST é um agente de IA que não faz a tarefa por você: questiona o seu plano, faz você pensar e depois monta com você um rascunho que mostra quais ideias são suas. Para estudantes e professores.",
      saltar: "Pular para o conteúdo",
      nav: "Principal",
      nav_pie: "Rodapé",
      nav_alumnos: "Para estudantes",
      nav_docentes: "Para professores",
      nav_faq: "Perguntas",
      ir_app: "Ir para o aplicativo",
      h1_a: "Pare de depender da IA.",
      h1_b: "Sem deixar de usá-la.",
      bajada: "Um agente de IA que trabalha com você, não no seu lugar. Pergunta antes de responder, monta o rascunho com as suas ideias e mostra quanto do pensamento foi seu. Para estudantes e seus professores.",
      ver_como: "Ver como funciona",
      publico_titulo: "Para quem é?",
      tab_alumnos: "Para estudantes",
      tab_docentes: "Para professores",

      s1_titulo: "Sete etapas, sempre nesta ordem",
      s1_entrada: "Toda sessão segue o mesmo caminho. A IA só escreve depois que você escreveu.",
      e1: "Enunciado", e1_t: "Você cola a tarefa do jeito que recebeu e, se tiver material, anexa.",
      e2: "Plano", e2_t: "Você escreve o que quer alcançar e como. Um modelo orienta você; nunca é um formulário para preencher.",
      e3: "Auditoria do plano", e3_t: "O agente confere se o seu plano tem quatro coisas: problema, objetivo, restrição e critério de sucesso.",
      e4: "Perguntas", e4_t: "Uma pergunta por vez sobre o que falta. Ele pergunta; não responde por você.",
      e5: "Solução", e5_t: "Só agora ele escreve: um rascunho feito com as suas respostas, que cita as suas próprias palavras.",
      e6: "Revisão", e6_t: "Você revisa o rascunho. Um simples “ok” não basta: ele pergunta por que isso serve para você.",
      e7: "Encerramento", e7_t: "Você vê quanto do pensamento foi seu. Dá para encerrar em qualquer etapa.",

      s2_titulo: "Suas palavras continuam suas",
      s2_entrada: "O rascunho cita o que você escreveu e marca em azul. O que a IA acrescentou fica em violeta. Experimente: escreva uma resposta como se fosse o estudante.",
      s2_label: "Sua resposta",
      s2_valor: "O nacionalismo transformou um conflito local nos Bálcãs em uma guerra mundial.",
      s2_nota: "Exemplo ilustrativo. No aplicativo, o rascunho é montado com toda a sua conversa.",
      b_cab: "Rascunho · versão 1",
      b_toggle: "Mostrar quem escreveu cada parte",
      b_titulo: "As causas da Primeira Guerra Mundial",
      b_p1t: "“As causas de fundo foram o sistema de alianças e a corrida armamentista; o estopim, o atentado de Sarajevo.”",
      b_p1i: "Essa ordem separa as pressões de longo prazo da faísca e organiza o resto do relatório.",
      b_p2i: "Áustria-Hungria e Rússia disputavam a região, e as alianças transformaram essa rivalidade em uma guerra europeia.",
      b_p3t: "“O imperialismo colocou as potências umas contra as outras pelas colônias na África.”",
      b_p3i: "Essa competição aumentou a tensão nos anos anteriores a 1914.",
      b_p4i: "Conclusão:",
      b_p4t: "“Sem as alianças, o atentado teria ficado como um conflito regional.”",
      q_a: "“", q_b: "”",
      b_tuyo: "Escrito por você",
      b_ia: "Acrescentado pela IA",
      _cuenta: "{n}% das palavras são suas",

      s3_titulo: "Tudo começa com o seu enunciado",
      s3_entrada: "Você escreve o que precisa resolver. O agente nunca responde primeiro: ele pede o seu plano.",
      s4_titulo: "Progresso medido em relação a você",
      s4_entrada: "Meu progresso mostra quanto você contribuiu em cada trabalho: seu índice de participação, suas ideias no rascunho e sua curva de aprendizado. Nunca compara você com ninguém.",
      cap_demo: "Telas do aplicativo com uma conta de demonstração e dados sintéticos.",

      t1_titulo: "Atribua tarefas, não respostas",
      t1_entrada: "A instituição cria as contas e as turmas. Você publica uma tarefa com o enunciado e uma data de entrega, e cada estudante trabalha nela com o agente, no seu ritmo.",
      t1_p2: "Os estudantes começam a tarefa com um clique; a conversa já abre com ela.",
      t1_p3: "Você pode exportar o andamento de cada tarefa como planilha.",
      t2_titulo: "Veja quem começou e como está indo",
                  
      t5_titulo: "Seus estudantes sabem o que você vê",

      r_titulo: "O que o agente nunca vai fazer",
      r_entrada: "Para estudantes e para professores, as mesmas regras. Elas não podem ser desligadas.",
      r1: "Resolver por você", r1_t: "Não escreve uma solução antes da etapa Solução.",
      r2: "Responder no seu lugar", r2_t: "Na etapa Perguntas, ele pergunta; não entrega o conteúdo.",
      r3: "Concordar só para agradar", r3_t: "Se um plano está fraco, ele diz e explica por quê.",
      r4: "Aceitar um “ok” vazio", r4_t: "Se você aceita um rascunho sem justificar, ele faz duas ou três perguntas.",
      r5: "Prender você numa sessão", r5_t: "Você pode encerrá-la quando quiser, em qualquer etapa.",
      r6: "Comparar você com outros", r6_t: "O progresso é medido só em relação às suas próprias sessões.",
       r8_t: "Os professores veem números, nunca o que você escreve.",

      f_titulo: "Perguntas",
      
      f3: "Para quem é?", f3_r: "Para estudantes do ensino médio e da universidade que usam IA e querem entender o que entregam, e para escolas que querem que os estudantes usem IA sem terceirizar o pensamento.",
            f5: "Posso enviar o material do enunciado?", f5_r: "Sim: fotos, PDFs e documentos do Word. O agente pergunta sobre esse texto, sem resolvê-lo por você.",
       
      f8: "Quais dados pessoais vocês pedem?", f8_r: "Um e-mail e uma senha, ou o usuário que a sua escola fornece. Pedimos que você não escreva dados pessoais nem sensíveis no chat.",
      f9: "Funciona no celular?", f9_r: "Sim. Funciona no navegador e pode ser instalado como aplicativo, sem passar por nenhuma loja.",
      f10: "Ele pesquisa na internet?", f10_r: "Não. Ele trabalha com o seu enunciado, o seu material e as suas respostas.",
      f12: "Ele avisa o professor sobre quem usou IA?", f12_r: "Não. O painel do professor nunca mostra marcas de uso de IA nem pontuações de suspeita. Mostra quanto cada estudante pensou por si mesmo, em relação ao próprio trabalho.",
      
      f11: "Como uma escola começa?", f11_r: "A instituição recebe a sua conta, cadastra professores e estudantes (um por um ou com uma planilha) e cria as turmas. Fale com a gente e organizamos juntos.",

      cierre_titulo: "Seu próximo trabalho pode sair diferente.",
      cierre_texto: "Pense primeiro. No resto, o MIND FIRST acompanha você.",
      cierre_escuelas: "MIND FIRST para a minha escola",
      empresa: "Um produto da SORS Intelligence",
      legal: "© 2026 MIND FIRST. Pense primeiro.",

            alt_progreso: "A tela Meu progresso (em inglês): uma curva de aprendizado que sobe de 38 para 80 pontos em oito sessões, com uma conta de demonstração.",
                  c0_titulo: "Você pensa conversando",
      c0_entrada: "O agente pergunta em vez de responder, e ao lado do chat você vê como está avançando.",
      c0_aria: "Conversa de exemplo",
      m_yo: "Você",
      m_ia: "Agente",
      m1: "Preciso fazer um relatório sobre as causas da Primeira Guerra Mundial. Você pode me dizer quais foram?",
      m2: "Não vou te dar a lista, mas vou te ajudar a construí-la. Primeiro, o seu plano: o que o relatório precisa mostrar e como você vai saber que ficou bom?",
      m3: "Quero separar as causas de fundo do estopim, com um exemplo concreto de cada uma.",
            m_compositor: "Escreva sua resposta…",
      p_titulo: "Sua sessão",
            p_avanzar: "Para passar de etapa",
                                          p_part: "Sua participação",
      p_part_t: "das ideias até agora são suas",
      c0_nota: "Exemplo ilustrativo de uma sessão.",
            t4_titulo: "Prepare a tarefa com IA, se quiser",
      pronto: "Em breve.",
      t4_entrada: "Você informa o tema, o que quer que aprendam e o nível. Ela propõe o enunciado, de três a cinco critérios observáveis e instruções para o agente. Você edita tudo e decide quando publicar: ela nunca publica sozinha nem inventa fontes.",
      t4_ajustes: "Você também pode ajustar quanto o agente exige em cada turma ou tarefa: quantas respostas com ideias próprias, quantas perguntas, um limite de respostas e se é possível anexar arquivos. Sempre dentro de limites que nunca deixam o agente resolver a tarefa pelo estudante.",
      t5_entrada: "Você pode ler o chat das tarefas da sua turma, com um resumo feito com IA e se cada critério aparece, citando o estudante. As conversas livres continuam privadas. Cada vez que você abre um chat, isso fica registrado, e cada estudante vê na própria tela exatamente o que é compartilhado.",
      ve_t: "O que você vê",
      ve1: "Status, etapa e participação em cada tarefa",
      ve2: "O chat das tarefas da sua turma, com um resumo feito com IA",
      ve3: "Se cada critério aparece, com a citação do próprio estudante",
      nove_t: "O que você nunca vê",
      nv1: "As conversas livres, que não são de uma tarefa",
      nv2: "O rascunho do estudante",
      nv3: "Os arquivos que ele anexa",
      r8: "Mostrar suas conversas livres a um professor",
      r8_t: "Os professores só veem o chat das tarefas da turma deles, e cada acesso fica registrado.",
      
      m4: "Seu problema e seu objetivo estão claros. Agora pesquise sobre o sistema de alianças e o atentado de Sarajevo e me conte o que você achou mais importante.",
      p_etapa: "Etapa 4 de 7 · Perguntas",
      p_aportes: "Respostas com ideias próprias",
      p_aportes_v: "1 de 2",
      p_preguntas: "Perguntas respondidas",
      p_preguntas_v: "2 de 4",
      k_rotulo: "O que você precisa resolver?",
      k_texto: "Fazer um relatório de história sobre as causas da Primeira Guerra Mundial.",
      k_aviso: "Não escreva dados pessoais nem sensíveis.",
      k_boton: "Começar a pensar",
      t2_entrada: "Uma linha por estudante: status, etapa, participação, ideias próprias, como encerrou e última atividade. Em ordem alfabética, nunca um ranking.",
      t3_titulo: "Veja como cada um trabalhou",
      t3_entrada: "Para cada critério que você definiu na tarefa, mostra a frase em que o estudante o cumpriu, com link para o chat, junto com um resumo da conversa feito com IA. A IA não dá nota: quem decide é você.",
      alt_tabla: "A tabela de andamento de uma tarefa no painel do professor (em inglês): cada estudante com status, etapa, participação, ideias próprias, encerramento, última atividade, tentativas e alertas.",
      cr_meta: "Causas da Primeira Guerra Mundial · com rascunho",
      cr_cuenta: "Aparecem 2 de 3",
      cr1: "Defende uma posição própria",
      cr2: "Usa pelo menos uma fonte obrigatória",
      cr3: "Revisa e corrige seu rascunho",
      cr_aparece: "Aparece",
      cr_noaun: "Ainda não",
      cr1_cita: "“Minha posição é que a rivalidade industrial entre a Alemanha e a Grã-Bretanha foi o que mais pesou.”",
      cr2_cita: "“Eu me apoio em Hobsbawm, cap. 13: as potências competiam por mercados.”",
    },
  };

  // Ingles: textos que solo existen en JS (el resto ya esta en el HTML)
  const INGLES = { _cuenta: "{n}% of the words are yours" };

  const raiz = document.documentElement;
  const idioma = TEXTOS[raiz.lang] ? raiz.lang : "en";
  const t = idioma === "en" ? INGLES : TEXTOS[idioma];

  window.MFLanding = {
    idioma,
    texto: (clave, vars) => {
      let s = t[clave] || INGLES[clave] || "";
      for (const [k, v] of Object.entries(vars || {})) s = s.split(`{${k}}`).join(String(v));
      return s;
    },
  };

  if (idioma !== "en") {
    document.title = t._titulo;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t._descripcion);
    document.querySelectorAll("[data-i18n]").forEach((el) => { const v = t[el.dataset.i18n]; if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { const v = t[el.dataset.i18nAlt]; if (v) el.setAttribute("alt", v); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { const v = t[el.dataset.i18nAria]; if (v) el.setAttribute("aria-label", v); });
    document.querySelectorAll("[data-i18n-valor]").forEach((el) => { const v = t[el.dataset.i18nValor]; if (v) { el.value = v; el.defaultValue = v; } });
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      a.href = a.href.replace(/subject=[^&]*/, `subject=${encodeURIComponent(t.cierre_escuelas)}`);
    });
  }
  // Boton de idioma: en espanol o portugues ofrece "English"; en ingles elegido a mano, ofrece volver al detectado.
  const boton = document.getElementById("cambiar-idioma");
  if (boton) {
    const NOMBRES = { es: "Español", pt: "Português" };
    const delNavegador = (navigator.languages || [navigator.language || ""])
      .map((x) => String(x).split("-")[0].toLowerCase())
      .find((x) => x === "es" || x === "pt" || x === "en");
    const destino = idioma !== "en" ? "en" : NOMBRES[delNavegador] ? delNavegador : null;
    if (destino) {
      const url = new URL(location.href);
      if (destino === "en") url.searchParams.set("lang", "en"); else url.searchParams.delete("lang");
      boton.href = url.pathname + url.search + url.hash;
      boton.textContent = destino === "en" ? "English" : NOMBRES[destino];
      boton.lang = destino;
      boton.hreflang = destino;
      boton.hidden = false;
    }
  }
  raiz.classList.remove("traduciendo");
})();
