/** Page-side helpers shared by the free tools: read the form, draw the result. Runs only in the browser. */
import { readNumber } from './tools';

export type Values = Record<string, number | null>;
export type Draw = (values: Values, form: HTMLFormElement) => { state: 'empty' | 'ok' | 'msg'; nodes: (Node | string)[] };

/** Make an element with a class and text or children. Text is always set as text, never as markup. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, content?: string | (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (typeof content === 'string') node.textContent = content;
  else if (content) node.append(...content);
  return node;
}

export const BAD_NUMBER = 'Please use numbers only, such as 12 or 12.5.';

/**
 * Wires up one tool. `name` matches <form data-tool="name"> and <div data-out="name">.
 * The result is redrawn on every keystroke; there is no submit step and nothing is sent anywhere.
 */
export function setUpTool(name: string, draw: Draw) {
  document.addEventListener('astro:page-load', () => {
    const form = document.querySelector<HTMLFormElement>(`form[data-tool="${name}"]`);
    const out = document.querySelector<HTMLElement>(`[data-out="${name}"]`);
    if (!form || !out) return;

    function update() {
      const values: Values = {};
      let bad = false;
      form!.querySelectorAll<HTMLInputElement>('input[data-num]').forEach((input) => {
        const v = readNumber(input.value);
        const isBad = v !== null && Number.isNaN(v);
        input.closest('.field-box')?.classList.toggle('is-bad', isBad);
        input.setAttribute('aria-invalid', String(isBad));
        if (isBad) bad = true;
        values[input.name] = isBad ? null : v;
      });
      const result = bad ? { state: 'msg' as const, nodes: [el('p', 'tool-msg', BAD_NUMBER)] } : draw(values, form!);
      out!.dataset.state = result.state;
      out!.replaceChildren(...result.nodes);
    }

    form.addEventListener('input', update);
    form.addEventListener('change', update);
    form.addEventListener('submit', (e) => e.preventDefault());
    form.addEventListener('reset', () => setTimeout(update));
    form.querySelector<HTMLButtonElement>('[data-fill]')?.addEventListener('click', () => {
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-example]').forEach((f) => {
        f.value = f.dataset.example ?? '';
      });
      update();
    });
    update();
  });
}
