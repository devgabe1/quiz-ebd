# Quiz Bíblico da EBD

Jogo de perguntas para dois times, feito para passar no telão.

## Como abrir

1. Dê dois cliques em `index.html` (abre no Chrome ou no Edge).
2. Aperte **F** (ou F11) para tela cheia e espelhe a tela no projetor.
3. Clique em **Montar os times**, escolha nomes, mascotes e cores, escreva os
   **integrantes de cada time** (um nome por linha; é obrigatório) e comece.

Funciona **sem internet**, com as letras no estilo certo: as fontes (Lilita One e
Baloo 2) estão embutidas no próprio jogo (`css/fontes.css`).

## No celular

O jogo também roda no celular e no tablet (pelo endereço do GitHub Pages): os jogos
ficam numa coluna, a página rola e os botões de ação ficam presos no pé da tela. As
dicas de teclas somem nas telas de toque; as cinemáticas terminam sozinhas.

- **Emojis iguais em todo aparelho:** os emojis são os desenhos **Fluent Emoji** da
  Microsoft (o mesmo estilo do Windows 11; licença MIT em `emoji/LICENSE.txt`), guardados
  em `emoji/` como imagens `.webp` de 256 px (desenhadas em alta resolução a partir do SVG
  oficial e reduzidas com suavização, para as bordas ficarem lisas em qualquer tela). O
  `js/emoji.js` troca cada emoji da tela pela imagem. Para usar um emoji novo nas perguntas,
  coloque o `.webp` dele em `emoji/` (nome = código, ex. `1f525.webp`, fundo transparente) e
  acrescente o código na lista do `js/emoji.js`; sem isso ele aparece com o emoji do
  próprio aparelho.
- **iPhone no silencioso:** o jogo pede ao Safari para tratar o som como mídia (igual a
  um vídeo), então toca mesmo com a chave no silencioso. Precisa de um toque na tela
  antes do primeiro som e o volume de mídia do aparelho ligado.

## Vinheta de abertura e música de fundo

- **Vinheta:** toca sozinha logo depois de montar os times (**Começar o jogo**) e, quando
  termina, aparece o painel dos jogos.
  São uns 13 segundos: o emblema da Quadrangular se monta peça por peça, o título entra,
  os dois times aparecem e termina com "Que comecem os jogos!" e confete.
  Só a tecla **Esc** pula (clique não pula, para ninguém pular sem querer).
- **Música de fundo:** começa sozinha no primeiro clique ou tecla (o navegador não deixa
  tocar antes). É **composta na hora**, e em **Ajustes → Trilha sonora** dá para escolher
  entre duas:
  - **Swing e épica:** alterna dois estilos.
    - **Swing**, jazz rápido com contrabaixo caminhando, piano de ragtime, clarinete,
      metais e bateria de jazz.
    - **Épico**, eletrônico com guitarra pesada: arpejo de sintetizador com eco (às vezes
      em compasso 7/8), subida com a caixa acelerando, "drop" com guitarras e um solo de
      sintetizador.
  - **Desenho anos 30:** jazz frenético de desenho animado antigo, no clima das músicas
    de chefão de fase, com som de **disco de vinil** (chiado, estalos, mono e a rotação
    que oscila um pouco). Cada canção é de um jeito:
    - big band de chefão (a que sai mais), bem rápida: bateria sem parar, metais e
      saxofones se revezando, notas agudas "gritadas", trombone deslizando, corridas de
      xilofone, solo de tambores, o último refrão subindo de tom e um final com a banda
      subindo em escala até o acorde final;
    - a mesma big band em tom menor, com clarinete e tambores "da selva";
    - dixieland rápido, com trompete, clarinete fazendo floreios, tuba e banjo;
    - ragtime rápido, com piano stride, tuba, banjo e o xilofone na melodia.

  As melodias são todas inventadas na hora, sem copiar música nenhuma. Cada canção dura
  de 1 a 2 minutos e sorteia o seu tom, andamento, acordes, frases e ritmos. Quando uma
  acaba, vem outra diferente, então não fica repetindo o mesmo trecho. A música fica bem
  abaixo dos sons do jogo e abaixa ainda mais quando toca um acerto, erro ou suspense.
  Nas perguntas fica bem baixinha e calma, sem bateria nem melodia, para o time pensar.
