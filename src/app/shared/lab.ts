import { NgComponentOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LAB } from '../labs/registro';

@Component({
  selector: 'app-lab',
  imports: [NgComponentOutlet],
  template: `
    @if (lab(); as l) {
      <section class="cartao lab" [attr.aria-label]="l.titulo">
        <span class="chip">🧪 Simulação</span>
        <h2>{{ l.titulo }}</h2>
        <p class="guia"><b>Faça:</b> {{ l.faca }}<br /><b>Observe:</b> {{ l.observe }}</p>
        <ng-container *ngComponentOutlet="l.comp" />
      </section>
    }
  `,
  styles: `
    :host { display: block; }
    h2 { margin-top: 8px; }
    .guia { font-size: 0.93rem; color: var(--suave); }
  `,
})
export class LabCartao {
  readonly id = input.required<string>();
  readonly lab = computed(() => LAB.get(this.id()));
}
