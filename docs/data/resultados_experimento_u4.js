window.EXPERIMENTO_U4_DATA = {
  "status_experimento_prompts": "concluido",
  "atualizado_em": "2026-12-11 00:10",
  "revisao_humana_adicional": false,
  "modelo_jev": "jev-1.14.0 (TypeSafe API / Choice)",
  "amostra_total": 100,
  "distribuicao_ouro": {
    "positivo": 86,
    "neutro": 8,
    "negativo": 6
  },
  "distribuicao_clube_amostra": {
    "Palmeiras": 94,
    "Internacional": 6
  },
  "prompts": {
    "prompt_1_simples": {
      "titulo": "Prompt 1 — Instrução Simples (Zero-Shot Minimalista)",
      "instructions": "Classifique o sentimento deste comentário em positivo, neutro ou negativo.",
      "criteria": {
        "positivo": "Comentário com sentimento positivo.",
        "neutro": "Comentário neutro ou sem sentimento definido.",
        "negativo": "Comentário com sentimento negativo."
      }
    },
    "prompt_2_contextualizado": {
      "titulo": "Prompt 2 — Instrução Contextualizada ao Domínio Futebolístico",
      "instructions": "Classifique o sentimento predominante expresso por um torcedor neste comentário de vídeo de futebol brasileiro (Palmeiras ou Internacional). Interprete a pragmática de torcida: gírias elogiosas ou palavrões de exaltação ('é foda', 'aqui é Palmeiras porra', 'pedir desculpas pro jogador'), gritos de guerra ('Avanti Palestra', 'Vamo Inter') e emojis de choro em mensagens de emoção, orgulho ou solidariedade ('😢', '😭', '🙏') expressam apoio POSITIVO, e não negatividade. Se o comentário apenas faz uma pergunta, observação tática/administrativa ou equilibra elogio e ressalva na mesma medida, escolha NEUTRO.",
      "criteria": {
        "positivo": "Apoio ao clube/elenco/pessoa, comemoração, orgulho, gratidão, votos de recuperação/força, gritos de torcida (ex.: 'Avanti Palestra'), redenção bem-humorada ('fila pra pedir desculpas') ou comoção solidária com emojis de choro.",
        "neutro": "Pergunta factual, descrição de lance, sugestão tática/administrativa sem hostilidade, cautela para próximo jogo ou comentário misto onde elogio e crítica pontual se equilibram sem polaridade dominante.",
        "negativo": "Crítica predominante a jogadores/técnico/diretoria, cobrança ríspida, frustração, ironia depreciativa, xingamento hostil ou provocação de rival contra o clube."
      }
    }
  },
  "metricas": {
    "jev_unidade3_referencia": {
      "n": 100,
      "correct": 89,
      "accuracy": 0.89,
      "macro_f1": 0.5969,
      "weighted_f1": 0.8787,
      "mean_conf_all": 0.8185,
      "mean_conf_correct": 0.8738,
      "mean_conf_wrong": 0.3709,
      "per_class": {
        "positivo": {
          "precision": 0.9647,
          "recall": 0.9535,
          "f1": 0.9591,
          "support": 86
        },
        "neutro": {
          "precision": 0.5,
          "recall": 0.125,
          "f1": 0.2,
          "support": 8
        },
        "negativo": {
          "precision": 0.4615,
          "recall": 1.0,
          "f1": 0.6316,
          "support": 6
        }
      },
      "confusion_matrix": [
        [
          82,
          1,
          3
        ],
        [
          3,
          1,
          4
        ],
        [
          0,
          0,
          6
        ]
      ]
    },
    "prompt_1_simples": {
      "n": 100,
      "correct": 85,
      "accuracy": 0.85,
      "macro_f1": 0.4972,
      "weighted_f1": 0.8464,
      "mean_conf_all": 0.8637,
      "mean_conf_correct": 0.9255,
      "mean_conf_wrong": 0.5133,
      "per_class": {
        "positivo": {
          "precision": 0.9753,
          "recall": 0.9186,
          "f1": 0.9461,
          "support": 86
        },
        "neutro": {
          "precision": 0.0,
          "recall": 0.0,
          "f1": 0.0,
          "support": 8
        },
        "negativo": {
          "precision": 0.375,
          "recall": 1.0,
          "f1": 0.5455,
          "support": 6
        }
      },
      "confusion_matrix": [
        [
          79,
          3,
          4
        ],
        [
          2,
          0,
          6
        ],
        [
          0,
          0,
          6
        ]
      ]
    },
    "prompt_2_contextualizado": {
      "n": 100,
      "correct": 95,
      "accuracy": 0.95,
      "macro_f1": 0.8623,
      "weighted_f1": 0.9447,
      "mean_conf_all": 0.8916,
      "mean_conf_correct": 0.9085,
      "mean_conf_wrong": 0.57,
      "per_class": {
        "positivo": {
          "precision": 0.9551,
          "recall": 0.9884,
          "f1": 0.9714,
          "support": 86
        },
        "neutro": {
          "precision": 0.8,
          "recall": 0.5,
          "f1": 0.6154,
          "support": 8
        },
        "negativo": {
          "precision": 1.0,
          "recall": 1.0,
          "f1": 1.0,
          "support": 6
        }
      },
      "confusion_matrix": [
        [
          85,
          1,
          0
        ],
        [
          4,
          4,
          0
        ],
        [
          0,
          0,
          6
        ]
      ]
    },
    "concordancia_p1_p2": {
      "total_comparados": 100,
      "concordantes": 86,
      "divergentes": 14,
      "taxa_concordancia": 0.86,
      "p1_acertou_sozinho": 1,
      "p2_acertou_sozinho": 11
    }
  },
  "comentarios": [
    {
      "comment_id": "fa6c089b-1758-441c-bf46-9e80ba13cb82",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Aqui é palmeiras por...💚💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.94,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "09074e6d-14e5-4d61-8dec-95c34b86f726",
      "clube_nome": "Internacional",
      "texto_bruto": "Sou Fluminense e passei a torcer pela permanência do Inter no momento em que o Abel foi anunciado como treinador. Abel Braga, um gigante do futebol!!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.98,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "bf0040a1-054a-4014-938b-2711e2ced229",
      "clube_nome": "Palmeiras",
      "texto_bruto": "💚💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.92,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.7
    },
    {
      "comment_id": "ecf2fc26-85ec-4641-801f-f487aa6a5216",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Tinha que reativar o Palmeiras B URGENTE e entregar nas mãos de João Paulo Sampaio, os grandes times da Europa tem um time B, Real Madrid, Barcelona, Villareal… todos tem um time B.",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.04,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.01,
      "p2_sentimento": "neutro",
      "p2_confianca": 0.82
    },
    {
      "comment_id": "adb25277-d39a-4530-ad64-d182d9e84345",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabens para a SEP, linda essa camisa. CM, repõe muito mal a bola, precisa fazer um estagio com Weverton.",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.71,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.76,
      "p2_sentimento": "neutro",
      "p2_confianca": 0.31
    },
    {
      "comment_id": "90a6ae75-1d08-474b-835e-572ae425ae68",
      "clube_nome": "Palmeiras",
      "texto_bruto": "QUE CAGADA VENDEREM, NÃO, DAREM DE GRAÇA KAIKE E RIQUELME ! ESSA GENTE É MUITO RUIM DE NEGÓCIO ! TEM PESSOAS QUE APELAM, MAS NÃO EXISTE OUTRO TERMO PRA LEILA E O DIRETOR DE FUTEBOL DELA : É A BURRA E O BURROS !",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "negativo",
      "p1_confianca": 1.0,
      "p2_sentimento": "negativo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "f1745574-364f-43bc-87e1-c65c7ed82159",
      "clube_nome": "Palmeiras",
      "texto_bruto": "VAMOS PRA CIMA GUERREIROS VERDES E Q NOSSO PALESTRA CONTINUE JOGANDO MELHOR COM INTENSIDADE E COM ENTROSAMENTO ; COM ORGANIZAÇÃO E FINALIZAÇÕES CERTA NO GOL. VAMOS SIM COM PÉ NO CHÃO , LUTA ATÉ O FIM DA TEMPORADA PELOS OS TÍTULOS DISPUTADOS E PRINCIPALMENTE A LIBERTADORES. O LEMA É O DO ABEL (TODOS SOMOS UM).VALEU SEP PARABÉNS PELOS 112 ANOS. (AVANTI PALESTRA).🇳🇬⚽️🤩🐷🇳🇬",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.98,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "80279939-cdfb-414c-bd30-b77a96ccca96",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Chorei aqui com a declaração do Lito....orando muito por ele! Parabéns meu Verdão!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.72,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.88,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "fc982c77-f073-4979-9905-4efdc6ea538d",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Essa camisa é linda demais",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.86
    },
    {
      "comment_id": "95fb3910-21f1-4760-8ac7-842e509b94e7",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Vai com Deus Allan, mas um dia volta pra sua casa 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.59,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.89,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.64
    },
    {
      "comment_id": "a4a50083-fc1f-4036-8f0c-60646396d6d9",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Like 👍 like 👍",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.96,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.91,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.43
    },
    {
      "comment_id": "1ab926ca-cd75-4f3b-b402-bea6e9e5b910",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Era pra ter sido uma goleada histórica diante do Santos, 6 x 0 💚🏆",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.43,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.66,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.73
    },
    {
      "comment_id": "345fbc43-b034-44cf-bdde-b41f440d33ce",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Obrigado TV Palmeiras, por nós presentear com este vídeo lindo.",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.9,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "189baa4c-c2af-4c9d-9a2a-51feef51dd9c",
      "clube_nome": "Palmeiras",
      "texto_bruto": "avanti palestra é palmeiras",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "neutro",
      "jev_u3_confianca": 0.24,
      "p1_sentimento": "neutro",
      "p1_confianca": 0.31,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "c65df063-09e3-4082-9a0b-c6a80abe6aa8",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Oloko chorei no vídeo do Lito! Jamais desistir💚🤍💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.77,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.89,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.94
    },
    {
      "comment_id": "0367c156-8153-4cae-b3ad-5bd06ec860bb",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Eu duvido que exista um Palmeirense que não chorou ouvindo o Lito …",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.83,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.64,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "ab13a233-d510-4db0-a52c-d235aa220496",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabéns muitos anos muitos títulos pra nós amém",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.88,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "023530fc-4284-4803-815c-49f39d44bc28",
      "clube_nome": "Internacional",
      "texto_bruto": "Só não se arrepia e comemora o que foi esse livramento quem não tem noção do buraco que o Inter iria entrar se fosse para a serie B. Seria algo como apagar 10 anos de futuro do clube no minimo, pra sempre agora é foco total nos 45 pontos todo ano. Quem cair agora não volta mais do mesmo tamanho!!!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.4,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.7,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.35
    },
    {
      "comment_id": "bc6376ba-b28e-4512-92ac-7136ca6a93ae",
      "clube_nome": "Palmeiras",
      "texto_bruto": "😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😍😘😘",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "e3404e5e-2dc1-4039-ac75-038194652c7f",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Te amo Palmeiras! Esse ano é nosso, se Deus quiser 🙏🏼💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "a978f90f-f0a2-4d16-addb-85332ffd2e7b",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Avante Palestra 💚🎉",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "069a8ae6-16e0-46f9-8014-af3b227b4d83",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Que orgulho eu tenho desse time 😢😢❤❤",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "d667d388-99f2-4d34-9e54-d6da17cd415d",
      "clube_nome": "Palmeiras",
      "texto_bruto": "O vídeo mais emocionante que você verá hoje. 🥹 O time realmente é uma família. Contagiou, os jogadores felizes pelo Giay 👏 Que Deus restaure a saúde do Litoral",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "09c4ffc6-2130-42e7-b8cb-120bf0095b1e",
      "clube_nome": "Internacional",
      "texto_bruto": "Alan Patrick totalmente sem sal no vestiário, falando baixo e olhando para o chão. Lamentável ainda renovar com esse cara por quase 2 milhões por mês. Água de salsicha, picolé de chuchu... Sem sangue! Mercado deveria ser o capitão.",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "negativo",
      "p1_confianca": 1.0,
      "p2_sentimento": "negativo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "f674406a-4100-45f0-bc1b-34bacca13b1f",
      "clube_nome": "Palmeiras",
      "texto_bruto": "AVANT PALESTRA 🟢⚪🐷",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.19,
      "p1_sentimento": "neutro",
      "p1_confianca": 0.68,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "07843dba-c05d-416d-97cb-f2aef3312ebc",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabéns a todos pelo esforço e pela vitória, Seguimos Juntos, Todos Somos Um 🐷💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "59dad2e2-7cf1-4e6e-9a6d-6c262287f867",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Fila pra pedir desculpas pro Flaco, eu critiquei tanto esse cara hahaha",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.12,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.09,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "6830c9ce-fdb5-4f42-a1ff-0348672a3d69",
      "clube_nome": "Palmeiras",
      "texto_bruto": "🤍💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.68,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.86,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.42
    },
    {
      "comment_id": "9f9a1092-e5c2-463e-97cd-2bd613714a55",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Cara, mto da hora ver o time unido. Rapaziada dividindo a felicidade pelo giay, que orgulho de torcer por esse clube! É mto bom pertencer. 🐷💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "4fd138db-1009-45d0-a113-37c9a5d65e2f",
      "clube_nome": "Palmeiras",
      "texto_bruto": "FORÇA LITO",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.96,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "7877841d-d769-4695-b77b-297090253731",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Eu não sei se vcs vão ver minha msm, mais eu acredito de todo coração que vcs consegui sim levantar todos os demais troféus, sei que não é facil tantos jogos, mais sejam como crianças a vontade de jogar bola, o desejo de ganhar, pra chegarem no topo é necessário sacrificar, é necessário lutar, é necessário sangrar pra obter a Vitória e levanta todas as taças, não existe adversários fracos, mais existe um Palmeiras capaz de vencer todos os jogos, DEUS abençoe",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "9ae6d033-0a3d-4943-885f-bd63578fdec6",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Entãooo em primeiro lugar parabéns Palmeiras jogadores e Abel Ferreira e comicao técnica pela volta do time jogar bem e em segundo lugar parabéns à Leila Pereira e Anderson Barros pela aquisição de jogadores bichados pior quê ela própria disse quê ô Palmeiras não era departamento médico ôque falar de Bruno Rodrigues e Paulinho 130milhões jogados fora e salário milionário sem ô jogador jogar à quase um ano custos e despesas pro clube e agora sem Allan e riquelmi filippe vão ter quê contratar um c10 um ponta e mais um c09 de área de nível técnico de seleção pra completar ô elenco à janela fecha dia 11 😎🤑",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.79,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.76,
      "p2_sentimento": "negativo",
      "p2_confianca": 0.42
    },
    {
      "comment_id": "ced5d9d5-5dce-4290-9777-3d62487f14e3",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Camisa linda, azul vivo ❤",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.8
    },
    {
      "comment_id": "6bb0a137-99e6-4e78-a02d-593356dfc8b6",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito a família Palmeiras está toda torcendo por você.",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.98,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "f516211b-f46b-47f6-b9ec-b7312af6949f",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabéns para o meu verdão, Deus abençoe todos 💚❤️🙏",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "56b581b3-e1d5-49a0-b29e-87e39e2df89e",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Feliz aniversário meu amor!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.8
    },
    {
      "comment_id": "cc866fbd-e8f6-4bd6-9a02-1e976add737c",
      "clube_nome": "Palmeiras",
      "texto_bruto": "força LITO AVANTI",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.84,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.86,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.91
    },
    {
      "comment_id": "134f19f4-97cd-4eff-9097-da1afc4a7469",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Avanti",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.28,
      "p1_sentimento": "neutro",
      "p1_confianca": 0.61,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "f0d05ceb-3ec3-40a3-8f23-74983a36aaf5",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Sua vascaína maldita cala sua boca cadê seu corno do seu marido",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "negativo",
      "p1_confianca": 1.0,
      "p2_sentimento": "negativo",
      "p2_confianca": 0.94
    },
    {
      "comment_id": "4531d65f-424c-417c-95cf-4fbb3002e2fc",
      "clube_nome": "Palmeiras",
      "texto_bruto": "“Ajudem uns ao outros..” por isso que o Árias passou aquela bola pro Roque..",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.68,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.85,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.53
    },
    {
      "comment_id": "1814a7a7-20a5-4817-bfaa-e0da2774cd3b",
      "clube_nome": "Palmeiras",
      "texto_bruto": "No aniversário do verde saiu a tão esperada assistência do Giay, apesar do gol perdido que poderia ter sido mais uma assistência, jogou muito, muita raça, Avanti Palestra!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "00a06dd5-828e-4625-ad93-104904e7cf31",
      "clube_nome": "Palmeiras",
      "texto_bruto": "A comemoração do flaco, fazendo “L” foi pro lito?",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "neutro",
      "jev_u3_confianca": 0.39,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.44,
      "p2_sentimento": "neutro",
      "p2_confianca": 0.22
    },
    {
      "comment_id": "d49485f4-fa87-4c01-b7c3-31a734020a40",
      "clube_nome": "Palmeiras",
      "texto_bruto": "aqui é palmeiras porraaaa força litooooo",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "8039ecb0-5b4c-4583-ab98-b8db386953f5",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabéns Palmeiras parabéns pelo 112 anos amante palestra Lito a cura vai chegar meu irmão confia em Deus Deus é o médico dos médicos que Jesus é o senhor doutor da cura confia",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.93,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "d6f4eae9-45da-4bf1-98fd-be7e38bbd928",
      "clube_nome": "Palmeiras",
      "texto_bruto": "💚💚💚💚💚💚💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.91,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.67
    },
    {
      "comment_id": "ce09c480-6569-4630-a5aa-69dedf663fe1",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Like 👍",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.61
    },
    {
      "comment_id": "a996e9d0-e315-433f-895c-c2d02ce4ce8a",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Força lito você é gigante e vai vencer essa batalha, AVANTI PALESTRA 🙏🏻💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "201f020b-703d-4c99-8984-a6e221eb15c4",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Caraca na Parte do Lito, foi dificil segurar a emoção, chorei mesmo, obrigado meu Palmeiras snif snif snif .....................................",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.89,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "308e1675-8f56-47a2-ba56-6dadab4e5549",
      "clube_nome": "Palmeiras",
      "texto_bruto": "MEU TIME DO CARALHO PALMEIRAS PORCA OS PALMEIRAS SÃO TUDO PEPPA PIG",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.25,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.77,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.91
    },
    {
      "comment_id": "2b11bc04-7e05-4f09-95ce-de5a779151ce",
      "clube_nome": "Internacional",
      "texto_bruto": "IDOLO SUPREMO DO MEU CLUBE DO CORAÇÃO SPORT CLUB INTERNCIONAL DE PORTO ALEGRE!!!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "739f7cc3-bace-4168-8a80-6abbfe7fcaf1",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Te amo muito meu Palmeiras 😍💚🐷🇮🇹🫶🏻🔥",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "e547fcb7-0d32-4695-8602-9ff600e2ce45",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito vc é guerreiro... Oramos por vc",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "6799a213-6185-4d8f-b1d4-657d9667bfa7",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Aqui é Palmeiras, porra! Força Lito!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.96,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "e8ba0537-796f-429c-9b5f-fc57636cf07c",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Seria ideal o Luiz Henrique de um lado e o áreas do outro ataque veloz essa diretoria e muito lerda tem que partir pra cima desse jogador e contratar uma não vai deixa reforçar um concorrente direto duas o nível de competitividade não cai três cara e padrão seleção acorda diretoria jogador bom custa caro. Difícil achar outro desse outra coisa lembra do Danilo não quiz compra antes depois quis compra do Botafogo pagando mais caro não adianta lembrando que o áreas foi um jogador pelo gosto da Leila então Leila essa é uma chance de não ser vice novamente.",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.96,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.92,
      "p2_sentimento": "negativo",
      "p2_confianca": 0.85
    },
    {
      "comment_id": "1f80e71e-bf11-461d-a1bb-e745c3545420",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Primeira assistência do giay 😢🎉verdão",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.79,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.49,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.94
    },
    {
      "comment_id": "fe3c4450-27cf-4e2a-9dcb-8819d25bbe95",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Avante palestra 112 anos de história temos uma história limpa te amo avante",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "9029d6ea-b2d5-4e67-ab1a-ba5a560f80c6",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Muita felicidade demais 🥹💚🐷🇮🇹",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.8,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "25e0b71e-2806-429e-9667-3890c9707c74",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Que vídeo família! Força Lito, Deus é contigo! Boa sorte lá Alan! Avanti Palestra! 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.93,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "eae8da07-fd9b-4894-978d-0671b3992879",
      "clube_nome": "Palmeiras",
      "texto_bruto": "E nunca o Palmeiras vai ter mundial palmeiras é time lixo",
      "sentimento_manual": "negativo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.94,
      "p1_sentimento": "negativo",
      "p1_confianca": 1.0,
      "p2_sentimento": "negativo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "e7316a52-3b90-4829-ad0b-4f1395901077",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Aqui é Palmeiras 💚💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "e9a74e21-35b8-4412-a1ff-f40e366c599d",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito vai dá tudo certo 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "2febc2e4-1466-424e-99ef-25acde258e0f",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Aqui é Palmeiras porra",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.67,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.7,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "a16b8c2e-5e22-4841-aa90-d4ebd24c7cf2",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Tudo tem um propósito na vida, só Deus sabe pq o Lito está passando pôr isso, mas lá na frente vamos entender esse propósito!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.96,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.88,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.94
    },
    {
      "comment_id": "8ef7a562-7c79-44fa-b97e-edbf082f80a2",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Bela vitória agora esquece esse jogo e pensa no jogo de domingo contra mirasol vai bem difícil",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.19,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.31,
      "p2_sentimento": "neutro",
      "p2_confianca": 0.53
    },
    {
      "comment_id": "a3f2163f-8283-4db7-a8ba-2c3ecc2005e2",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Meu amor incodicional Parabens verdao ❤❤😂🎉🎉😢🎉🎉🎉🎉🎉❤❤❤❤❤😂❤❤❤❤❤❤❤amor eterno",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.93,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "6bf69f2d-c4c8-4e04-8ec4-86fb3c9b8d94",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Vamoooos LITO…. Força! E Avanti pela vida",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "7497b8e0-9f3b-49a7-b527-8c12983e76f0",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Tem como não chorar ?",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.47,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.28
    },
    {
      "comment_id": "be9713d8-5beb-4adc-9423-1b0ed7c34393",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Que emoção 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.81,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.73,
      "p2_sentimento": "neutro",
      "p2_confianca": 0.31
    },
    {
      "comment_id": "9b9dba0f-3116-48c7-8196-46aba0f8ca48",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Que orgulho desse time, todos unidos. Isso é o Palmeiras! O que temos aqui não existe em outro time. Parabéns meu Palmeiras! 💚 Força Lito!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "0b484a79-18fe-45f5-b1a3-459e54a10cc3",
      "clube_nome": "Internacional",
      "texto_bruto": "Abelão pra Sempre...🙇🏼‍♂️👏🏻👏🏻🙏🏻",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.84,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "9a4e5804-4359-47ef-acf3-36995f86f4be",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Avante !!!!!!!!!!!!!!!!!!!!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.92,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "56dd0703-a7be-42e3-a773-b3a84a3af1e4",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Nossa que mensagem Lito 🙏 😢 Aqui e Palmeiras porrra",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.67,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.25,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "f6214eeb-7038-4da3-b4a7-fc66f57d12e3",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Que loucura cara!! Como essa mensagem do Lito me fez chorar👏🏻",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.88,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.91,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "037b182d-4ef8-4ac6-8a4e-e9f66ff2b9f7",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Não teve como não chorar com essa fala do Lito 😢😢😢😢....",
      "sentimento_manual": "neutro",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.27,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.64,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "74239742-bf60-4194-8209-c7de9c880f5d",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Auguri Palestra, tanti anni e tante vittorie. Auguri a Lito, forza e coraggio, ricorda del 4 x 3❤",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "45fbf1f8-2c43-4298-b14e-a3fa308ba3cd",
      "clube_nome": "Palmeiras",
      "texto_bruto": "A união dos jogadores do Palmeiras é incrível o time inteiro comemorando a assistência do giay mais do que o próprio gol",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.86,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "973c22b8-a2ea-4cd1-a849-41d132bc18a6",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Eu amo tantos vcs! PALMEIRAS!!",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "0ef0b9be-1648-4b13-b974-7b3153da1049",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito Deus vai te curar amém",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.31,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.98,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.92
    },
    {
      "comment_id": "446d4d7e-af43-4776-8e4e-1a6e2a375ac3",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito a Sociedade Esportiva Palmeiras está com vc... Pq o Palmeiras éh uma Família e o Palmeiras nunca Desisti💚🤍💚🤍💚🤍🇳🇬🇳🇬🇳🇬🇳🇬",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.95,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "1078b062-b615-4dae-8da2-b62a860ec88a",
      "clube_nome": "Palmeiras",
      "texto_bruto": "❤❤ melhor time 💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "600b6987-4444-4109-8e22-77218c182cae",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Quem diria ver o palmeiras quando só perdia apanhava de todo mundo, hoje um time multi campeão, um técnico que revolucionou o nosso time, tenho orgulho desse time ❤😢",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "a3194dfe-c485-4474-9f68-47ebfb320f46",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito, me lembro 1999 final libertadores , um taxista morreu do coração disputa de pênaltis,atrás de mim.,2 senhoras Palmeirenses,ganhar nós Pênaltis 99,ano Mágico…nós passamos Palmeiras é ETERNO…..",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.9,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.89,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "45fce2a0-5543-4df6-a1e0-e997200edb6c",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito é foda 😭😭😭",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "negativo",
      "jev_u3_confianca": 0.26,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.25,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "ea601333-c978-4c6f-b0aa-961ebf967db3",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Impossivel não se emocionar com o vídeo do Lito no telão, torcendo pra ele sair dessa logo 💚😢",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.79,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.5,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "4c51885c-ef90-432e-afdc-85f3354d4fc1",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Lito, eu espero muito que você fique bem ❤️‍🩹, e Avante Palestra 🐷🐷",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.96,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.92,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "ac3cccbd-ad2b-415d-a764-dd9d8b535fb7",
      "clube_nome": "Palmeiras",
      "texto_bruto": "palmeiras meu amor...",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.91,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.98
    },
    {
      "comment_id": "e4cc7efb-50e2-496e-8717-7a92de253577",
      "clube_nome": "Palmeiras",
      "texto_bruto": "O momento mais tocante do evento, foi sem dúvida nehuma, a fala do Lito. A frase que eu vou levar para o resto da minha vida é: \"Eu vi um time estar perdendo por 3x0 no primeiro tempo, virar para 4x3 aos 53 minutos do segundo tempo, mostrando que nunca é tarde para mudar uma situação\". O Verdão sempre me emocionando. 💚💚🤍🤍",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.91,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "bb7673b3-57ac-4b4d-b15e-38ee0140bf99",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Verdão queridoooo do Coração! 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "6943577d-f37a-4cd7-88da-63592b1b1d25",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Nos te amamos, Allan💚 brilhe muito na Europa, e nunca se esqueça da sua casa 💚💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.69,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "79b6931f-6bcf-4380-bac4-243246aa2f5e",
      "clube_nome": "Palmeiras",
      "texto_bruto": "🐷💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.48,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.73,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.52
    },
    {
      "comment_id": "b1397130-78dc-4880-b343-9d386623cb29",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Muito legal a comemoração do gol com o Giay, mostra a união desse grupo 👏🏻👏🏻👏🏻",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 1.0,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "53566ea4-1cc0-458a-a390-8c7834821182",
      "clube_nome": "Palmeiras",
      "texto_bruto": "5:58 impossivel nao chorar, Força Lito 💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.79,
      "p1_sentimento": "negativo",
      "p1_confianca": 0.26,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "048d6df9-d72e-4af0-987c-0b115818d9a3",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Como o Abel sempre disse nunca será só futebol 😢😢👏🏻👏🏻👏🏻",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.52,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.28,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.96
    },
    {
      "comment_id": "fdbbbfb6-053c-4c03-be0e-41de874cc56c",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Vai dá tudo certo Lito amém",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.97
    },
    {
      "comment_id": "e7b23bd6-6e9b-41bf-bf54-b77637b1fa66",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Parabéns!! Palmeiras 🌴 🌴 grande time 112 anos...",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.99,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "e6ec1d71-df02-4c2e-b847-aba89e660568",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Desejo muitas felicidades ao palmeiras que Deus abençoe o palmeiras que é um clube legal que tem jogadores sensacionais. O palmeiras ide parabéns pela vitória. Valeu avante palestra 🇳🇬",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "00df6e7f-7939-4820-b5e1-8995c79728f7",
      "clube_nome": "Internacional",
      "texto_bruto": "Não sou inter mas torci pro abel e a historia linda que ele representa pro nosso futebol brasileiro. um dos melhores treinadores que tivemos... alem da competencia, o amor é o sentimento mais bonito representado por esse grande ser humano pelo clube. Parabens Inter, lugar de time grande é na seria A.",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.97,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.94,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.94
    },
    {
      "comment_id": "22c7494c-d70b-498e-85b8-1e14cf400270",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Flaquito vc e dez!! Gratidão e orgulho!! Parabéns palmeiras do meu coração!!! Abel te amo ❤",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.91,
      "p1_sentimento": "positivo",
      "p1_confianca": 1.0,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    },
    {
      "comment_id": "818a0cb9-93fa-49fb-a458-3357e10870d8",
      "clube_nome": "Palmeiras",
      "texto_bruto": "💚💚",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.92,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.92,
      "p2_sentimento": "positivo",
      "p2_confianca": 0.72
    },
    {
      "comment_id": "48390bc7-e25a-4738-a397-139af0b0ea65",
      "clube_nome": "Palmeiras",
      "texto_bruto": "Noite mágica, Avante Palestra",
      "sentimento_manual": "positivo",
      "jev_u3_sentimento": "positivo",
      "jev_u3_confianca": 0.91,
      "p1_sentimento": "positivo",
      "p1_confianca": 0.97,
      "p2_sentimento": "positivo",
      "p2_confianca": 1.0
    }
  ]
};
