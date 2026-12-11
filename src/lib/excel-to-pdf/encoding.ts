// SheetJS reads a raw byte array as Windows-1252, so a UTF-8 .csv arrives as
// mojibake — Bérénice becomes BÃ©rÃ©nice. Text files are decoded here first and
// handed over as a string instead.

/**
 * Written out because the platform's windows-1252 decoder is really Latin-1,
 * which leaves 0x80-0x9F as unprintable C1 controls rather than € ' " and so on.
 */
const CP1252_HIGH =
  '€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008DŽ\u008F' +
  '\u0090‘’“”•–—˜™š›œ\u009DžŸ';

const C1_RANGE = /[\u0080-\u009F]/;
const C1_RANGE_ALL = /[\u0080-\u009F]/g;

/** Formats SheetJS parses as text rather than as a binary container. */
const TEXT_EXTENSIONS: ReadonlySet<string> = new Set(['csv', 'tsv', 'txt', 'psv', 'tab']);

export type Encoding = 'utf-8' | 'utf-16le' | 'utf-16be' | 'windows-1252';

export interface Decoded {
  text: string;
  encoding: Encoding;
  /** True when the encoding was guessed rather than read from a byte-order mark. */
  guessed: boolean;
}

interface Bom {
  encoding: Encoding;
  length: number;
}

function sniffBom(bytes: Uint8Array): Bom | null {
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return { encoding: 'utf-8', length: 3 };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return { encoding: 'utf-16le', length: 2 };
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return { encoding: 'utf-16be', length: 2 };
  return null;
}

function decodeCp1252(bytes: Uint8Array): string {
  const text = new TextDecoder('windows-1252').decode(bytes);
  if (!C1_RANGE.test(text)) return text;
  return text.replace(C1_RANGE_ALL, (c) => CP1252_HIGH[c.charCodeAt(0) - 0x80]);
}

export function isTextFormat(extension: string): boolean {
  return TEXT_EXTENSIONS.has(extension);
}

/**
 * UTF-8 is self-validating, so a strict decode that succeeds is near enough
 * proof. Anything that fails is read as Windows-1252, which never fails.
 */
export function decodeText(bytes: Uint8Array): Decoded {
  const bom = sniffBom(bytes);
  if (bom) {
    const body = bytes.subarray(bom.length);
    try {
      return { text: new TextDecoder(bom.encoding).decode(body), encoding: bom.encoding, guessed: false };
    } catch {
      // A damaged marker is not worth trusting; fall through and guess
    }
  }

  try {
    return {
      text: new TextDecoder('utf-8', { fatal: true }).decode(bytes),
      encoding: 'utf-8',
      guessed: true,
    };
  } catch {
    return { text: decodeCp1252(bytes), encoding: 'windows-1252', guessed: true };
  }
}
