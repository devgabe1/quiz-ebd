/* ==========================================================================
   Segunda lista de perguntas: a revista da EBD do trimestre
   --------------------------------------------------------------------------
   Lições Bíblicas Juvenis (CPAD), tema "Espírito Santo: Deus presente em nós",
   13 lições. As perguntas saem do que a revista ensina (e da Hora da Revisão de
   cada lição). A lista de perguntas gerais (js/dados.js) continua igual: a escolha
   entre as duas fica na tela inicial do jogo (js/listas.js).

   Mesmo formato de js/dados.js: para editar, copie um item parecido, mude o texto
   e salve. Do Tamanho Certo, Quanto Vale Hoje? e Mais ou Menos? usam desenhos e
   contas próprios: entram aqui como cópia dos da lista geral (mude-os em js/dados.js).
   Zoom e Cardápio ficam de fora.

   Versão da Bíblia: as citações (Versículo Embaralhado e Quem Disse?) estão na
   Almeida Revista e Corrigida (ARC), copiadas da própria revista, que usa essa
   versão. Nesta lista, a escolha de versão nos Ajustes não muda as citações.
   ========================================================================== */

/* cópia (não a mesma lista) dos jogos de medidas e dinheiro da lista geral */
const COPIAR_DA_GERAL = ['tamanho', 'cambio', 'maisoumenos'];

