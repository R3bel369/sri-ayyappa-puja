import raw from './stotralu.json';

export type Block =
  | { t: 'intro'; text: string }
  | { t: 'name'; n: string; text: string }
  | { t: 'pair'; n: string; a: string; b: string }
  | { t: 'verse'; lines: string[] }
  | { t: 'closing'; lines: string[] }
  | { t: 'hara'; text: string }
  | { t: 'page'; page: number };

export type Stotram = {
  id: string; order: number; title: string; tocTitle: string;
  subtitle: string | null; tocLine: string | null; icon: string;
  kind: 'names' | 'pairs' | 'verses'; pdfPage: number; blocks: Block[];
};

export const cover = raw.cover;
export const stotrams = raw.stotrams as unknown as Stotram[];

export const englishNames: Record<string, string> = {
  'puja': 'Puja Vidhanam',
  'achamanam': 'Achamanam',
  'ganapati-anga': 'Ganapati Anga Puja',
  'ganapati': 'Ganapati Ashtottara Shatanamavali',
  'subrahmanya-anga': 'Subrahmanya Anga Puja',
  'subrahmanya': 'Subrahmanya Ashtottara Shatanamavali',
  'ayyappa-anga': 'Ayyappa Anga Puja',
  'ayyappa': 'Ayyappa Ashtottara Shatanamavali',
  'sharanu': 'Sharanu Ghosha',
  'bhootanatha': 'Bhootanatha Stotra Ratnavali',
  'harivarasanam': 'Harivarasanam',
};

export function getStotram(id: string | undefined): Stotram | undefined {
  return stotrams.find((s) => s.id === id);
}

export function blockText(b: Block): string {
  switch (b.t) {
    case 'intro': return b.text;
    case 'name': return `${b.n}. ${b.text}`;
    case 'pair': return `${b.n}. ${b.a} · ${b.b}`;
    case 'verse':
    case 'closing': return b.lines.join('\n');
    case 'hara': return b.text;
    case 'page': return '';
  }
}

export function stotramText(s: Stotram): string {
  const body = s.blocks
    .map((b) => blockText(b))
    .join(s.kind === 'verses' ? '\n\n' : '\n');
  return `${s.title}\n${s.subtitle ?? ''}\n\n${body}

— Sri Ayyappa Puja`.replace('\n\n\n', '\n\n');
}