- **N** liga e desliga a música a qualquer momento. O volume (Baixa, Média, Alta) fica
  em **Ajustes**, separado do volume dos efeitos.

## Gabarito para quem comanda

Na tela inicial, o botão **Gabarito para imprimir** abre `gabarito.html` (dá para
abrir esse arquivo direto também). Ele lista todas as perguntas e respostas de cada
jogo e tem uma **busca**: digite uma palavra da pergunta da vez (por exemplo "perfume"
ou "Golias") para achar a resposta. O botão **Imprimir** gera a versão em papel A4.

As perguntas aparecem no jogo em ordem sorteada, então use a busca ou procure pelo
nome do jogo. Não abra o gabarito no computador ligado ao telão durante o jogo:
imprima antes ou abra em outro aparelho.

## Ensaio antes do dia

Vale fazer no computador e no projetor de verdade, uns dias antes:

1. Copie a pasta inteira do jogo para o computador (ou pen drive) e abra o
   `index.html` com dois cliques, **sem internet**, para conferir as letras e os desenhos.
2. Ligue no projetor, aperte **F** para tela cheia e veja do fundo da sala se dá para
   ler as perguntas e o placar.
3. Em **Ajustes**, teste o volume dos sons nas caixas da igreja (comece no **Alto**;
   o volume de verdade se acerta melhor na mesa de som ou na caixa).
   Monte os times de teste para ver a vinheta e acerte o volume da música de fundo para não atrapalhar as falas.
4. Monte os times com nomes de teste e jogue duas rodadas (inclusive a roleta de nomes).
5. Imprima o gabarito.
6. No dia, comece um **Novo jogo** (o ensaio fica salvo no navegador).

O jogo salvo fica guardado no navegador daquele computador: se trocar de computador,
o placar não vai junto.

Som baixo? Em **Ajustes**, mude "Volume dos sons" para **Máximo** (toca um som de
teste ao trocar). Se ainda for pouco, ligue o computador na mesa de som da igreja.

O jogo fica salvo sozinho: se fechar sem querer, abra de novo e clique em
**Continuar o jogo**.

## Como jogar

- No painel, escolha um jogo ou clique em **Girar a roleta** para sortear.
- Antes de cada rodada, **duas roletas de nomes** sorteiam uma pessoa de cada time.
  Cada pessoa joga **uma vez** até todos do time terem jogado; depois a volta recomeça.
  Se alguém não puder jogar, use **Sortear de novo**.
- **Em cada rodada as duas equipes jogam uma vez**, no mesmo jogo: primeiro a pessoa
  sorteada do time da vez responde a uma pergunta, depois a pessoa sorteada do outro
  time responde a outra pergunta. Quem comanda o computador revela e marca os pontos.
- Depois das duas jogadas, **Próxima rodada** volta ao painel, e quem começa a próxima
  rodada é o outro time. O painel mostra quantas rodadas cada jogo ainda tem.
- No fim, a **Aposta Final**, em **2 rodadas**. Antes de cada rodada, uma cinemática sorteia
  quem representa cada time e o tema: os nomes giram num rolo de caça-níquel, o de um time
  trava primeiro e o outro vai freando com o coração disparando; depois um terceiro rolo
  sorteia o **tema** entre os que ainda não foram usados. Na 2ª rodada sai alguém diferente
  da 1ª (se o time tiver mais de uma pessoa). Se alguém não puder, use **Sortear de novo**
  (sorteia representantes e tema de novo). Depois cada time aposta pontos (até o que tem no
  momento) e o representante escreve a resposta num papel. Só depois da 2ª rodada aparece
  **Ver o campeão**. Se sair para o painel no meio, a Aposta Final continua de onde parou.
  Durante a 2ª rodada o placar do alto mostra **???** (para não estragar a revelação do
  campeão) e não abre a correção de pontos.
