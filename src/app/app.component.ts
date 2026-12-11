import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from './core/store';
import { Voz } from './core/voz';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="pular" href="javascript:void(0)" (click)="irAoConteudo()">Ir para o conteúdo</a>
    <header class="topo">
      <a class="marca" routerLink="/" aria-label="Início">
        <img src="favicon.svg" alt="" width="30" height="30" />
        <span><b>TI</b> SEFAZ AL</span>
      </a>
      <nav class="alto" aria-label="Principal">
        @for (i of itens; track i.rota) {
          <a [routerLink]="i.rota" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: i.rota === '/' }">{{ i.nome }}</a>
        }
      </nav>
      <button class="p liso" (click)="aberto.set(!aberto())" [attr.aria-expanded]="aberto()" aria-label="Aparência e leitura">Aa</button>
    </header>

    @if (aberto()) {
      <div class="fundo" (click)="aberto.set(false)"></div>
      <div class="painel cartao entra" role="dialog" aria-label="Aparência e leitura">
        <p class="rotulo">Tema</p>
        <div class="linha">
          @for (t of temas; track t.id) {
            <button class="p" [attr.aria-pressed]="store.prefs().tema === t.id" (click)="store.pref({ tema: t.id })">{{ t.nome }}</button>
          }
        </div>
        <p class="rotulo">Tamanho da letra</p>
        <div class="linha">
          <button class="p" (click)="fonte(-1)" [disabled]="store.prefs().fonte === 0" aria-label="Diminuir letra">A−</button>
          <button class="p" (click)="fonte(1)" [disabled]="store.prefs().fonte === 3" aria-label="Aumentar letra">A+</button>
          <span class="suave mini">nível {{ store.prefs().fonte + 1 }} de 4</span>
        </div>
        <p class="rotulo">Progresso</p>
        <p class="suave mini">Fica salvo só neste aparelho, neste navegador.</p>
        @if (confirmar()) {
          <div class="linha">
            <button class="p prim" (click)="zerar()">Sim, apagar tudo</button>
            <button class="p" (click)="confirmar.set(false)">Cancelar</button>
          </div>
        } @else {
          <button class="p" (click)="confirmar.set(true)">Zerar progresso</button>
        }
      </div>
    }

    <main id="conteudo" tabindex="-1">
      <router-outlet />
    </main>

    <nav class="baixo" aria-label="Principal">
      @for (i of itens; track i.rota) {
        <a [routerLink]="i.rota" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: i.rota === '/' }">
          <span aria-hidden="true">{{ i.icone }}</span>{{ i.nome }}
        </a>
      }
    </nav>
  `,
  styles: `
    :host { display: block; min-height: 100dvh; padding-bottom: calc(64px + env(safe-area-inset-bottom)); }
    .pular { position: absolute; left: -999px; }
    .pular:focus { left: 8px; top: 8px; z-index: 60; background: var(--sup); padding: 8px 12px; border-radius: 8px; }
    main { display: block; outline: none; }
    .topo { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 14px; padding: 6px 12px;
      padding-top: calc(6px + env(safe-area-inset-top)); background: color-mix(in srgb, var(--sup) 92%, transparent);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border-bottom: 1px solid var(--linha); }
    .marca { display: flex; align-items: center; gap: 9px; color: var(--tinta); text-decoration: none; font-weight: 600; margin-right: auto; white-space: nowrap; }
    .marca b { font-weight: 850; }
    nav.alto { display: none; }
    nav.baixo { position: fixed; left: 0; right: 0; bottom: 0; z-index: 30; display: grid; grid-template-columns: repeat(5, 1fr);
      background: var(--sup); border-top: 1px solid var(--linha); padding-bottom: env(safe-area-inset-bottom); }
    nav.baixo a { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 7px 2px 6px; font-size: 0.7rem; font-weight: 650; color: var(--suave); text-decoration: none; }
    nav.baixo a span { font-size: 1.2rem; line-height: 1.3; filter: grayscale(1); opacity: 0.7; }
    nav.baixo a.ativo { color: var(--prim); }
    nav.baixo a.ativo span { filter: none; opacity: 1; }
    .fundo { position: fixed; inset: 0; z-index: 40; }
    .painel { position: fixed; z-index: 41; top: 56px; right: 10px; width: min(300px, calc(100vw - 20px)); }
    .rotulo { font-weight: 700; margin: 10px 0 6px; font-size: 0.9rem; }
    .rotulo:first-child { margin-top: 0; }
    @media (min-width: 720px) {
      :host { padding-bottom: 0; }
      nav.baixo { display: none; }
      nav.alto { display: flex; gap: 4px; }
      nav.alto a { text-decoration: none; color: var(--suave); font-weight: 650; font-size: 0.92rem; padding: 8px 11px; border-radius: 9px; white-space: nowrap; }
      nav.alto a:hover { color: var(--tinta); background: var(--sup2); }
      nav.alto a.ativo { color: var(--prim); background: var(--prim-fraco); }
      .topo { padding-left: 22px; padding-right: 22px; }
    }
  `,
})
export class AppComponent {
  readonly store = inject(Store);
  private readonly voz = inject(Voz);
  readonly aberto = signal(false);
  readonly confirmar = signal(false);

  readonly itens = [
    { rota: '/', nome: 'Início', icone: '🏠' },
    { rota: '/labs', nome: 'Simulações', icone: '🧪' },
    { rota: '/questoes', nome: 'Questões', icone: '✅' },
    { rota: '/simulado', nome: 'Simulado', icone: '⏱️' },
    { rota: '/revisao', nome: 'Revisão', icone: '🔁' },
  ];
  readonly temas = [
    { id: 'auto', nome: 'Automático' },
    { id: 'claro', nome: 'Claro' },
    { id: 'escuro', nome: 'Escuro' },
  ] as const;

  constructor() {
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        this.aberto.set(false);
        this.confirmar.set(false);
        this.voz.parar();
      }
    });
  }

  fonte(d: number) {
    this.store.pref({ fonte: Math.max(0, Math.min(3, this.store.prefs().fonte + d)) });
  }

  zerar() {
    this.store.zerar();
    this.confirmar.set(false);
    this.aberto.set(false);
  }

  irAoConteudo() {
    document.getElementById('conteudo')?.focus();
  }
}
