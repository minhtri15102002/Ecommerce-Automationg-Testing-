export class Currency {
  /** Parses a displayed price such as "$1,234.50" into 1234.5. */
  static parse(text: string): number {
    const value = Number(text.replace(/[^0-9.-]/g, ''));
    if (!/\d/.test(text) || Number.isNaN(value)) {
      throw new Error(`Cannot parse a price from "${text}"`);
    }
    return value;
  }
}