window.QUIZ_REVISTA = {
  id: 'revista',
  nome: 'Revista do trimestre',
  tema: 'Espírito Santo: Deus presente em nós',
  fonte: 'Lições Bíblicas Juvenis (CPAD)',
  subtitulo: 'Espírito Santo: Deus presente em nós',
  versaoFixa: 'arc',
  copiados: COPIAR_DA_GERAL,
  modulos: [
    ...window.QUIZ.modulos.filter(m => COPIAR_DA_GERAL.includes(m.id)).map(m => JSON.parse(JSON.stringify(m))),

    /* ------------------------------------------------------------------ */
    {
      id: 'numeros', nome: 'Bíblia em Números', icone: '🔢',
      tipo: 'estimativa', visual: 'numero', tolerancia: 'normal',
      pontos: 100, tempo: 30,
      descricao: 'Chute o número. Quem chegar mais perto leva mais.',
      perguntas: [
        { emoji: '🔥', titulo: 'A festa de Pentecostes',
          pergunta: 'Pentecostes quer dizer “quinquagésimo”. Quantos dias depois da Páscoa acontecia essa festa?',
          unidade: 'dias', resposta: 50, versiculo: 'Levítico 23:15-16; Atos 2:1',
          curiosidade: 'Foi nessa festa, com Jerusalém cheia de gente de muitos países, que o Espírito Santo foi derramado.' },
        { emoji: '👥', titulo: 'Reunidos esperando',
          pergunta: 'Antes do Pentecostes, quantas pessoas, mais ou menos, estavam reunidas com os discípulos em Jerusalém?',
          unidade: 'pessoas', resposta: 120, versiculo: 'Atos 1:15',
          curiosidade: 'Eles perseveravam juntos em oração, como Jesus mandou: “ficai em Jerusalém até que do alto sejais revestidos de poder”.' },
        { emoji: '🙌', titulo: 'A colheita do Pentecostes',
          pergunta: 'Depois da pregação de Pedro no dia de Pentecostes, quantas pessoas foram batizadas e se juntaram à igreja?',
          unidade: 'pessoas', resposta: 3000, versiculo: 'Atos 2:41',
          curiosidade: 'Cerca de três mil num só dia! O mesmo Pedro que tinha negado Jesus pregou com ousadia, cheio do Espírito.' },
        { emoji: '🎁', titulo: 'Os dons espirituais',
          pergunta: 'Quantos dons espirituais Paulo lista em 1 Coríntios 12:8-10?',
          unidade: 'dons', resposta: 9, versiculo: '1 Coríntios 12:8-10',
          curiosidade: 'A revista divide os nove em três grupos: dons de revelação, de locução e de poder.' },
        { emoji: '🍇', titulo: 'O fruto do Espírito',
          pergunta: 'Quantas virtudes tem o fruto do Espírito em Gálatas 5:22-23?',
          unidade: 'virtudes', resposta: 9, versiculo: 'Gálatas 5:22-23',
          curiosidade: 'É um fruto só, com nove “gomos”. Diferente dos dons, que vêm prontos, o fruto é cultivado com o tempo.' },
        { emoji: '📜', titulo: 'Quem tem ouvidos',
          pergunta: 'No Apocalipse, quantas vezes aparece a frase “Quem tem ouvidos ouça o que o Espírito diz às igrejas”?',
          unidade: 'vezes', resposta: 7, versiculo: 'Apocalipse 2–3',
          curiosidade: 'Uma vez para cada uma das sete igrejas da Ásia, nas cartas de Apocalipse 2 e 3.' },
        { emoji: '🕊️', titulo: 'O batismo de Jesus',
          pergunta: 'Com quantos anos, mais ou menos, Jesus foi batizado e começou o seu ministério?',
          unidade: 'anos', resposta: 30, versiculo: 'Lucas 3:21-23',
          curiosidade: 'Logo que ele saiu da água, o Espírito Santo desceu sobre ele em forma de pomba.' },
        { emoji: '📋', titulo: 'Os sete escolhidos',
          pergunta: 'A igreja de Jerusalém escolheu homens cheios do Espírito Santo e de sabedoria para cuidar das viúvas. Quantos?',
          unidade: 'homens', resposta: 7, versiculo: 'Atos 6:3-5',
          curiosidade: 'Um deles era Estêvão, “cheio de fé e do Espírito Santo”. Outro era Filipe, que depois evangelizou o eunuco etíope.' },
        { emoji: '⏳', titulo: 'Ananias e Safira',
          pergunta: 'Ananias mentiu ao Espírito Santo e caiu morto. Quanto tempo depois Safira, a esposa dele, chegou sem saber de nada?',
          unidade: 'horas', resposta: 3, versiculo: 'Atos 5:7',
          curiosidade: 'Umas três horas depois. Ela repetiu a mesma mentira e teve o mesmo fim.' },
        { emoji: '🕊️', titulo: 'Os discípulos de Éfeso',
          pergunta: 'Paulo encontrou em Éfeso uns discípulos que nunca tinham ouvido falar do Espírito Santo. Eram mais ou menos quantos homens?',
          unidade: 'homens', resposta: 12, versiculo: 'Atos 19:1-7',
          curiosidade: 'Uns doze. Paulo impôs as mãos sobre eles, o Espírito Santo veio, e eles falaram em línguas e profetizaram.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'perfil', nome: 'Perfil Secreto', icone: '🕵️',
      tipo: 'pistas', pontos: 100,
      descricao: 'Um perfil misterioso solta pistas. Quem é?',
      perguntas: [
        { nome: 'Pedro', retrato: 'pedro', avatar: '🔥', usuario: '@pregador_do_pentecostes', versiculo: 'Atos 2; 5; 8; 10',
          pistas: ['Num dia de festa, acharam que a gente estava bêbado. Eu expliquei que eram só nove da manhã.',
                   'Uma visão de um grande lençol cheio de animais me levou à casa de um militar romano.',
                   'Um mágico de Samaria me ofereceu dinheiro pelo poder de dar o Espírito Santo.',
                   'Um casal mentiu sobre o preço de um terreno, e eu disse que eles tinham mentido ao Espírito Santo.',
                   'Eu tinha negado Jesus três vezes; cheio do Espírito, preguei no Pentecostes e quase três mil creram.'] },
        { nome: 'Paulo', retrato: 'paulo', avatar: '✉️', usuario: '@guiado_pelo_espirito', versiculo: 'Atos 9; 13; 16; 19',
          pistas: ['O Espírito Santo não me deixou pregar na Ásia, e acabei indo para a Macedônia.',
                   'Em Éfeso, perguntei a uns discípulos se eles já tinham recebido o Espírito Santo.',
                   'Escrevi cartas falando do fruto do Espírito e dos dons espirituais.',
                   'Enquanto a igreja de Antioquia orava, o Espírito mandou separar a mim e a Barnabé.',
                   'Antes eu perseguia a igreja, até Jesus me parar no caminho de Damasco.'] },
        { nome: 'Gideão', avatar: '🎺', usuario: '@revestido_pelo_espirito', versiculo: 'Juízes 6–7',
          pistas: ['Quando o anjo apareceu, eu estava malhando trigo escondido, com medo dos inimigos.',
                   'Pedi um sinal com uma lã: molhada num dia e seca no outro.',
                   'O Espírito do Senhor me revestiu, e eu toquei a trombeta para juntar o povo.',
                   'Deus mandou diminuir o meu exército até sobrarem só 300 homens.',
                   'Vencemos os midianitas com trombetas, cântaros quebrados e tochas.'] },
        { nome: 'Nicodemos', avatar: '🌙', usuario: '@visita_de_noite', versiculo: 'João 3:1-8',
          pistas: ['Eu era fariseu e um dos líderes dos judeus.',
                   'Fui conversar com Jesus de noite.',
                   'Jesus me falou do vento: a gente ouve, mas não sabe de onde vem nem para onde vai.',
                   'Perguntei como um homem pode nascer, sendo velho.',
                   'Jesus me disse que é preciso nascer de novo, da água e do Espírito.'] },
        { nome: 'João Batista', avatar: '🦗', usuario: '@voz_no_deserto', versiculo: 'Mateus 3; Lucas 1; 3',
          pistas: ['Minha mãe, Isabel, era parenta de Maria, a mãe de Jesus.',
                   'A revista me chama de o último profeta do Antigo Testamento.',
                   'Eu me vestia de pelos de camelo e comia gafanhotos e mel silvestre.',
                   'Eu disse que não era digno nem de levar as sandálias de quem vinha depois de mim.',
                   'Eu batizava com água, mas anunciei quem batizaria com o Espírito Santo e com fogo.'] },
        { nome: 'Estêvão', avatar: '🪨', usuario: '@cheio_do_espirito', versiculo: 'Atos 6–7',
          pistas: ['Fui escolhido com outros seis para cuidar da distribuição de comida às viúvas.',
                   'A Bíblia diz que eu era cheio de fé e do Espírito Santo.',
                   'No meu julgamento, o meu rosto parecia o rosto de um anjo.',
                   'Eu disse aos líderes religiosos que eles sempre resistiam ao Espírito Santo.',
                   'Fui apedrejado vendo os céus abertos, e pedi que Deus não culpasse quem me matava.'] },
        { nome: 'Simão, o mágico', avatar: '💰', usuario: '@queria_comprar', versiculo: 'Atos 8:9-24',
          pistas: ['Eu morava em Samaria, e o povo achava que eu tinha um grande poder de Deus.',
                   'Fiquei impressionado com os milagres que Filipe fazia, e fui batizado.',
                   'Vi que o Espírito Santo era dado quando os apóstolos impunham as mãos.',
                   'Ofereci dinheiro a Pedro e a João.',
                   'Pedro me repreendeu porque eu pensei que o dom de Deus se comprava com dinheiro.'] },
        { nome: 'Cornélio', avatar: '🛡️', usuario: '@centuriao_de_cesareia', versiculo: 'Atos 10',
          pistas: ['Eu era piedoso, temente a Deus, e ajudava muito os pobres.',
                   'Um anjo me mandou chamar um homem que estava hospedado em Jope.',
                   'Eu era centurião, um oficial do exército romano, na cidade de Cesareia.',
                   'Juntei meus parentes e amigos em casa para ouvir Pedro.',
                   'Enquanto Pedro ainda falava, o Espírito Santo desceu sobre nós, que não éramos judeus.'] }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'emoji', nome: 'Emojis da Bíblia', icone: '😮',
      tipo: 'emoji', pontos: 100, tempo: 40,
      descricao: 'Uma história contada só com emojis.',
      perguntas: [
        { emojis: '🏠 🌬️ 🔥🔥🔥 🗣️ 👥', resposta: 'O dia de Pentecostes', testamento: 'Novo Testamento', dica: 'Um som de vento e línguas como de fogo.', versiculo: 'Atos 2:1-4' },
        { emojis: '🌊 🧔 💧 ☁️ 🕊️', resposta: 'O batismo de Jesus', testamento: 'Novo Testamento', dica: 'O Espírito desceu em forma de pomba.', versiculo: 'Mateus 3:13-17' },
        { emojis: '👨 👩 🏠 💰 🗣️ 🪦 🪦', resposta: 'Ananias e Safira', testamento: 'Novo Testamento', dica: 'Mentiram sobre o preço de um terreno.', versiculo: 'Atos 5:1-11' },
        { emojis: '🌙 🧔 ❓ 👶 🔄', resposta: 'Nicodemos e o novo nascimento', testamento: 'Novo Testamento', dica: 'É preciso nascer de novo.', versiculo: 'João 3:1-8' },
        { emojis: '☁️ ⬆️ 👀 👼 👼', resposta: 'A ascensão de Jesus', testamento: 'Novo Testamento', dica: 'Dois homens de branco falaram com os discípulos.', versiculo: 'Atos 1:9-11' },
        { emojis: '🎺 🏺 🔥 👥 ⚔️', resposta: 'Gideão e os 300', testamento: 'Antigo Testamento', dica: 'Trombetas, cântaros e tochas.', versiculo: 'Juízes 6:34; 7:16-22' },
        { emojis: '🧔 💰 🤚 🕊️ 🙅', resposta: 'Simão, o mágico, querendo comprar o dom de Deus', testamento: 'Novo Testamento', dica: 'Ele ofereceu dinheiro aos apóstolos.', versiculo: 'Atos 8:18-24' },
        { emojis: '🪨 🪨 🧔 👀 ☁️ ✨', resposta: 'O apedrejamento de Estêvão', testamento: 'Novo Testamento', dica: 'Ele viu os céus abertos.', versiculo: 'Atos 7:54-60' },
        { emojis: '📖 🐎 🧔 💧 ✅', resposta: 'Filipe e o eunuco etíope', testamento: 'Novo Testamento', dica: 'Ele lia o profeta Isaías numa carruagem.', versiculo: 'Atos 8:26-39' },
        { emojis: '🧔 🤚 👥 🕊️ 🗣️', resposta: 'Paulo e os discípulos de Éfeso', testamento: 'Novo Testamento', dica: 'Eles nem tinham ouvido falar do Espírito Santo.', versiculo: 'Atos 19:1-6' }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* Afirmações sobre o que a revista ensina. resposta: true = verdade. */
    {
      id: 'verdade', nome: 'Verdade ou Mentira?', icone: '⚖️',
      tipo: 'verdadeiro', pontos: 50, tempo: 20,
      rotulos: { sim: '✅ Verdade', nao: '❌ Mentira', certo: 'Verdade!', errado: 'Mentira!' },
      descricao: 'O que a revista ensinou: verdade ou mentira?',
      perguntas: [
        { frase: 'O Espírito Santo é uma pessoa, e não só uma força ou energia.', resposta: true, versiculo: 'João 14:26; Efésios 4:30',
          explicacao: 'Ele tem vontade (1 Co 12:11), se entristece (Ef 4:30), intercede (Rm 8:26) e fala (At 8:29): coisas de uma pessoa.' },
        { frase: 'Por ser chamado de Terceira Pessoa da Trindade, o Espírito Santo é inferior ao Pai e ao Filho.', resposta: false, versiculo: 'Mateus 28:19',
          explicacao: 'A revista explica que “terceira” não é uma posição de hierarquia: ele é Deus, igual ao Pai e ao Filho.' },
        { frase: 'Paracleto, o nome grego do Espírito Santo, quer dizer Consolador, Ajudador e Advogado.', resposta: true, versiculo: 'João 14:16',
          explicacao: 'Jesus prometeu “outro Consolador”: alguém que faria por nós o que ele fazia pelos discípulos.' },
        { frase: 'Nascer de novo é a mesma coisa que reencarnar.', resposta: false, versiculo: 'João 3:3-6; Tito 3:5',
          explicacao: 'Nascer de novo é a regeneração: o Espírito transforma a pessoa por dentro. Não tem nada a ver com reencarnação.' },
        { frase: 'O Espírito Santo é onisciente: ele sabe todas as coisas.', resposta: true, versiculo: '1 Coríntios 2:10-11',
          explicacao: 'Só Deus sabe tudo, e o Espírito “penetra todas as coisas, ainda as profundezas de Deus”.' },
        { frase: 'No Antigo Testamento, o Espírito Santo agia de forma plena e permanente em todas as pessoas.', resposta: false, versiculo: 'Joel 2:28',
          explicacao: 'A ação era ocasional: vinha sobre algumas pessoas (reis, profetas, sacerdotes) para tarefas especiais. Joel anunciou o tempo em que seria derramado sobre toda carne.' },
        { frase: 'O Espírito Santo participou da criação do mundo.', resposta: true, versiculo: 'Gênesis 1:2',
          explicacao: 'O Espírito de Deus se movia sobre a face das águas. A revista lembra que, no hebraico, “mover” tem o sentido de chocar, como uma ave sobre os ovos.' },
        { frase: 'Os dons espirituais são dados a quem merece.', resposta: false, versiculo: '1 Coríntios 12:11',
          explicacao: 'Ninguém recebe dons por merecimento: o Espírito reparte a cada um como quer.' },
        { frase: 'Os dons vêm prontos, mas o fruto do Espírito é cultivado com o tempo.', resposta: true, versiculo: 'Gálatas 5:22-23',
          explicacao: 'Os dons agem de fora para dentro e já chegam prontos; o fruto cresce de dentro para fora, ao longo da vida.' },
        { frase: 'O batismo no Espírito Santo foi só para os crentes do tempo dos apóstolos.', resposta: false, versiculo: 'Atos 2:39',
          explicacao: '“A promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.” Ela vale para hoje.' },
        { frase: 'O batismo no Espírito Santo é conquistado pelo nosso esforço.', resposta: false, versiculo: 'Efésios 2:8; Lucas 11:13',
          explicacao: 'Ninguém merece: tudo é pela graça e se recebe pela fé. A nossa parte é buscar com perseverança.' },
        { frase: 'O corpo de quem foi salvo por Jesus é templo do Espírito Santo.', resposta: true, versiculo: '1 Coríntios 6:19',
          explicacao: 'O Espírito passa a morar em quem crê. Por isso cuidamos do templo onde ele habita.' },
        { frase: 'Água, fogo, vento, óleo e pomba mostram que o Espírito Santo é uma força da natureza.', resposta: false, versiculo: 'Atos 2:2-3; Lucas 3:22',
          explicacao: 'São símbolos que ajudam a entender o que ele faz. Ele é uma pessoa, não é vento, água nem fogo.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* resposta: true = aconteceu. Usa a mesma tela do "Verdade ou Mentira?". */
    {
      id: 'aconteceu', nome: 'Aconteceu ou Não?', icone: '🤯',
      tipo: 'verdadeiro', pontos: 50, tempo: 20, fato: true,
      rotulos: { sim: '✅ Aconteceu', nao: '❌ Não aconteceu', certo: 'Aconteceu!', errado: 'Não aconteceu!' },
      descricao: 'Aconteceu mesmo na Bíblia… ou não?',
      perguntas: [
        { frase: 'No dia de Pentecostes, línguas como de fogo pousaram sobre cada um dos discípulos.', resposta: true, versiculo: 'Atos 2:3',
          explicacao: 'E todos foram cheios do Espírito Santo e começaram a falar em outras línguas.' },
        { frase: 'No dia de Pentecostes, uma pomba desceu sobre cada discípulo.', resposta: false, versiculo: 'Atos 2:2-3; Lucas 3:22',
          explicacao: 'A pomba foi no batismo de Jesus. No Pentecostes vieram um som de vento e línguas como de fogo.' },
        { frase: 'Algumas pessoas acharam que os discípulos estavam bêbados no dia de Pentecostes.', resposta: true, versiculo: 'Atos 2:13-15',
          explicacao: 'Pedro respondeu que não podiam estar bêbados: eram só nove horas da manhã.' },
        { frase: 'Simão, o mágico, conseguiu comprar de Pedro o poder de dar o Espírito Santo.', resposta: false, versiculo: 'Atos 8:18-24',
          explicacao: 'Pedro recusou e o repreendeu: o dom de Deus não se compra com dinheiro.' },
        { frase: 'O Espírito Santo impediu Paulo de pregar na Ásia.', resposta: true, versiculo: 'Atos 16:6-10',
          explicacao: 'Deus tinha outros planos: numa visão, um homem da Macedônia pedia ajuda, e Paulo foi para lá.' },
        { frase: 'Os discípulos que Paulo encontrou em Éfeso já conheciam bem o Espírito Santo.', resposta: false, versiculo: 'Atos 19:2',
          explicacao: 'Eles disseram que nem tinham ouvido falar que havia Espírito Santo. Só conheciam o batismo de João.' },
        { frase: 'Um casal caiu morto depois de mentir ao Espírito Santo.', resposta: true, versiculo: 'Atos 5:1-11',
          explicacao: 'Ananias e Safira fingiram entregar todo o dinheiro de um terreno. Pedro disse que eles não mentiram aos homens, mas a Deus.' },
        { frase: 'Jesus foi batizado no mar da Galileia.', resposta: false, versiculo: 'Mateus 3:13',
          explicacao: 'Foi no rio Jordão, por João Batista.' },
        { frase: 'Filipe foi guiado pelo Espírito até um etíope que lia o profeta Isaías numa carruagem.', resposta: true, versiculo: 'Atos 8:26-39',
          explicacao: 'O Espírito disse a Filipe para se aproximar da carruagem. O etíope creu e foi batizado ali mesmo.' },
        { frase: 'Depois que Jesus subiu ao céu, os discípulos voltaram para a Galileia para pescar.', resposta: false, versiculo: 'Atos 1:4,12-14',
          explicacao: 'Eles voltaram para Jerusalém e ficaram orando no cenáculo, esperando a promessa, como Jesus mandou.' },
        { frase: 'Um serafim tocou a boca de Isaías com uma brasa tirada do altar.', resposta: true, versiculo: 'Isaías 6:6-7',
          explicacao: 'Isaías tinha dito que era homem de lábios impuros. A revista usa essa brasa para falar do fogo que purifica.' },
        { frase: 'O Espírito Santo só desceu sobre Cornélio e sua casa depois que eles foram batizados nas águas.', resposta: false, versiculo: 'Atos 10:44-48',
          explicacao: 'O Espírito desceu enquanto Pedro ainda falava. O batismo nas águas veio depois.' },
        { frase: 'O Espírito Santo levou Jesus ao deserto para ser tentado pelo Diabo.', resposta: true, versiculo: 'Mateus 4:1',
          explicacao: 'Jesus não estava sozinho: o Espírito o guiou e esteve com ele na tentação.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* frases na ARC, como na revista; a primeira opção é a certa (o jogo embaralha) */
    {
      id: 'quemdisse', nome: 'Quem Disse?', icone: '💬',
      tipo: 'escolha', pontos: 100, tempo: 30,
      descricao: 'Frases das lições da revista. Quem falou?',
      perguntas: [
        { frase: 'Recebestes vós já o Espírito Santo quando crestes?', opcoes: ['Paulo', 'Pedro', 'Apolo', 'Barnabé'], versiculo: 'Atos 19:2',
          contexto: 'Paulo, ao encontrar uns discípulos em Éfeso.' },
        { frase: 'Nós nem ainda ouvimos que haja Espírito Santo.', opcoes: ['Os discípulos de Éfeso', 'Os samaritanos', 'Os fariseus', 'Os discípulos em Jerusalém'], versiculo: 'Atos 19:2',
          contexto: 'Os discípulos de Éfeso, que só conheciam o batismo de João. Depois Paulo impôs as mãos sobre eles e o Espírito veio.' },
        { frase: 'Ananias, por que encheu Satanás o teu coração, para que mentisses ao Espírito Santo?', opcoes: ['Pedro', 'Paulo', 'João', 'Tiago'], versiculo: 'Atos 5:3',
          contexto: 'Pedro, quando Ananias trouxe só uma parte do dinheiro do terreno, dizendo que era tudo.' },
        { frase: 'Hoje se cumpriu esta Escritura em vossos ouvidos.', opcoes: ['Jesus', 'Pedro', 'Estêvão', 'Paulo'], versiculo: 'Lucas 4:21',
          contexto: 'Jesus, na sinagoga de Nazaré, depois de ler Isaías: “O Espírito do Senhor é sobre mim”.' },
        { frase: 'E eu, em verdade, vos batizo com água, para o arrependimento.', opcoes: ['João Batista', 'Pedro', 'Filipe', 'Jesus'], versiculo: 'Mateus 3:11',
          contexto: 'João Batista, que completou: “ele vos batizará com o Espírito Santo e com fogo”.' },
        { frase: 'Mas isto é o que foi dito pelo profeta Joel.', opcoes: ['Pedro', 'Paulo', 'Estêvão', 'João'], versiculo: 'Atos 2:16',
          contexto: 'Pedro, no dia de Pentecostes, explicando à multidão o que estava acontecendo.' },
        { frase: 'Varões galileus, por que estais olhando para o céu?', opcoes: ['Dois homens vestidos de branco', 'Jesus', 'Pedro', 'Maria, mãe de Jesus'], versiculo: 'Atos 1:10-11',
          contexto: 'Dois homens vestidos de branco, logo depois que Jesus subiu ao céu: ele voltará do mesmo jeito.' },
        { frase: 'Não vos pertence saber os tempos ou as estações que o Pai estabeleceu pelo seu próprio poder.', opcoes: ['Jesus', 'Pedro', 'Paulo', 'Daniel'], versiculo: 'Atos 1:7',
          contexto: 'Jesus, antes de subir ao céu. Logo depois ele prometeu: “recebereis a virtude do Espírito Santo”.' },
        { frase: 'O Senhor, Deus dos espíritos de toda carne, ponha um homem sobre esta congregação.', opcoes: ['Moisés', 'Josué', 'Arão', 'Samuel'], versiculo: 'Números 27:15-18',
          contexto: 'Moisés, pedindo um líder para o povo. Deus escolheu Josué, “homem em quem há o Espírito”.' },
        { frase: 'Eu sou devedor tanto a gregos como a bárbaros, tanto a sábios como a ignorantes.', opcoes: ['Paulo', 'Pedro', 'Tiago', 'Lucas'], versiculo: 'Romanos 1:14',
          contexto: 'Paulo, na carta aos Romanos: ele queria levar o evangelho a todos.' },
        { frase: 'A quem enviarei, e quem há de ir por nós?', opcoes: ['O Senhor', 'Isaías', 'Moisés', 'Jeremias'], versiculo: 'Isaías 6:8',
          contexto: 'A voz do Senhor, no templo. Isaías respondeu: “Eis-me aqui, envia-me a mim”.' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'linha', nome: 'Linha do Tempo', icone: '⏳',
      tipo: 'ordem', pontos: 100, tempo: 45,
      descricao: 'Coloque os acontecimentos na ordem certa.',
      perguntas: [
        { titulo: 'O Espírito no Antigo Testamento', eventos: [
          { emoji: '🌍', texto: 'O Espírito se move sobre as águas na criação', ref: 'Gn 1:2' },
          { emoji: '🤝', texto: 'Josué, homem em quem há o Espírito, recebe a liderança', ref: 'Nm 27:18' },
          { emoji: '🎺', texto: 'O Espírito do Senhor reveste Gideão', ref: 'Jz 6:34' },
          { emoji: '👑', texto: 'Samuel unge Davi, e o Espírito vem sobre ele', ref: '1 Sm 16:13' }] },
        { titulo: 'O Espírito na vida de Jesus', eventos: [
          { emoji: '👶', texto: 'Maria concebe pelo Espírito Santo', ref: 'Mt 1:18' },
          { emoji: '🕊️', texto: 'O Espírito desce como pomba no batismo', ref: 'Mt 3:16' },
          { emoji: '🏜️', texto: 'O Espírito leva Jesus ao deserto', ref: 'Mt 4:1' },
          { emoji: '📜', texto: 'Jesus lê Isaías na sinagoga de Nazaré', ref: 'Lc 4:16-21' }] },
        { titulo: 'Da ascensão ao Pentecostes', eventos: [
          { emoji: '🏛️', texto: 'Jesus manda esperar a promessa em Jerusalém', ref: 'At 1:4' },
          { emoji: '☁️', texto: 'Jesus sobe ao céu', ref: 'At 1:9' },
          { emoji: '🙏', texto: 'Os discípulos perseveram em oração no cenáculo', ref: 'At 1:13-14' },
          { emoji: '🔥', texto: 'Línguas como de fogo no dia de Pentecostes', ref: 'At 2:3' }] },
        { titulo: 'A igreja em Atos', eventos: [
          { emoji: '🗣️', texto: 'Pedro prega no dia de Pentecostes', ref: 'At 2' },
          { emoji: '🪦', texto: 'Ananias e Safira mentem ao Espírito Santo', ref: 'At 5' },
          { emoji: '🪨', texto: 'Estêvão é apedrejado', ref: 'At 7' },
          { emoji: '💰', texto: 'Simão, o mágico, quer comprar o dom de Deus', ref: 'At 8' }] },
        { titulo: 'Guiados pelo Espírito', eventos: [
          { emoji: '🛡️', texto: 'O Espírito desce na casa de Cornélio', ref: 'At 10' },
          { emoji: '🙌', texto: 'O Espírito manda separar Paulo e Barnabé', ref: 'At 13' },
          { emoji: '⛵', texto: 'O Espírito impede Paulo na Ásia, e ele vai à Macedônia', ref: 'At 16' },
          { emoji: '🕊️', texto: 'Os discípulos de Éfeso recebem o Espírito', ref: 'At 19' }] },
        { titulo: 'Até os confins da terra (Atos 1:8)', eventos: [
          { emoji: '🏛️', texto: 'O evangelho em Jerusalém', ref: 'At 2–7' },
          { emoji: '🌾', texto: 'O evangelho na Judeia e em Samaria', ref: 'At 8–9' },
          { emoji: '🛡️', texto: 'Os primeiros gentios, na casa de Cornélio', ref: 'At 10' },
          { emoji: '⛵', texto: 'As viagens missionárias de Paulo', ref: 'At 13–28' }] }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* o intruso é sempre o último da lista (o jogo embaralha) */
    {
      id: 'intruso', nome: 'O Intruso', icone: '🙅',
      tipo: 'intruso', pontos: 100, tempo: 30,
      descricao: 'Quatro itens, um não combina. Qual?',
      perguntas: [
        { itens: ['Água', 'Fogo', 'Pomba', 'Leão'], grupo: 'Símbolos do Espírito Santo',
          explicacao: 'O leão é símbolo de Jesus, o Leão da tribo de Judá (Ap 5:5). Os outros a revista estudou como símbolos do Espírito.' },
        { itens: ['Amor', 'Paz', 'Mansidão', 'Profecia'], grupo: 'O fruto do Espírito',
          explicacao: 'Profecia é um dom espiritual (1 Co 12:10). As outras são virtudes do fruto (Gl 5:22).' },
        { itens: ['Palavra da sabedoria', 'Palavra da ciência', 'Discernimento de espíritos', 'Dons de curar'], grupo: 'Dons de revelação',
          explicacao: 'Dons de curar estão entre os dons de poder, junto com a fé e a operação de maravilhas.' },
        { itens: ['Variedade de línguas', 'Interpretação de línguas', 'Profecia', 'Fé'], grupo: 'Dons de locução',
          explicacao: 'A fé (como dom) é um dom de poder. Os outros três trazem mensagens de Deus à igreja.' },
        { itens: ['Fé', 'Dons de curar', 'Operação de maravilhas', 'Interpretação de línguas'], grupo: 'Dons de poder',
          explicacao: 'Interpretação de línguas é um dom de locução.' },
        { itens: ['Consolador', 'Espírito da Verdade', 'Espírito de Adoção', 'Príncipe da Paz'], grupo: 'Nomes do Espírito Santo',
          explicacao: 'Príncipe da Paz é um nome de Jesus, profetizado em Isaías 9:6.' },
        { itens: ['Ensino', 'Exortação', 'Presidir', 'Palavra da ciência'], grupo: 'Dons ministeriais de Romanos 12',
          explicacao: 'A palavra da ciência está na lista de 1 Coríntios 12, entre os dons de revelação.' },
        { itens: ['Entristecê-lo', 'Resistir-lhe', 'Mentir-lhe', 'Buscá-lo em oração'], grupo: 'Pecados contra o Espírito Santo',
          explicacao: 'Buscar o Espírito em oração é o que a lição 12 ensina a fazer. Os outros são pecados contra ele (Ef 4:30; At 7:51; At 5:3).' },
        { itens: ['Onisciente', 'Onipresente', 'Eterno', 'Criado'], grupo: 'O que o Espírito Santo é',
          explicacao: 'O Espírito Santo não foi criado: ele é Deus, eterno e incriado, como o Pai e o Filho.' },
        { itens: ['Saul', 'Davi', 'Gideão', 'Golias'], grupo: 'Sobre quem veio o Espírito do Senhor',
          explicacao: 'Golias era o gigante filisteu. Sobre os outros três o Espírito veio (1 Sm 10:10; 16:13; Jz 6:34).' }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* Almeida Revista e Corrigida, como impressa na revista */
    {
      id: 'versiculo', nome: 'Versículo Embaralhado', icone: '🧩',
      tipo: 'embaralhado', pontos: 100, tempo: 45,
      descricao: 'As palavras estão fora do lugar. Monte o versículo.',
      perguntas: [
        { texto: 'Mas recebereis a virtude do Espírito Santo, que há de vir sobre vós; e ser-me-eis testemunhas.', versiculo: 'Atos 1:8' },
        { texto: 'Mas o fruto do Espírito é: amor, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança.', versiculo: 'Gálatas 5:22-23' },
        { texto: 'E não vos embriagueis com vinho, em que há contenda, mas enchei-vos do Espírito.', versiculo: 'Efésios 5:18' },
        { texto: 'Mas aquele Consolador, o Espírito Santo, que o Pai enviará em meu nome, vos ensinará todas as coisas.', versiculo: 'João 14:26' },
        { texto: 'E não entristeçais o Espírito Santo de Deus, no qual estais selados para o Dia da redenção.', versiculo: 'Efésios 4:30' },
        { texto: 'Mas a manifestação do Espírito é dada a cada um para o que for útil.', versiculo: '1 Coríntios 12:7' },
        { texto: 'E todos foram cheios do Espírito Santo e começaram a falar em outras línguas.', versiculo: 'Atos 2:4' },
        { texto: 'Ora, há diversidade de dons, mas o Espírito é o mesmo.', versiculo: '1 Coríntios 12:4' },
        { texto: 'Se vivemos no Espírito, andemos também no Espírito.', versiculo: 'Gálatas 5:25' },
        { texto: 'Porque a promessa vos diz respeito a vós, a vossos filhos e a todos os que estão longe.', versiculo: 'Atos 2:39' }
      ]
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'lista', nome: 'Complete a Lista', icone: '📋',
      tipo: 'lista', pontos: 10, tempo: 60,
      descricao: 'Um minuto para lembrar o máximo de itens.',
      perguntas: [
        { titulo: 'O fruto do Espírito', versiculo: 'Gálatas 5:22-23', pontos: 10, itens: [
          { nome: 'Amor', alias: ['amor', 'caridade'] },
          { nome: 'Gozo', alias: ['gozo', 'alegria'] },
          { nome: 'Paz', alias: ['paz'] },
          { nome: 'Longanimidade', alias: ['longanimidade', 'paciencia'] },
          { nome: 'Benignidade', alias: ['benignidade', 'delicadeza', 'amabilidade', 'gentileza'] },
          { nome: 'Bondade', alias: ['bondade'] },
          { nome: 'Fé', alias: ['fe', 'fidelidade'] },
          { nome: 'Mansidão', alias: ['mansidao', 'humildade', 'docura'] },
          { nome: 'Temperança', alias: ['temperanca', 'dominio proprio', 'autocontrole', 'moderacao'] }] },
        { titulo: 'Os 9 dons espirituais', versiculo: '1 Coríntios 12:8-10', pontos: 10, itens: [
          { nome: 'Palavra da sabedoria', alias: ['palavra da sabedoria', 'palavra de sabedoria', 'sabedoria'] },
          { nome: 'Palavra da ciência', alias: ['palavra da ciencia', 'palavra de ciencia', 'ciencia', 'palavra do conhecimento', 'conhecimento'] },
          { nome: 'Fé', alias: ['fe', 'dom da fe', 'dom de fe'] },
          { nome: 'Dons de curar', alias: ['dons de curar', 'dom de curar', 'curar', 'cura', 'curas', 'dons de cura', 'dom de cura'] },
          { nome: 'Operação de maravilhas', alias: ['operacao de maravilhas', 'operar maravilhas', 'maravilhas', 'milagres', 'operacao de milagres', 'dom de milagres'] },
          { nome: 'Profecia', alias: ['profecia', 'profetizar', 'dom de profecia'] },
          { nome: 'Discernimento de espíritos', alias: ['discernimento de espiritos', 'discernir espiritos', 'discernir os espiritos', 'discernimento'] },
          { nome: 'Variedade de línguas', alias: ['variedade de linguas', 'linguas', 'falar em linguas', 'diversidade de linguas', 'generos de linguas', 'dom de linguas'] },
          { nome: 'Interpretação de línguas', alias: ['interpretacao de linguas', 'interpretacao', 'interpretar linguas', 'interpretar'] }] },
        { titulo: 'Símbolos do Espírito Santo', versiculo: 'Lição 3', pontos: 15, itens: [
          { nome: 'Água', alias: ['agua', 'agua viva', 'rios de agua viva', 'rio'] },
          { nome: 'Fogo', alias: ['fogo', 'linguas de fogo', 'brasa'] },
          { nome: 'Vento', alias: ['vento', 'sopro', 'vento impetuoso'] },
          { nome: 'Óleo (unção)', alias: ['oleo', 'uncao', 'azeite', 'oleo da uncao'] },
          { nome: 'Pomba', alias: ['pomba'] },
          { nome: 'Selo', alias: ['selo'] }] },
        { titulo: 'Nomes do Espírito Santo', versiculo: 'Lição 2', pontos: 10, itens: [
          { nome: 'Espírito de Deus', alias: ['espirito de deus', 'espirito do senhor'] },
          { nome: 'Espírito de Cristo', alias: ['espirito de cristo', 'espirito de jesus'] },
          { nome: 'Consolador', alias: ['consolador', 'paracleto', 'paraclito', 'outro consolador'] },
          { nome: 'Espírito da Promessa', alias: ['espirito da promessa', 'promessa'] },
          { nome: 'Espírito da Graça', alias: ['espirito da graca', 'espirito de graca', 'graca'] },
          { nome: 'Espírito de Santificação', alias: ['espirito de santificacao', 'espirito da santificacao', 'santificacao'] },
          { nome: 'Espírito de Adoção', alias: ['espirito de adocao', 'espirito da adocao', 'adocao'] },
          { nome: 'Espírito da Verdade', alias: ['espirito da verdade', 'verdade'] },
          { nome: 'Espírito de Glória', alias: ['espirito de gloria', 'espirito da gloria', 'gloria'] },
          { nome: 'Espírito de Vida', alias: ['espirito de vida', 'espirito da vida', 'vida'] }] },
        { titulo: 'Dons ministeriais de Romanos 12', versiculo: 'Romanos 12:6-8', pontos: 10, itens: [
          { nome: 'Profecia', alias: ['profecia', 'profetizar'] },
          { nome: 'Ministério (servir)', alias: ['ministerio', 'servir', 'servico', 'ministrar'] },
          { nome: 'Ensino', alias: ['ensino', 'ensinar'] },
          { nome: 'Exortação', alias: ['exortacao', 'exortar', 'encorajar', 'consolar'] },
          { nome: 'Repartir (assistência)', alias: ['repartir', 'contribuir', 'assistencial', 'assistencia', 'liberalidade', 'doar'] },
          { nome: 'Presidir (administração)', alias: ['presidir', 'administracao', 'administrar', 'lideranca', 'liderar'] },
          { nome: 'Misericórdia', alias: ['misericordia', 'exercer misericordia'] }] }
      ]
    },

    /* ------------------------------------------------------------------ */
    /* uma rodada por bloco de lições, tirada da "Hora da Revisão" */
    {
      id: 'relampago', nome: 'Rodada Relâmpago', icone: '⚡',
      tipo: 'relampago', pontos: 10, tempo: 60,
      descricao: 'Um minuto, muitas perguntas, sem pensar muito.',
      perguntas: [
        { titulo: 'Lições 1 a 3: quem é o Espírito Santo', itens: [
          ['O Espírito Santo é qual Pessoa da Trindade?', 'A terceira'],
          ['O que quer dizer Paracleto?', 'Consolador'],
          ['Como se chama saber todas as coisas?', 'Onisciência'],
          ['E estar em todo lugar?', 'Onipresença'],
          ['Qual outro nome do novo nascimento?', 'Regeneração'],
          ['Quem foi conversar com Jesus de noite?', 'Nicodemos'],
          ['Quem mentiu ao Espírito Santo junto com Ananias?', 'Safira'],
          ['O que quer dizer o nome Icabô?', 'Foi-se a glória'],
          ['Que nome do Espírito aparece em Gênesis 1:2?', 'Espírito de Deus'],
          ['E em Atos 16:7?', 'Espírito de Jesus'],
          ['Quem é o alicerce da igreja?', 'Jesus Cristo'],
          ['E quem é o construtor da igreja?', 'O Espírito Santo'],
          ['Que símbolo do Espírito aparece em Atos 2:3?', 'Fogo'],
          ['Em que forma o Espírito desceu no batismo de Jesus?', 'Pomba'],
          ['Com o que Jesus comparou o Espírito ao falar com Nicodemos?', 'Vento'],
          ['Que símbolo lembra a unção de reis e sacerdotes?', 'Óleo'],
          ['Quais duas ciências ajudam a interpretar a Bíblia?', 'Exegese e Hermenêutica'],
          ['Jesus prometeu enviar “outro” o quê?', 'Consolador']] },
        { titulo: 'Lições 4 a 6: o Espírito no AT, no NT e em Jesus', itens: [
          ['Na criação, o Espírito se movia sobre a face de quê?', 'Das águas'],
          ['Que sentido tem “mover” em Gênesis 1:2, segundo a revista?', 'Chocar'],
          ['Quem encheu Josué de sabedoria?', 'O Espírito Santo'],
          ['Quem substituiu Moisés na liderança do povo?', 'Josué'],
          ['O Espírito revestiu Gideão, e ele tocou o quê?', 'A buzina (trombeta)'],
          ['Quem ungiu Saul e Davi?', 'Samuel'],
          ['Como se chamam os cinco primeiros livros da Bíblia?', 'Pentateuco'],
          ['Em que cidade os discípulos esperaram a promessa?', 'Jerusalém'],
          ['Em que festa o Espírito foi derramado?', 'Pentecostes'],
          ['Que profeta anunciou o Espírito derramado sobre toda carne?', 'Joel'],
          ['Quem pregou no dia de Pentecostes?', 'Pedro'],
          ['Que centurião romano recebeu Pedro em casa?', 'Cornélio'],
          ['Quem o Espírito levou até o eunuco etíope?', 'Filipe'],
          ['Que milagre na porta do Templo mostrou o poder da igreja?', 'A cura do coxo'],
          ['Quem gerou Jesus no ventre de Maria?', 'O Espírito Santo'],
          ['Quem levou Jesus ao deserto para ser tentado?', 'O Espírito Santo'],
          ['Que profeta Jesus leu na sinagoga de Nazaré?', 'Isaías'],
          ['Com quantos anos, mais ou menos, Jesus foi batizado?', '30']] },
        { titulo: 'Lições 7 a 9: no crente, o batismo e os dons', itens: [
          ['O Espírito convence o mundo do pecado, da justiça e do…?', 'Juízo'],
          ['O corpo de quem é salvo é templo de quem?', 'Do Espírito Santo'],
          ['O batismo no Espírito é um revestimento de quê?', 'De poder'],
          ['Qual o sinal do batismo no Espírito no Pentecostes?', 'Falar em outras línguas'],
          ['Quantas pessoas, mais ou menos, estavam no cenáculo?', '120'],
          ['Quem foi o último profeta do Antigo Testamento?', 'João Batista'],
          ['João batizava com água para quê?', 'Para o arrependimento'],
          ['Jesus batiza com o Espírito Santo e com quê?', 'Fogo'],
          ['Quem foi batizada no Espírito no 1º dia de 1901?', 'Agnes Ozman'],
          ['Como se recebe o batismo no Espírito?', 'Pela fé'],
          ['O que quer dizer a palavra “dom”?', 'Presente (dádiva)'],
          ['Em que capítulo de 1 Coríntios estão os dons espirituais?', '12'],
          ['Quantos são os dons espirituais de 1 Coríntios 12?', '9'],
          ['Dons de revelação, de locução e de…?', 'Poder'],
          ['Que dom completa a variedade de línguas?', 'Interpretação de línguas'],
          ['Em que carta estão os dons ministeriais?', 'Romanos'],
          ['Que dom aparece nas duas listas de dons?', 'Profecia'],
          ['Exortar é falar duro ou encorajar?', 'Encorajar']] },
        { titulo: 'Lições 10 a 13: poder, fruto, pecado e missões', itens: [
          ['No Antigo Testamento, quem mantinha o fogo aceso no altar?', 'Os sacerdotes'],
          ['Quem nos deixou o exemplo de uma vida de oração?', 'Jesus'],
          ['Dá para ser templo de Deus e guardar raiva do próximo?', 'Não'],
          ['Jesus é a videira, e nós somos…?', 'As varas (ramos)'],
          ['Quantas virtudes tem o fruto do Espírito?', '9'],
          ['Que virtude quer dizer “longo ânimo”?', 'Longanimidade'],
          ['Que virtude é o domínio próprio?', 'Temperança'],
          ['O fruto vem pronto ou é cultivado?', 'Cultivado'],
          ['Em que carta está o fruto do Espírito?', 'Gálatas'],
          ['Quem tentou comprar o dom de Deus com dinheiro?', 'Simão, o mágico'],
          ['Quem disse aos líderes que eles resistiam ao Espírito?', 'Estêvão'],
          ['Os fariseus disseram que Jesus agia pelo poder de quem?', 'Belzebu'],
          ['Que pecado contra o Espírito não tem perdão?', 'A blasfêmia'],
          ['Qual a ordem de Efésios 5:18?', 'Enchei-vos do Espírito'],
          ['O batismo no Espírito vem pelo nosso esforço?', 'Não, pela graça'],
          ['Quem o Espírito mandou separar em Antioquia?', 'Paulo e Barnabé'],
          ['Atos 1:8: Jerusalém, Judeia e Samaria e…?', 'Os confins da terra'],
          ['Que profeta ouviu “A quem enviarei?”', 'Isaías']] }
      ]
    }
  ],

  /* ---------------------------------------------------------------------- */
  final: [
    { tema: 'O fruto do Espírito',
      pergunta: 'Escrevam as nove virtudes do fruto do Espírito.',
      resposta: 'Amor, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão e temperança (valem os nomes de outras versões, como alegria, paciência e domínio próprio).',
      versiculo: 'Gálatas 5:22-23' },
    { tema: 'O Consolador convence',
      pergunta: 'Segundo João 16:8, o Espírito Santo convence o mundo de três coisas. Quais?',
      resposta: 'Do pecado, da justiça e do juízo.',
      versiculo: 'João 16:8-11' },
    { tema: 'Os símbolos',
      pergunta: 'Escrevam os cinco símbolos do Espírito Santo estudados na lição 3.',
      resposta: 'Água, fogo, vento, óleo (unção) e pomba.',
      versiculo: 'Jo 7:38-39; At 2:2-3; 1 Jo 2:27; Lc 3:22' },
    { tema: 'Testemunhas',
      pergunta: 'Em Atos 1:8, Jesus disse onde os discípulos seriam testemunhas. Escrevam os lugares, na ordem.',
      resposta: 'Jerusalém, toda a Judeia e Samaria, e até os confins da terra.',
      versiculo: 'Atos 1:8' },
    { tema: 'Os grupos de dons',
      pergunta: 'A revista dividiu os nove dons espirituais em três grupos. Escrevam o nome dos três.',
      resposta: 'Dons de revelação, dons de locução e dons de poder.',
      versiculo: '1 Coríntios 12:8-10' },
    { tema: 'Os ungidos por Samuel',
      pergunta: 'Samuel ungiu os dois primeiros reis de Israel, e o Espírito do Senhor veio sobre eles. Quem eram?',
      resposta: 'Saul e Davi.',
      versiculo: '1 Samuel 10:1,10; 16:13' }
  ]
};