- **Revelação do campeão:** ao encerrar, uma cinemática de uns 20 segundos:
  1. os dois placares sobem juntos sob holofotes, com rufo de tambor, e **travam
     empatados** (ninguém sabe ainda quem ganhou);
  2. a luz pula de um time para o outro, cada vez mais rápido, com o coração disparando;
  3. um instante de silêncio no escuro;
  4. a revelação: o placar do campeão dispara até o valor final, ele cresce no centro,
     ganha a coroa e a faixa "Campeões!", com fanfarra e confete.

  No empate, os dois aparecem juntos. Só o **Esc** pula; na tela final, **Rever a
  revelação** passa de novo.
- **Música do campeão:** para tocar uma música de vocês na revelação (no lugar da
  fanfarra), coloque o arquivo na pasta `musica` com o nome **`campeao.mp3`** (serve
  também `.m4a`, `.ogg` ou `.wav`). Ela continua na tela final, e a música de fundo volta
  quando ela termina. Use um arquivo que vocês tenham o direito de tocar no evento.

## Atalhos de teclado

| Tecla | O que faz |
|---|---|
| Enter | Ação principal (o botão dourado) |
| R | Revelar a resposta |
| A / M / E | Acertou / meio certo / errou |
| D | Dica ou próxima pista |
| 1 a 4 | Escolher uma opção (nos jogos de duas opções, 1 e 2) |
| T ou Espaço | Pausar o cronômetro |
| V | Trocar a vez (no painel) |
| N | Ligar ou desligar a música de fundo |
| Esc | Fechar janela ou pular cinemática |

Clicar no placar de um time abre a correção de pontos (e o "desfazer").

Para o rodapé do painel ficar limpo, **Trocar a vez**, **Corrigir placar**, **Tela cheia**,
**Atalhos** e **Encerrar e ver o campeão** ficam em **Ajustes → Durante o jogo** (as teclas
V, F e ? continuam valendo). Encerrar por lá pula o que faltar da Aposta Final; no fim normal,
a própria Aposta Final leva ao campeão. Som e música também se mudam só em **Ajustes**
(a tecla N continua ligando e desligando a música).

## Os 16 jogos

| Jogo | Como funciona |
|---|---|
| Do Tamanho Certo | Esticar ou encolher a figura (Golias, a arca de Noé, a estátua de Nabucodonosor…) ao lado de uma referência em escala. Tamanho: alça ⤢, botões −/+, rodinha do mouse ou setas ↑ ↓. Posição: arraste a figura ou use ◀ ▶ (setas ← →). Shift = ajuste fino. Tem som: o tom sobe quando a figura cresce |
| Quanto Vale Hoje? | Converter moedas da Bíblia para reais (o perfume de Maria, as moedas de Judas…). O palpite é dado numa **régua de preços** (de R$ 0,10 a R$ 10 bilhões, cada trecho ×10). Arraste o marcador, use −/+, as setas ou a rodinha; para um valor exato, digite no campo ao lado |
| Mais ou Menos? | A Bíblia contra o mundo de hoje: maior ou menor? |
| Bíblia em Números | Chutar números; quanto mais perto, mais pontos |
| Perfil Secreto | Um perfil misterioso solta pistas; quanto antes acertar, mais vale |
| Emojis da Bíblia | Uma história contada só com emojis |
| Zoom Bíblico | Um objeto visto bem de perto vai se afastando; vale mais quem acerta cedo |
| Tá na Bíblia? | Versículo ou ditado popular? |
| Aconteceu ou Não? | Um fato aparece na tela: aconteceu ou não aconteceu? Muitos parecem absurdos e estão na Bíblia (o machado que boiou, o menino que espirrou sete vezes…), e outros soam certos mas não aconteceram |
| Quem Disse? | Frases famosas: quem falou? |
| Linha do Tempo | Colocar acontecimentos na ordem certa |
| O Intruso | Qual dos quatro não combina? |
| Cardápio Bíblico | Quem comeu este prato? As 4 opções aparecem logo de cara e valem 100 pontos |
| Versículo Embaralhado | Montar o versículo com as palavras fora de ordem. Ao revelar, o jogo conta as palavras no lugar certo e dá os pontos proporcionais (10 de 16 certas ≈ 65 de 100) |
| Complete a Lista | Um minuto para lembrar apóstolos, pragas, milagres de Jesus… |
| Rodada Relâmpago | Um minuto de perguntas rápidas. No fim aparece a lista de tudo o que foi perguntado: clique numa pergunta para trocar entre acertou e errou, e depois em **Dar os pontos** |

