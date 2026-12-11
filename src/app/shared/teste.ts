import { Component, computed, input, linkedSignal } from '@angular/core';
import { ItemTeste } from '../data';

@Component({
  selector: 'app-teste',
  template: `
    <section class="cartao">
      <span class="chip">⚡ Teste rápido</span>
      <h2>Certo ou errado?</h2>
      <p class="suave mini">Responda de cabeça, sem voltar. Errar aqui é parte do estudo.</p>
      @for (it of itens(); track it.texto; let i = $index) {
        <div class="item">
          <p>{{ i + 1 }}. {{ it.texto }}</p>
          @if (resp()[i] === undefined) {
            <div class="linha">
              <button class="p" (click)="marcar(i, true)">✓ Certo</button>
              <button class="p" (click)="marcar(i, false)">✗ Errado</button>
            </div>
          } @else {
            <div class="msg entra" [class.ok]="resp()[i] === it.certo" [class.ruim]="resp()[i] !== it.certo" role="status">
              <p><strong>{{ resp()[i] === it.certo ? 'Isso!' : 'Quase.' }}</strong> {{ it.certo ? 'Certo' : 'Errado' }}: {{ it.porque }}</p>
            </div>
          }
        </div>
      }
      @if (feitas() === itens().length) {
        <p class="placar entra">Você acertou <b>{{ acertos() }}</b> de {{ itens().length }}.</p>
      }
    </section>
  `,
  styles: `
    :host { display: block; }
    h2 { margin-top: 8px; }
    .item { border-top: 1px solid var(--linha); padding: 12px 0 6px; }
    .item p { margin-bottom: 8px; }
    .item .msg { margin-top: 0; }
    .item .msg p { margin: 0; }
    .placar { margin: 8px 0 0; text-align: center; font-size: 1.05rem; }
  `,
})
export class TesteRapido {
  readonly itens = input.required<ItemTeste[]>();
  readonly resp = linkedSignal<ItemTeste[], Record<number, boolean>>({ source: this.itens, computation: () => ({}) });
  readonly feitas = computed(() => Object.keys(this.resp()).length);
  readonly acertos = computed(() => this.itens().filter((it, i) => this.resp()[i] === it.certo).length);

  marcar(i: number, v: boolean) {
    this.resp.update((r) => ({ ...r, [i]: v }));
  }
}
