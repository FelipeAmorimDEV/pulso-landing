// Gera os dados ilustrativos do gráfico e do donut (determinísticos: mesmo resultado no servidor e no cliente).

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export type Bar = { x: number; y: number; h: number; d: string; dl: string };

/** 96 barras de 5 min entre 20:00 e 04:00, com pico perto de 00:47. */
export function transactionBars(): Bar[] {
  const r = rng(128);
  const N = 96, W = 820, H = 220, step = (W - 2) / N;
  return Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    // chegada do público, pico após a atração principal, segundo pico no fim da noite
    const wave = 0.18 + 0.55 * Math.exp(-((t - 0.6) ** 2) / 0.012) + 0.32 * Math.exp(-((t - 0.13) ** 2) / 0.004) + 0.22 * Math.exp(-((t - 0.93) ** 2) / 0.006);
    const v = Math.min(1, Math.max(0.05, wave + (r() - 0.5) * 0.28));
    const h = +(v * H).toFixed(1);
    return { x: +(1 + i * step).toFixed(1), y: +(H - h).toFixed(1), h, d: `${(1.5 + r() * 1.5).toFixed(2)}s`, dl: `${(r()).toFixed(2)}s` };
  });
}

/** Arco de donut (r=80, centro 100,100) entre duas frações, começando no topo, sentido horário. */
export function donutArc(from: number, to: number, gap = 0.006) {
  const p = (f: number) => {
    const a = f * Math.PI * 2;
    return `${(100 + 80 * Math.sin(a)).toFixed(1)} ${(100 - 80 * Math.cos(a)).toFixed(1)}`;
  };
  const a = from + gap, b = to - gap;
  return `M${p(a)} A80 80 0 ${b - a > 0.5 ? 1 : 0} 1 ${p(b)}`;
}