## Público

As perguntas foram pensadas para adolescentes e jovens: a maioria é de histórias bem
conhecidas (Davi e Golias, Jonas, Daniel, os milagres de Jesus…), e cada jogo guarda
uma ou duas perguntas menos conhecidas para dar desafio.

## Versão da Bíblia

A versão padrão é a **NVI** (Nova Versão Internacional). Em **Ajustes → Versão da
Bíblia** dá para trocar por **NTLH**, **ARC**, **ARA** ou **NAA**; o gabarito segue a
mesma escolha. (O texto-base de `js/dados.js` está na NTLH; as outras versões trocam só o
que muda.) Os textos de cada versão estão em `js/versoes.js`, copiados palavra por
palavra de cada tradução (conferidos no app da Bíblia, bible.com). O que muda:

- **Versículo Embaralhado** e **Quem Disse?**: as frases saem na versão escolhida.
- **Mt 18:22** (Bíblia em Números): na NTLH Jesus manda perdoar "setenta e sete vezes"
  (resposta 77); nas outras, "setenta vezes sete" (resposta 490).
- **Fruto do Espírito** (Complete a Lista): os nomes seguem a versão (ex.: na ARC, gozo,
  longanimidade, benignidade, fé, mansidão e temperança). Qualquer sinônimo de qualquer
  versão é aceito.
- Nas explicações e curiosidades, as citações literais da NTLH viram paráfrases sem aspas
  nas outras versões (assim nada aparece como "palavra exata" de uma tradução que não é).

Na NTLH as moedas aparecem como "moedas de prata"; o jogo explica o valor original em
denários e talentos.

Textos bíblicos: Nova Tradução na Linguagem de Hoje (NTLH) © 2000 Sociedade Bíblica do
Brasil; Almeida Revista e Corrigida (ARC) © 2009, Almeida Revista e Atualizada (ARA) © 1993
e Nova Almeida Atualizada (NAA) © 2017 Sociedade Bíblica do Brasil; Nova Versão
Internacional (NVI) © 2000, 2011 Biblica, Inc. Usados como citações curtas, com crédito,
para fins de estudo bíblico.

## Desenhos

Os objetos bíblicos do "Do Tamanho Certo" (Golias, arca de Noé, Arca da Aliança,
estátua de Nabucodonosor, cama de Ogue, templo, pátio do Tabernáculo, a Nova Jerusalém,
o rolo voador de Zacarias e a forca de Hamã) e as referências (homem, girafa, campo,
ônibus, cama, violão e a Lua) são desenhos próprios, em `js/arte.js`, feitos com as
proporções descritas na Bíblia. O "Mais ou Menos?" usa os mesmos desenhos onde cabem.

O "Zoom Bíblico" também tem desenhos próprios para os 14 objetos, na versão bíblica:
galo, arco-íris, pomba com a folha de oliveira, serpente, camelo (dromedário), escada
até as nuvens, sal grosso, trombeta de chifre de carneiro (shofar), lamparina de barro,
cacho de uvas, a funda de Davi com as pedras, favo de mel, cesto e a estrela no céu. Eles continuam nítidos
mesmo ampliados.

O "Cardápio Bíblico" tem um desenho para cada prato (gafanhotos com mel, o corvo trazendo
pão, o ensopado de lentilhas, o maná com as codornizes, os pães e peixes do menino,
a fruta proibida…).

No "Perfil Secreto", o retrato do personagem **se monta a cada pista**:
1ª pista, uma silhueta com "?"; 2ª, o cenário e a roupa; 3ª, o rosto (cabelo, barba, véu);
4ª, um objeto da história; 5ª, o objeto mais marcante (as tábuas de Moisés, a coroa de
Ester, o galo de Pedro, o grande peixe de Jonas…). Ao revelar, aparece o retrato completo.

O "Emojis da Bíblia" continua com emojis, porque essa é a brincadeira.

