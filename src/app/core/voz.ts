import { Injectable, signal } from '@angular/core';

/** leitura em voz alta pela voz pt-BR do próprio navegador */
@Injectable({ providedIn: 'root' })
export class Voz {
  readonly disponivel = typeof window !== 'undefined' && 'speechSynthesis' in window;
  readonly falando = signal(false);

  alternar(html: string) {
    if (!this.disponivel) return;
    if (this.falando()) {
      this.parar();
      return;
    }
    const el = document.createElement('div');
    el.innerHTML = html.replace(/<\/(p|li|h\d|tr|div|td|th)>/g, '. </$1>');
    const texto = (el.textContent ?? '').replace(/\s+/g, ' ').replace(/→/g, ' leva a ').trim();
    if (!texto) return;
    const vozes = speechSynthesis.getVoices();
    const voz = vozes.find((v) => v.lang.replace('_', '-').toLowerCase() === 'pt-br');
    // frases curtas: alguns navegadores cortam falas longas
    const partes = texto.match(/[^.!?;]+[.!?;]*/g) ?? [texto];
    this.falando.set(true);
    speechSynthesis.cancel();
    partes.forEach((p, i) => {
      const u = new SpeechSynthesisUtterance(p);
      u.lang = 'pt-BR';
      if (voz) u.voice = voz;
      if (i === partes.length - 1) u.onend = () => this.falando.set(false);
      u.onerror = () => this.falando.set(false);
      speechSynthesis.speak(u);
    });
  }

  parar() {
    if (!this.disponivel) return;
    speechSynthesis.cancel();
    this.falando.set(false);
  }
}
