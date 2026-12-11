# FutebolSentimentos — Análise de Sentimentos e PLN em Comentários de Futebol

**Autores:** Lucas Elias Parisotto e Augusto Klug de Abreu<br />
**Instituição:** Universidade Regional de Blumenau (FURB) — Ciência da Computação<br />
**Disciplina:** Processamento de Linguagem Natural (2026/2) — **Trabalho Final / Mostra Virtual de PLN (Unidade 4)**

---

## Visão Geral do Projeto

O **FutebolSentimentos** investiga manifestações públicas de torcedores em vídeos oficiais de **Palmeiras** e **Internacional** no YouTube, integrando:

1. **Coleta automatizada própria (.NET 10 + PostgreSQL 16 + YouTube Data API v3):** extração estruturada de vídeos, metadados, estatísticas e comentários públicos (`3.009` registros coletados em `25` vídeos; `3.008` comentários válidos — `1.623` Palmeiras e `1.385` Internacional).
2. **Representações Clássicas e Contextuais (Unidades 2 e 3):** pré-processamento dual (`texto_preparado` com `NLTK + spaCy` vs. `texto_limpo` preservando negações e emojis), matrizes `Bag of Words` e `TF-IDF` (`5.054` termos), embeddings `Word2Vec Skip-gram` (`100d`) e `BERTimbau` (`neuralmind/bert-base-portuguese-cased`, `768d`), aplicados em clusterização K-Means, busca semântica top-3/top-5, classificação supervisionada, NER de domínio e extração de relações explícitas.
3. **Experimento Avançado (Unidade 4 — Mostra Virtual):** avaliação controlada de ***Prompt Engineering* e Saídas Estruturadas** no modelo **Jev (`TypeSafe API` / primitiva `Choice`)**, investigando como a contextualização pragmática do futebol (*Prompt 1 — Simples* vs. *Prompt 2 — Contextualizado*) influencia a classificação em `positivo`, `neutro` e `negativo`, suas probabilidades e escores de confiança.

---

## Pôster Científico Digital (Modalidade A — Mostra Virtual)

- **Página do Pôster Digital no repositório:** [`docs/index.html`](docs/index.html)
- **Publicação (GitHub Pages):** o endereço esperado para o remoto atual é `https://augusto-klug.github.io/Futebol_PLN/`, que retornou **HTTP 404** na verificação de 10/12/2026. Após enviar os arquivos ao GitHub, ative `Settings → Pages → Branch: main / folder: /docs` e confirme a URL indicada pelo GitHub antes de registrá-la como link público ativo.

Para visualizar localmente, basta abrir `docs/index.html` diretamente no navegador (não requer servidor para leitura dos dados em `docs/data/resultados_experimento_u4.js`).

### Estado do experimento da Unidade 4

**Concluído:** `status_experimento_prompts: "concluido"`, com 100 comentários × 2 prompts, 200 previsões válidas e nenhuma falha registrada. A versão retornada em todas as chamadas foi **`jev-1.14.0`**. A exportação registra `2026-12-11 00:10` no relógio do ambiente Colab, sem fuso informado. O CSV e o JavaScript foram conferidos com a amostra original; as métricas foram recalculadas independentemente a partir das previsões.

| Métrica | Prompt 1 — Simples | Prompt 2 — Contextualizado |
|---|---:|---:|
| Acurácia | 85,0% | 95,0% |
| F1 Macro | 0,4972 | 0,8623 |
| F1 ponderado | 0,8464 | 0,9447 |
| F1 positivo (86 itens) | 0,9461 | 0,9714 |
| F1 neutro (8 itens) | 0,0000 | 0,6154 |
| F1 negativo (6 itens) | 0,5455 | 1,0000 |

Os prompts concordaram em **86 de 100 comentários (86,0%)**. Das 14 divergências, o P2 acertou sozinho em **11**, o P1 em **1**, e ambos erraram em **2**. O P2 ganhou **10 pontos percentuais de acurácia** e reconheceu **4 dos 8 neutros**, contra nenhum no P1. Ambos acertaram os 6 negativos; o P2 eliminou os 10 falsos positivos negativos do P1. O baseline que sempre prevê positivo alcançaria 86% de acurácia, acima do P1 e abaixo do P2.

