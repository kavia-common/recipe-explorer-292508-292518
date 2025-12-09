import { Pipe, PipeTransform } from '@angular/core';

/**
 * Safely highlights occurrences of a term within text with <mark>.
 * No HTML injection: input is escaped and only <mark> is introduced.
 */
@Pipe({ name: 'highlight', standalone: true })
export class HighlightPipe implements PipeTransform {
  // PUBLIC_INTERFACE
  transform(text: string, term?: string): string {
    /** Wrap matched term in <mark> preserving original case. */
    if (!text || !term) return this.escape(text || '');
    const escTerm = this.escape(term);
    if (!escTerm.trim()) return this.escape(text);

    const pattern = new RegExp(this.escapeRegExp(term), 'ig');
    const escaped = this.escape(text);
    return escaped.replace(pattern, (match) => `<mark>${this.escape(match)}</mark>`);
  }

  private escape(str: string): string {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  private escapeRegExp(str: string): string {
    return (str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}
