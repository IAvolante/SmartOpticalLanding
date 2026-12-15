import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  formatCuitMask,
  isValidArgentineCuit,
} from '../../utils/cuitModulo11';
import { submitB2BAccountApplication } from '../../services/b2bOnboarding.service';

const becomeClientSchema = z.object({
  opticalStoreName: z
    .string()
    .trim()
    .min(2, 'Ingresá el nombre de la óptica.'),
  cuit: z
    .string()
    .trim()
    .refine(
      (val) => isValidArgentineCuit(val),
      'Ingresá un CUIT válido (11 dígitos con verificador AFIP/ARCA).'
    ),
  fullName: z.string().trim().min(3, 'Ingresá tu nombre y apellido.'),
  localityProvince: z
    .string()
    .trim()
    .min(3, 'Ingresá la localidad y provincia.'),
  address: z.string().trim().min(4, 'Ingresá la dirección de la óptica.'),
  phoneWhatsapp: z
    .string()
    .trim()
    .min(7, 'Ingresá un teléfono o WhatsApp de contacto.'),
  email: z.string().trim().email('Ingresá un email válido.'),
});

type BecomeClientFormValues = z.infer<typeof becomeClientSchema>;

export function BecomeClientB2BForm() {
  const [submittedStore, setSubmittedStore] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BecomeClientFormValues>({
    resolver: zodResolver(becomeClientSchema),
    mode: 'onTouched',
    defaultValues: {
      opticalStoreName: '',
      cuit: '',
      fullName: '',
      localityProvince: '',
      address: '',
      phoneWhatsapp: '',
      email: '',
    },
  });

  const currentCuit = watch('cuit');
  const cuitIsCompleteAndValid = isValidArgentineCuit(currentCuit || '');

  const onSubmit = async (values: BecomeClientFormValues) => {
    await submitB2BAccountApplication(values);
    setSubmittedStore(values.opticalStoreName);
    reset();
  };

  return (
    <section
      id="quiero-ser-cliente"
      className="relative w-full bg-obsidian-950 py-24 sm:py-32 text-white border-t border-white/12"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Aviso clarísimo arriba del formulario (Pedido explícito de Solana) */}
        <div className="mb-10 border border-smart-yellow/55 bg-smart-yellow/10 px-5 py-4 sm:px-7">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-smart-yellow">
            Venta exclusiva a ópticas. No realizamos venta al público.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Columna izquierda: Título y bajada exactos */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              Quiero ser cliente
            </p>
            <h2 className="mt-4 text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.032em] text-white">
              ¿Tenés una óptica? Trabajemos juntos.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/78">
              SMART OPTICAL trabaja exclusivamente con ópticas habilitadas.
            </p>
          </div>

          {/* Columna derecha: Los 7 campos exactos solicitados por Solana */}
          <div className="lg:col-span-7">
            {submittedStore ? (
              <div className="border border-white/18 border-t-2 border-t-smart-yellow bg-[#101014] p-8 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-smart-yellow">
                  Solicitud registrada
                </p>
                <h3 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white">
                  Recibimos los datos de {submittedStore}
                </h3>
                <p className="mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-white/75">
                  Nuestro equipo comercial se comunicará con tu óptica para validar la habilitación y activar tu cuenta en SMART OPTICAL.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedStore(null)}
                  className="mt-7 inline-flex items-center rounded-[2px] border border-white/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:border-smart-yellow hover:text-smart-yellow cursor-pointer"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="border border-white/15 bg-[#0E0E12] p-6 sm:p-9 lg:p-10 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 1. Nombre de la óptica */}
                  <div>
                    <label
                      htmlFor="so-optical-name"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                    >
                      Nombre de la óptica
                    </label>
                    <input
                      id="so-optical-name"
                      type="text"
                      autoComplete="organization"
                      {...register('opticalStoreName')}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.opticalStoreName && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.opticalStoreName.message}
                      </p>
                    )}
                  </div>

                  {/* 2. CUIT (con formateo XX-XXXXXXXX-X y validación Módulo 11 real) */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="so-cuit"
                        className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                      >
                        CUIT
                      </label>
                      {cuitIsCompleteAndValid && (
                        <span className="font-mono text-[11px] font-medium text-emerald-400">
                          CUIT válido
                        </span>
                      )}
                    </div>
                    <input
                      id="so-cuit"
                      type="text"
                      inputMode="numeric"
                      placeholder="30-00000000-0"
                      {...register('cuit', {
                        onChange: (e) => {
                          const formatted = formatCuitMask(e.target.value);
                          setValue('cuit', formatted, {
                            shouldValidate: formatted.length === 13,
                          });
                        },
                      })}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 font-mono text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.cuit && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.cuit.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 3. Nombre y apellido */}
                  <div>
                    <label
                      htmlFor="so-fullname"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                    >
                      Nombre y apellido
                    </label>
                    <input
                      id="so-fullname"
                      type="text"
                      autoComplete="name"
                      {...register('fullName')}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* 4. Localidad / Provincia */}
                  <div>
                    <label
                      htmlFor="so-locality"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                    >
                      Localidad / Provincia
                    </label>
                    <input
                      id="so-locality"
                      type="text"
                      placeholder="Ej. Salta Capital, Salta"
                      {...register('localityProvince')}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.localityProvince && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.localityProvince.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* 5. Dirección */}
                <div>
                  <label
                    htmlFor="so-address"
                    className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                  >
                    Dirección
                  </label>
                  <input
                    id="so-address"
                    type="text"
                    autoComplete="street-address"
                    {...register('address')}
                    className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-amber-300">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* 6. Teléfono / WhatsApp */}
                  <div>
                    <label
                      htmlFor="so-phone"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      id="so-phone"
                      type="tel"
                      autoComplete="tel"
                      {...register('phoneWhatsapp')}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.phoneWhatsapp && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.phoneWhatsapp.message}
                      </p>
                    )}
                  </div>

                  {/* 7. Email */}
                  <div>
                    <label
                      htmlFor="so-email"
                      className="block text-xs font-medium uppercase tracking-[0.1em] text-white/80"
                    >
                      Email
                    </label>
                    <input
                      id="so-email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="mt-2 w-full rounded-[2px] border border-white/18 bg-obsidian-950 px-3.5 py-3 text-sm text-white placeholder:text-white/30 focus:border-smart-yellow focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-amber-300">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center rounded-[2px] bg-smart-yellow px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-obsidian-950 transition-colors duration-200 hover:bg-smart-yellow-hover disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting
                      ? 'ENVIANDO SOLICITUD...'
                      : 'SOLICITAR APERTURA DE CUENTA'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
