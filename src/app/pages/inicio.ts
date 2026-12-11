import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, AULA, AULAS, QUESTOES } from '../data';
import { LABS } from '../labs/registro';
import { Store } from '../core/store';

@Component({
  selector: 'page-inicio',
  imports: [RouterLink],
  template: `
    <div class="pagina larga">
      <section class="hero">
        <h1>Tecnologia da Informação para a SEFAZ Alagoas</h1>
        <p>Banco de dados, dados para decisão e inteligência artificial em <b>{{ total }} aulas curtas</b>, com simulações para mexer e questões comentadas no estilo Cebraspe.</p>
        <div class="linha">
          <a class="botao prim grande" [routerLink]="['/aula', proxima().id]">
            {{ store.estado().ultima ? 'Continuar' : 'Começar' }}: {{ proxima().num }}. {{ proxima().curto }} →
          </a>
          <a class="botao grande" routerLink="/simulado">Fazer um simulado</a>
        </div>
        <div class="geral">
          <div class="entre mini"><span>{{ feitas() }} de {{ total }} aulas concluídas</span><span>{{ respondidas() }} de {{ nQuestoes }} questões respondidas</span></div>
          <div class="barra" role="progressbar" [attr.aria-valuenow]="feitas()" aria-valuemin="0" [attr.aria-valuemax]="total" aria-label="Aulas concluídas"><i [style.width.%]="(feitas() / total) * 100"></i></div>
        </div>
      </section>

      <section class="msg aviso foco">
        <p><strong>Se o tempo for curto, comece por aqui</strong></p>
        <div class="linha">
          @for (a of apostas; track a.id) {
            <a class="botao p" [routerLink]="['/aula', a.id]">{{ a.icone }} {{ a.nome }}</a>
          }
        </div>
      </section>

      @for (area of areas; track area.id) {
        <h2 class="area" [style.--acc]="'var(--' + area.id + ')'">{{ area.nome }}</h2>
        <div class="grade">
          @for (a of porArea(area.id); track a.id) {
            <a class="cartao aula" [routerLink]="['/aula', a.id]" [style.--acc]="'var(--' + area.id + ')'">
              <div class="cab">
                <span class="ico" aria-hidden="true">{{ a.icone }}</span>
                <span class="n">Aula {{ a.num }} · {{ a.minutos }} min</span>
                @if (store.estado().feitas[a.id]) { <span class="chip ok">✓ feita</span> }
              </div>
              <h3>{{ a.titulo }}</h3>
              <p class="mini suave">{{ a.em30s }}</p>
              <div class="pe">
                @if (a.destaque) { <span class="chip quente">{{ a.destaque }}</span> }
                <div class="barra"><i [style.width.%]="andamento(a.id)"></i></div>
              </div>
            </a>
          }
        </div>
      }

      <h2 class="area">Também para estudar</h2>
      <div class="grade">
        <a class="cartao aula" routerLink="/labs"><div class="cab"><span class="ico">🧪</span></div><h3>{{ nLabs }} simulações</h3><p class="mini suave">K-means, redes neurais, RAG, matriz de confusão e mais, todas num lugar só.</p></a>
        <a class="cartao aula" routerLink="/questoes"><div class="cab"><span class="ico">✅</span></div><h3>{{ nQuestoes }} questões comentadas</h3><p class="mini suave">Certo ou errado, com o trecho decisivo marcado e filtro dos seus erros.</p></a>
        <a class="cartao aula" routerLink="/revisao"><div class="cab"><span class="ico">🔁</span></div><h3>Revisão</h3><p class="mini suave">Cartões com repetição espaçada, pegadinhas e resumos.</p></a>
      </div>
    </div>
  `,
  styles: `
    .hero { padding: 6px 0 8px; }
    .hero h1 { font-size: clamp(1.55rem, 5vw, 2.25rem); max-width: 18em; }
    .hero p { max-width: 42em; color: var(--suave); }
    .grande { min-height: 50px; padding: 10px 20px; }
    .geral { margin-top: 16px; max-width: 520px; }
    .geral .barra { margin-top: 5px; }
    .foco { margin: 14px 0 6px; }
    .area { margin: 26px 0 12px; padding-left: 10px; border-left: 5px solid var(--acc); }
    .grade { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); }
    .aula { display: flex; flex-direction: column; text-decoration: none; color: inherit; border-top: 4px solid var(--acc); margin: 0; transition: transform 0.15s, border-color 0.15s; }
    .aula:hover { transform: translateY(-2px); border-color: var(--acc); }
    .cab { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; min-height: 30px; }
    .ico { font-size: 1.5rem; }
    .n { font-size: 0.78rem; font-weight: 700; color: var(--suave); margin-right: auto; }
    h3 { margin-bottom: 6px; }
    .pe { margin-top: auto; display: grid; gap: 8px; justify-items: start; }
    .pe .barra { width: 100%; height: 5px; }
  `,
})
export class InicioPage {
  readonly store = inject(Store);
  readonly areas = AREAS;
  readonly total = AULAS.length;
  readonly nQuestoes = QUESTOES.length;
  readonly nLabs = LABS.length;
  readonly apostas = [
    { id: 'integridade', icone: '🔑', nome: 'Integridade' },
    { id: 'rag', icone: '📚', nome: 'RAG' },
    { id: 'preprocessamento', icone: '🧹', nome: 'Pré-processamento' },
    { id: 'crispdm', icone: '🔄', nome: 'CRISP-DM' },
    { id: 'metricas', icone: '🎯', nome: 'Métricas' },
    { id: 'tiposredes', icone: '🧠', nome: 'Transformer' },
  ];

  readonly feitas = computed(() => AULAS.filter((a) => this.store.estado().feitas[a.id]).length);
  readonly respondidas = computed(() => QUESTOES.filter((q) => this.store.estado().respostas[q.id]).length);
  readonly proxima = computed(() => {
    const s = this.store.estado();
    const ultima = s.ultima ? AULA.get(s.ultima) : undefined;
    if (ultima && !s.feitas[ultima.id]) return ultima;
    const depois = AULAS.slice(ultima ? ultima.num : 0).find((a) => !s.feitas[a.id]);
    return depois ?? AULAS.find((a) => !s.feitas[a.id]) ?? AULAS[0];
  });

  porArea(id: string) {
    return AULAS.filter((a) => a.area === id);
  }
  andamento(id: string) {
    const s = this.store.estado();
    if (s.feitas[id]) return 100;
    return Math.min(100, ((s.vistos[id] ?? 0) / AULA.get(id)!.passos.length) * 100);
  }
}
