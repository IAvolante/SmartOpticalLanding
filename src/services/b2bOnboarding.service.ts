export interface B2BAccountApplicationPayload {
  readonly opticalStoreName: string;
  readonly cuit: string;
  readonly fullName: string;
  readonly localityProvince: string;
  readonly address: string;
  readonly phoneWhatsapp: string;
  readonly email: string;
}

export interface B2BAccountApplicationResult {
  readonly ok: true;
  readonly submittedAtIso: string;
}

/**
 * Servicio local tipado 100% frontend (sin llamadas externas a webhooks, n8n ni CRM).
 * Preparado para conectar una API futura en un único punto sin modificar la UI.
 */
export async function submitB2BAccountApplication(
  _payload: B2BAccountApplicationPayload
): Promise<B2BAccountApplicationResult> {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 480);
  });

  return {
    ok: true,
    submittedAtIso: new Date().toISOString(),
  };
}