| Exemplo real | Referência manual | P1 | P2 |
|---|---|---|---|
| “Lito é foda 😭😭😭” | positivo | negativo | positivo |
| “Que emoção 💚” | positivo | positivo | neutro |
| “Fila pra pedir desculpas pro Flaco, eu critiquei tanto esse cara hahaha” | positivo | positivo | positivo |

**Interpretação:** o P2 foi superior nesta amostra, mas ainda classificou 4 neutros como positivos e um positivo como neutro. O F1 perfeito em negativo cobre apenas 6 exemplos. A execução não incluiu revisão humana adicional, conjunto de teste independente ou repetições; as instruções foram elaboradas a partir de fenômenos observados na própria amostra. A conclusão é exploratória e precisa ser validada em novos comentários.

A referência disponível é o **Jev da Unidade 3**, na amostra de 100 comentários: **acurácia 89,0%**, **F1 Macro 0,5969**, F1 **positivo 0,9591**, **neutro 0,2000** e **negativo 0,6316**. A confiança média é de **87,4% nos acertos** e **37,1% nos erros**. Esses valores não são resultados dos prompts da Unidade 4.

---

## Estrutura do Repositório

```text
├── docs/                                                   # Pôster Científico Digital Web (pronto para GitHub Pages)
│   ├── index.html                                          # Página principal do pôster (Modalidade A)
│   ├── styles.css                                          # Estilos responsivos do pôster científico
│   ├── app.js                                              # Renderização de métricas, matrizes e explorador
│   ├── assets/                                             # Gráficos reais (TruncatedSVD TF-IDF e PCA Word2Vec/BERT)
│   └── data/resultados_experimento_u4.js                   # Dados estruturados das Unidades 2–4
├── notebooks/
│   └── FutebolSentimentos_Unidade4_Experimento_Jev.ipynb   # Notebook Google Colab (Prompt 1 vs. Prompt 2 no Jev)
├── src/                                                    # Backend Coletor YouTube (.NET 10 + EF Core + PostgreSQL)
├── tests/                                                  # Testes unitários do coletor (.NET)
├── DadosVarreduraVideosYT.csv                              # Base coletada (3.009 registros / 3.008 válidos)
└── Amostra_Validacao_Jev_Rotulada.csv                      # Amostra de avaliação (100 comentários com rótulos)
```

---

## Quadro Obrigatório — Aplicação de Técnicas Avançadas de PLN (Item 1 da Unidade 4)

| Tecnologia ou abordagem | Utilizada? | Aplicação ou justificativa |
|---|---|---|
| **LLMs e modelos de linguagem** | **(X) Sim** | Uso do serviço **Jev (`TypeSafe API` · `jev-latest`)** na classificação estruturada de sentimentos, além do modelo transformer **BERTimbau (`neuralmind/bert-base-portuguese-cased`)** para embeddings contextuais de 768 dimensões. |
| **Prompt engineering e saídas estruturadas** | **(X) Sim — Principal** | Experimento controlado comparando duas instruções (*Prompt 1 — Simples* vs. *Prompt 2 — Contextualizado ao futebol*) sobre a mesma amostra rotulada, retornando decisão estruturada (`Choice`) com classe, probabilidades por classe e confiança. |
| **RAG e recuperação de informações** | **(X) Sim (Recuperação) / Não (RAG)** | Buscas por similaridade de cosseno (top-3 e top-5) executadas e avaliadas com BoW, TF-IDF, Word2Vec e BERTimbau nos 3.008 comentários. Não há geração de resposta apoiada em documentos recuperados (portanto, não é RAG completo). |
| **Agentes e integração com ferramentas** | **(X) Não** | O desenho experimental controlado em lote não demanda um agente autônomo com decisão dinâmica em múltiplas etapas. |
| **Modelos locais ou quantizados** | **(X) Sim (Colab, sem quantização)** | `BERTimbau`, `Word2Vec`, `spaCy (pt_core_news_sm)` e os classificadores supervisionados foram executados no ambiente do Google Colab em precisão padrão, sem quantização. |
| **Processamento multimodal (texto, imagem, áudio)** | **(X) Não** | Escopo concentrado nos comentários textuais (incluindo emojis Unicode) e metadados dos vídeos. |
| **Outras técnicas avançadas de PLN** | **(X) Sim** | Embeddings contextuais com *mean pooling* (BERTimbau), NER híbrido (`spaCy` + `PhraseMatcher` com léxico de futebol) e extração de relações explícitas por padrões. |