Na tela inicial, os quatro losangos são os símbolos da Igreja do Evangelho Quadrangular:
a cruz (Jesus salva), a pomba (Jesus batiza com o Espírito Santo), o cálice (Jesus cura,
desenhado em `js/arte.js`, porque não existe emoji de cálice) e a coroa (Jesus vai voltar).

## Duas listas de perguntas

Na tela inicial, em **Perguntas**, escolha a lista:

- **Gerais:** os 16 jogos de sempre (`js/dados.js`).
- **Revista do trimestre:** perguntas tiradas da revista da EBD, *Lições Bíblicas
  Juvenis* (CPAD), tema **"Espírito Santo: Deus presente em nós"** (`js/dados-revista.js`).
  São 14 jogos: Do Tamanho Certo, Quanto Vale Hoje? e Mais ou Menos? (os mesmos da lista
  geral, copiados de `js/dados.js`), mais Bíblia em Números, Perfil Secreto, Emojis,
  **Verdade ou Mentira?**, Aconteceu ou Não?, Quem Disse?, Linha do Tempo, O Intruso,
  Versículo Embaralhado, Complete a Lista e Rodada Relâmpago (um pacote por bloco de
  lições), com perguntas da revista, e 6 temas na Aposta Final. Zoom e Cardápio ficam de fora.
  As citações estão na **ARC**, a versão da revista; nesta lista a versão da Bíblia
  escolhida nos Ajustes não muda nada.

Cada lista tem o **seu jogo salvo** e as **suas perguntas criadas ou desligadas**: trocar
de lista não apaga nada da outra. Na primeira vez, a lista da revista aproveita os times e
os ajustes da lista geral. O gabarito mostra a lista escolhida e tem um link para ver a
outra. Um arquivo exportado só pode ser importado na mesma lista.

## Escolher e criar perguntas (sem mexer no código)

Em **Ajustes → Perguntas → Escolher e criar perguntas**, quem comanda prepara o jogo antes
do culto:

- **Desligar:** cada pergunta tem uma chave. Desligada, ela não aparece no jogo nem no
  gabarito. Um jogo com menos de 2 perguntas ligadas sai do painel (cada rodada usa uma
  pergunta por time); a Aposta Final precisa de pelo menos 2 temas.
- **Criar:** o botão **Nova pergunta** abre um formulário próprio de cada jogo (frase,
  opções com a certa marcada, pistas, itens, ordem certa…). As perguntas criadas ganham a
  marca **sua** e podem ser editadas ou apagadas. Dá para criar em todos os jogos, menos
  "Do Tamanho Certo", "Quanto Vale Hoje?" e "Mais ou Menos?", que usam desenhos e contas
  próprias (nesses, só desligar).
- **Onde fica salvo:** só no navegador deste computador (não vai para o site, e as outras
  pessoas que abrem o site não veem). Limpar os dados do navegador apaga tudo.
- **Exportar / Importar arquivo:** gera um `.json` com tudo o que foi desligado e criado,
  para guardar uma cópia ou levar para o computador do telão. Importar troca o que está
  salvo pelo conteúdo do arquivo.
- **Voltar ao original:** apaga as perguntas criadas e liga todas de novo.

A lista mostra as respostas: prepare antes, não com a janela aberta no telão.

## Editar perguntas no código

Todas as perguntas originais estão em `js/dados.js`, com comentários. Para trocar uma,
copie um item parecido, mude o texto e salve.

Ao publicar uma versão nova no GitHub Pages, aumente o `?v=` dos arquivos em `index.html`
e `gabarito.html`: assim o navegador de quem já abriu o site busca os arquivos novos.

Medidas usadas: 1 côvado ≈ 45 cm; 1 siclo ≈ 11,4 g; 1 talento ≈ 34 kg;
1 denário = 1 dia de trabalho (Mt 20:2). Em reais, 1 dia de trabalho = **salário mínimo ÷ 30**,
como o valor diário oficial: com o salário mínimo de 2026, R$ 1.621 (Decreto 12.797/2025),
dá R$ 54,04 por dia. Quando o salário mínimo mudar, troque o valor em **Ajustes**
("Salário mínimo"), e os preços do jogo e do gabarito acompanham.
