/**
 * Algoritmo matemático real de validación Módulo 11 (AFIP / ARCA Argentina)
 * para números de CUIT de ópticas y titulares habilitados.
 */
const VALID_CUIT_PREFIXES = new Set(['20', '23', '24', '27', '30', '33', '34']);
const MODULO_11_WEIGHTS = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2] as const;

export function stripCuitDigits(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 11);
}

export function formatCuitMask(raw: string): string {
  const digits = stripCuitDigits(raw);
  if (digits.length <= 2) return digits;
  if (digits.length <= 10) {
    return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  }
  return `${digits.slice(0, 2)}-${digits.slice(2, 10)}-${digits.slice(10, 11)}`;
}

export function isValidArgentineCuit(raw: string): boolean {
  const digits = stripCuitDigits(raw);
  if (digits.length !== 11) return false;

  const prefix = digits.slice(0, 2);
  if (!VALID_CUIT_PREFIXES.has(prefix)) return false;

  let sum = 0;
  for (let i = 0; i < 10; i += 1) {
    const digit = Number(digits[i]);
    const weight = MODULO_11_WEIGHTS[i]!;
    sum += digit * weight;
  }

  const mod = sum % 11;
  const expectedVerifier = mod === 0 ? 0 : mod === 1 ? 9 : 11 - mod;
  const actualVerifier = Number(digits[10]);

  return expectedVerifier === actualVerifier;
}