---

## Como Executar o Experimento da Unidade 4 (Google Colab)

1. Abra [`notebooks/FutebolSentimentos_Unidade4_Experimento_Jev.ipynb`](notebooks/FutebolSentimentos_Unidade4_Experimento_Jev.ipynb) no **Google Colab**.
2. No menu lateral esquerdo do Colab (**🔑 Secrets**), adicione o segredo `TYPESAFE_API_KEY` com sua chave da TypeSafe e habilite **Notebook access** *(nunca grave chaves diretamente no código ou no repositório)*.
3. Execute as células **1 a 4** (enviando `Amostra_Validacao_Jev_Rotulada.csv` quando solicitado) para validar o **Teste Piloto de 5 comentários**.
4. Na **Célula 5**, altere `EXECUTAR_EXPERIMENTO_COMPLETO = True` e execute as células **5, 6 e 7** (há *checkpoint* automático a cada 10 comentários em `checkpoint_u4_jev_prompts.csv`).
5. Ao final, o notebook baixará automaticamente `resultados_experimento_u4.js` e `Resultados_Experimento_Unidade4_Jev.csv`. Substitua `docs/data/resultados_experimento_u4.js` pelo arquivo baixado para atualizar todos os gráficos, tabelas e matrizes do Pôster Digital.
   Guarde também o CSV em `docs/data/` para auditoria. O checkpoint é gerado pelo notebook e só precisa ser enviado ao Colab para retomar uma execução anterior.
6. Confirme que a exportação apresenta `status_experimento_prompts: "concluido"` e métricas dos dois prompts para os 100 comentários. Atualize os textos das seções **6. Discussão Crítica** e **7. Conclusões** em `docs/index.html` e o estado do experimento neste README com acurácia, F1 Macro, F1 por classe, concordância P1×P2 e 2–3 exemplos reais. A substituição do arquivo de dados atualiza as visualizações, mas os parágrafos de discussão e conclusão precisam ser revisados com os resultados finais.

---

## Como Executar o Backend Coletor (.NET 10 — Unidade 1)

Configure as variáveis de ambiente (`YouTube__ApiKey` e `ConnectionStrings__PostgreSQL`) sem versionar credenciais:

```bash
dotnet restore FootballSentiment.slnx
dotnet ef database update --project src/FootballSentiment.Infrastructure/FootballSentiment.Infrastructure.csproj --startup-project src/FootballSentiment.Api/FootballSentiment.Api.csproj
dotnet run --project src/FootballSentiment.Api/FootballSentiment.Api.csproj
```

Ou via Docker Compose:

```bash
docker compose up --build
```

---

## Limitações, Custos e Declaração de Uso de IA Generativa

- **Limitações metodológicas e técnicas:** a amostra de validação possui `100` comentários desbalanceados (`86` positivos, `8` neutros e `6` negativos; `94` Palmeiras e `6` Internacional) e contou com triagem prévia assistida por IA na Unidade 3, sem revisão humana adicional na execução da Unidade 4. Os prompts incorporam fenômenos observados nessa amostra; não houve teste independente nem repetições para estimar variabilidade. A avaliação é exploratória. As chamadas ao Jev dependem de conectividade externa e créditos vinculados à `TYPESAFE_API_KEY`.
- **Declaração de uso de IA generativa:** foram utilizados *OpenAI ChatGPT* e *Google Antigravity (Gemini)* como ferramentas auxiliares de programação, estruturação dos notebooks, organização documental e desenvolvimento da página web do pôster, além do serviço *TypeSafe Jev* (`jev-latest`) como modelo avaliado no experimento de classificação estruturada. Todos os códigos, métricas e análises foram revisados pelos integrantes do grupo.
