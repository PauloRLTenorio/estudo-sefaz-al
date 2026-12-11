/** converte a posição do ponteiro para as coordenadas do viewBox do SVG */
export function noSvg(ev: PointerEvent): { x: number; y: number } {
  const el = ev.currentTarget as SVGGraphicsElement;
  const svg = (el.ownerSVGElement ?? el) as SVGSVGElement;
  const p = svg.createSVGPoint();
  p.x = ev.clientX;
  p.y = ev.clientY;
  const r = p.matrixTransform(svg.getScreenCTM()!.inverse());
  return { x: r.x, y: r.y };
}

export function capturar(ev: PointerEvent) {
  ev.preventDefault();
  (ev.currentTarget as Element).setPointerCapture(ev.pointerId);
}
