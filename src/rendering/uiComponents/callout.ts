import { CalloutComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';

const calloutNames: Record<CalloutComponent['variant'], string> = {
  key_idea: 'Key idea',
  warning: 'Watch out',
  misconception: 'Common mistake',
  tip: 'Tip',
  context: 'Background',
};

export function renderCallout(component: CalloutComponent): string {
  const name = calloutNames[component.variant];

  return `
    <aside class="callout callout-${component.variant}" aria-label="${name}">
      <p class="callout-title"><span class="callout-name">${name}:</span> <span class="callout-statement">${escapeHtml(component.title)}</span></p>
      <p>${escapeHtml(component.content)}</p>
    </aside>`;
}
