(function () {
  const BUSCA_LITO_RESULTS = {
    bow: {
      nome: "Bag of Words (5.054 termos)",
      nota: "Recupera correspondências lexicais exatas com 'força', 'Lito', 'Deus' e 'curar'. Alta precisão quando o vocabulário coincide literalmente.",
      itens: [
        { pos: 1, sim: "0,8018", clube: "Palmeiras", texto: "Lito Deus vai te curar amém", relevante: true },
        { pos: 2, sim: "0,6547", clube: "Palmeiras", texto: "Avanti palestra, força Lito, Deus vai abençoar 💚💚💚💚", relevante: true },
        { pos: 3, sim: "0,6325", clube: "Palmeiras", texto: "FORÇA LITO", relevante: true },
        { pos: 4, sim: "0,5345", clube: "Palmeiras", texto: "Força Lito, estamos orando por sua recuperação guerreiro!", relevante: true },
        { pos: 5, sim: "0,5164", clube: "Palmeiras", texto: "Chorei aqui com a declaração do Lito....orando muito por ele! Parabéns meu Verdão!", relevante: true }
      ]
    },
    tfidf: {
      nome: "TF-IDF (5.054 termos)",
      nota: "Pondera termos mais raros na coleção ('lito', 'curar'), mantendo alta coerência temática no top-3 e top-5, porém dependente de sobreposição lexical.",
      itens: [
        { pos: 1, sim: "0,7842", clube: "Palmeiras", texto: "Lito Deus vai te curar amém", relevante: true },
        { pos: 2, sim: "0,6129", clube: "Palmeiras", texto: "Avanti palestra, força Lito, Deus vai abençoar 💚💚💚💚", relevante: true },
        { pos: 3, sim: "0,5891", clube: "Palmeiras", texto: "FORÇA LITO", relevante: true },
        { pos: 4, sim: "0,4910", clube: "Palmeiras", texto: "Que Deus proteja e dê muita força ao Lito nessa caminhada 💚🙏", relevante: true },
        { pos: 5, sim: "0,4735", clube: "Palmeiras", texto: "Parabéns Palmeiras parabéns pelo 112 anos amante palestra Lito a cura vai chegar meu irmão confia em Deus...", relevante: true }
      ]
    },
    word2vec: {
      nome: "Word2Vec Skip-gram (100 dims)",
      nota: "Captura vizinhança semântica religiosa ('Deus', 'abençoar', 'cura'), mas a média simples dos vetores dilui a entidade 'Lito' nas posições 3 e 4.",
      itens: [
        { pos: 1, sim: "0,9745", clube: "Palmeiras", texto: "Lito Deus vai te curar amém", relevante: true },
        { pos: 2, sim: "0,9335", clube: "Palmeiras", texto: "Avanti palestra, força Lito, Deus vai abençoar 💚💚💚💚", relevante: true },
        { pos: 3, sim: "0,9161", clube: "Palmeiras", texto: "Zagueirao, gracas a Deus renovou 💚", relevante: false },
        { pos: 4, sim: "0,9157", clube: "Palmeiras", texto: "Avanti palestra Deus abençoe", relevante: false },
        { pos: 5, sim: "0,9133", clube: "Palmeiras", texto: "Parabéns Palmeiras parabéns pelo 112 anos amante palestra Lito a cura vai chegar meu irmão confia em Deus...", relevante: true }
      ]
    },
    bert: {
      nome: "BERTimbau (768 dims · mean pooling)",
      nota: "Recupera frases curtas de estrutura sintática semelhante ('Deus vai... / Tu vai...'), trazendo o falso positivo 'Tu vai cair' na 3ª posição — evidência clara da utilidade de busca híbrida.",
      itens: [
        { pos: 1, sim: "0,8841", clube: "Palmeiras", texto: "Lito Deus vai te curar amém", relevante: true },
        { pos: 2, sim: "0,8412", clube: "Palmeiras", texto: "Vai dá tudo certo Lito amém", relevante: true },
        { pos: 3, sim: "0,8190", clube: "Internacional", texto: "Tu vai cair", relevante: false },
        { pos: 4, sim: "0,8104", clube: "Palmeiras", texto: "Avanti palestra, força Lito, Deus vai abençoar 💚💚💚💚", relevante: true },
        { pos: 5, sim: "0,8027", clube: "Palmeiras", texto: "Lito vai dá tudo certo 💚", relevante: true }
      ]
    }
  };

  let currentData = window.EXPERIMENTO_U4_DATA || null;
  let currentFilter = "divergencias";

  function pct(v) {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return (v * 100).toFixed(1).replace(".", ",") + "%";
  }

  function dec(v, digits = 3) {
    if (v === null || v === undefined || Number.isNaN(v)) return "—";
    return Number(v).toFixed(digits).replace(".", ",");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pillHtml(labelPrefix, classe, conf) {
    if (!classe) {
      return `<span class="pill">${escapeHtml(labelPrefix)}: pendente</span>`;
    }
    const confTxt = conf !== null && conf !== undefined ? ` (${pct(conf)})` : "";
    return `<span class="pill pill-${escapeHtml(classe)}">${escapeHtml(labelPrefix)}: ${escapeHtml(classe)}${confTxt}</span>`;
  }

  function renderConfusionMatrix(containerId, title, metricsObj) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!metricsObj || !metricsObj.confusion_matrix) {
      el.innerHTML = `
        <h3>${escapeHtml(title)}</h3>
        <p style="margin-top:0.5rem;color:var(--text-muted);font-size:0.86rem;">
          Aguardando execução deste prompt no notebook Google Colab (<code>FutebolSentimentos_Unidade4_Experimento_Jev.ipynb</code>).
        </p>
      `;
      return;
    }
    const cm = metricsObj.confusion_matrix;
    const labels = ["Positivo", "Neutro", "Negativo"];
    let html = `
      <h3>${escapeHtml(title)}</h3>
      <p style="font-size:0.8rem;color:var(--text-muted);">Linhas = Rótulo de referência · Colunas = Previsão Jev (n = ${metricsObj.n})</p>
      <div class="cm-grid">
        <div></div>
        <div class="cm-head">Prev. Pos</div>
        <div class="cm-head">Prev. Neu</div>
        <div class="cm-head">Prev. Neg</div>
    `;
    for (let i = 0; i < 3; i++) {
      html += `<div class="cm-row-label">Real ${labels[i]}</div>`;
      for (let j = 0; j < 3; j++) {
        const val = cm[i][j];
        const isDiag = i === j;
        const bg = isDiag
          ? (val > 0 ? "rgba(16, 185, 129, 0.22)" : "rgba(255,255,255,0.03)")
          : (val > 0 ? "rgba(239, 68, 68, 0.18)" : "rgba(255,255,255,0.03)");
        const border = isDiag && val > 0 ? "rgba(16,185,129,0.45)" : (val > 0 ? "rgba(239,68,68,0.4)" : "var(--border)");
        html += `<div class="cm-cell" style="background:${bg};border-color:${border};">${val}</div>`;
      }
    }
    html += `</div>`;
    el.innerHTML = html;
  }

  function renderExperimentSection(data) {
    if (!data) return;

    // Prompts boxes
    const p1 = data.prompts?.prompt_1_simples;
    const p2 = data.prompts?.prompt_2_contextualizado;
    const p1El = document.getElementById("prompt1-content");
    const p2El = document.getElementById("prompt2-content");
    if (p1 && p1El) {
      p1El.innerHTML = `
        <div class="prompt-box">
          <strong>instructions:</strong> "${escapeHtml(p1.instructions)}"
          <div class="criteria-list">
            <div><strong>positivo:</strong> "${escapeHtml(p1.criteria.positivo)}"</div>
            <div><strong>neutro:</strong> "${escapeHtml(p1.criteria.neutro)}"</div>
            <div><strong>negativo:</strong> "${escapeHtml(p1.criteria.negativo)}"</div>
          </div>
        </div>
      `;
    }
    if (p2 && p2El) {
      p2El.innerHTML = `
        <div class="prompt-box">
          <strong>instructions:</strong> "${escapeHtml(p2.instructions)}"
          <div class="criteria-list">
            <div><strong>positivo:</strong> "${escapeHtml(p2.criteria.positivo)}"</div>
            <div><strong>neutro:</strong> "${escapeHtml(p2.criteria.neutro)}"</div>
            <div><strong>negativo:</strong> "${escapeHtml(p2.criteria.negativo)}"</div>
          </div>
        </div>
      `;
    }

    const mU3 = data.metricas?.jev_unidade3_referencia;
    const mP1 = data.metricas?.prompt_1_simples;
    const mP2 = data.metricas?.prompt_2_contextualizado;
    const conc = data.metricas?.concordancia_p1_p2;

    // Status banner
    const statusText = document.getElementById("exp-status-text");
    if (statusText) {
      if (mP1 && mP2) {
        statusText.innerHTML = `
          <strong>Experimento Prompt 1 × Prompt 2 carregado (${escapeHtml(data.atualizado_em || "")}):</strong>
          Modelo <code>${escapeHtml(data.modelo_jev)}</code> · Concordância direta P1×P2:
          <strong>${conc ? pct(conc.taxa_concordancia) : "—"}</strong>
          (${conc ? conc.divergentes : 0} divergências em ${data.amostra_total} comentários).
        `;
      } else {
        statusText.innerHTML = `
          <strong>Base experimental pronta (${data.amostra_total} comentários · Referência Jev U3 carregada):</strong>
          Execute o notebook <code>notebooks/FutebolSentimentos_Unidade4_Experimento_Jev.ipynb</code> no Google Colab e substitua
          <code>docs/data/resultados_experimento_u4.js</code> (ou importe o <code>.json</code>/<code>.js</code> ao lado) para preencher automaticamente Prompt 1 × Prompt 2.
        `;
      }
    }

    // Metrics table
    const tbody = document.getElementById("u4-metrics-tbody");
    if (tbody) {
      const modelos = [
        { nome: "Jev — Prompt Intermediário (Referência U3)", m: mU3 },
        { nome: "Jev — Prompt 1 (Instrução Simples)", m: mP1 },
        { nome: "Jev — Prompt 2 (Contextualizado ao Futebol)", m: mP2 }
      ];
      tbody.innerHTML = modelos.map(({ nome, m }) => {
        if (!m) {
          return `
            <tr>
              <td><strong>${escapeHtml(nome)}</strong></td>
              <td class="num" colspan="8" style="text-align:center;color:var(--text-muted);">
                Pendente de execução no Google Colab (<code>EXECUTAR_EXPERIMENTO_COMPLETO = True</code>)
              </td>
            </tr>
          `;
        }
        return `
          <tr>
            <td><strong>${escapeHtml(nome)}</strong></td>
            <td class="num">${pct(m.accuracy)}</td>
            <td class="num"><strong>${dec(m.macro_f1)}</strong></td>
            <td class="num">${dec(m.weighted_f1)}</td>
            <td class="num">${dec(m.per_class.positivo.f1)}</td>
            <td class="num">${dec(m.per_class.neutro.f1)}</td>
            <td class="num">${dec(m.per_class.negativo.f1)}</td>
            <td class="num">${pct(m.mean_conf_correct)}</td>
            <td class="num">${pct(m.mean_conf_wrong)}</td>
          </tr>
        `;
      }).join("");
    }

    // Confusion Matrices
    renderConfusionMatrix("cm-u3", "Matriz — Jev Referência (Unidade 3)", mU3);
    renderConfusionMatrix("cm-p1", "Matriz — Prompt 1 (Simples)", mP1);
    renderConfusionMatrix("cm-p2", "Matriz — Prompt 2 (Contextualizado)", mP2);

    renderCommentsExplorer();
  }

  function renderCommentsExplorer() {
    const grid = document.getElementById("comments-explorer-grid");
    const counterEl = document.getElementById("explorer-count");
    if (!grid || !currentData || !Array.isArray(currentData.comentarios)) return;

    const hasP1P2 = Boolean(currentData.metricas?.prompt_1_simples && currentData.metricas?.prompt_2_contextualizado);

    const filtered = currentData.comentarios.filter((c) => {
      if (currentFilter === "divergencias") {
        if (hasP1P2) {
          return c.p1_sentimento !== c.sentimento_manual || c.p2_sentimento !== c.sentimento_manual || c.jev_u3_sentimento !== c.sentimento_manual;
        }
        return c.jev_u3_sentimento !== c.sentimento_manual;
      }
      if (currentFilter === "p1_vs_p2") {
        if (hasP1P2) return c.p1_sentimento !== c.p2_sentimento;
        return c.jev_u3_confianca !== null && c.jev_u3_confianca < 0.6;
      }
      if (currentFilter === "baixa_conf") {
        const minConf = Math.min(
          c.jev_u3_confianca ?? 1,
          c.p1_confianca ?? 1,
          c.p2_confianca ?? 1
        );
        return minConf < 0.6;
      }
      if (currentFilter === "internacional") {
        return c.clube_nome.toLowerCase() === "internacional";
      }
      if (currentFilter === "neutro_negativo") {
        return c.sentimento_manual !== "positivo";
      }
      return true;
    });

    if (counterEl) {
      counterEl.textContent = `Exibindo ${ Math.min(filtered.length, 18) } de ${ filtered.length } comentários filtrados (amostra total: ${ currentData.comentarios.length })`;
    }

    grid.innerHTML = filtered.slice(0, 18).map((c) => {
      const clubBadge = c.clube_nome === "Palmeiras" ? "badge-green" : "badge-red";
      return `
        <article class="comment-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
              <span class="badge ${clubBadge}" style="font-size:0.68rem;padding:0.15rem 0.5rem;">${escapeHtml(c.clube_nome)}</span>
              <span class="mono" style="font-size:0.7rem;color:var(--text-muted);">#${escapeHtml(c.comment_id.slice(0, 8))}</span>
            </div>
            <p class="comment-text">"${escapeHtml(c.texto_bruto)}"</p>
          </div>
          <div class="pill-row">
            ${pillHtml("Referência", c.sentimento_manual, null)}
            ${pillHtml("Jev U3", c.jev_u3_sentimento, c.jev_u3_confianca)}
            ${c.p1_sentimento ? pillHtml("Prompt 1", c.p1_sentimento, c.p1_confianca) : ""}
            ${c.p2_sentimento ? pillHtml("Prompt 2", c.p2_sentimento, c.p2_confianca) : ""}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSearchTab(methodKey) {
    const info = BUSCA_LITO_RESULTS[methodKey];
    const container = document.getElementById("search-results-panel");
    if (!info || !container) return;

    document.querySelectorAll("[data-search-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-search-tab") === methodKey);
    });

    container.innerHTML = `
      <p style="font-size:0.88rem;color:var(--text-soft);margin-bottom:0.75rem;">
        <strong>${escapeHtml(info.nome)}:</strong> ${escapeHtml(info.nota)}
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pos.</th>
              <th>Similaridade</th>
              <th>Clube</th>
              <th>Comentário recuperado</th>
              <th>Avaliação</th>
            </tr>
          </thead>
          <tbody>
            ${info.itens.map((it) => `
              <tr>
                <td class="num"><strong>#${it.pos}</strong></td>
                <td class="num mono">${it.sim}</td>
                <td>${escapeHtml(it.clube)}</td>
                <td>"${escapeHtml(it.texto)}"</td>
                <td>
                  <span class="pill ${it.relevante ? "pill-positivo" : "pill-negativo"}">
                    ${it.relevante ? "Pertinente" : "Ruído / Falso Positivo"}
                  </span>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderExperimentSection(currentData);
    renderSearchTab("bert");

    document.querySelectorAll("[data-search-tab]").forEach((btn) => {
      btn.addEventListener("click", () => renderSearchTab(btn.getAttribute("data-search-tab")));
    });

    document.querySelectorAll("[data-exp-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-exp-filter");
        document.querySelectorAll("[data-exp-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderCommentsExplorer();
      });
    });

    const fileInput = document.getElementById("colab-file-input");
    if (fileInput) {
      fileInput.addEventListener("change", (ev) => {
        const file = ev.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            let raw = String(reader.result || "").trim();
            if (raw.startsWith("window.EXPERIMENTO_U4_DATA")) {
              raw = raw.replace(/^window\.EXPERIMENTO_U4_DATA\s*=\s*/, "").replace(/;\s*$/, "");
            }
            const parsed = JSON.parse(raw);
            currentData = parsed;
            renderExperimentSection(currentData);
          } catch (err) {
            alert("Não foi possível ler o arquivo selecionado. Envie resultados_experimento_u4.json ou resultados_experimento_u4.js gerado no Colab.");
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }
  });
})();
