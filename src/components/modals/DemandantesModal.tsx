import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import {
  OFERENTES_DIRECTORY,
  OFERENTE_CATEGORIES,
  type OferenteCategory,
} from '../../data/oferentes';
import {
  COMPRADOR_ACTIVITIES,
  COUNTRIES,
  DEFAULT_MEETING_OPTION,
  INSTITUTIONS,
  isValidEmail,
} from '../../data/registrationOptions';

const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbw3RcMjQxihnB18fryuSHD0FKFPm_BPw44i48duAJIzb8VI78eucVs22dsF92BZ526H/exec';

const GOOGLE_SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ||
  DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;

const BUYER_RUBROS = OFERENTE_CATEGORIES.filter(
  (category): category is Exclude<OferenteCategory, 'Todos'> =>
    category !== 'Todos',
);
import { useModalBehavior } from '../../hooks/useModalBehavior';

interface DemandantesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DemandanteFormState {
  nombreComercial: string;
  razonSocial: string;
  cuit: string;
  pais: string;
  provincia: string;
  localidad: string;
  sitioWeb: string;
  responsable: string;
  cargo: string;
  correo: string;
  telefono: string;
  institucion: string;
  actividadesPrincipales: string[];
  rubrosInteres: string[];
  oferentesSeleccionados: string[];
  necesidadesProyectos: string;
  observaciones: string;
  autorizacionCompartirDatos: boolean;
}

type FormStep = 1 | 2 | 3;

const FORM_STEPS: readonly {
  id: FormStep;
  number: string;
  label: string;
  shortLabel: string;
}[] = [
  {
    id: 1,
    number: '01',
    label: '01. Datos de la empresa',
    shortLabel: 'Datos de la empresa',
  },
  {
    id: 2,
    number: '02',
    label: '02. Responsable de contacto',
    shortLabel: 'Responsable de contacto',
  },
  {
    id: 3,
    number: '03',
    label: '03. Perfil de demanda y selección de reuniones',
    shortLabel: 'Perfil y reuniones',
  },
] as const;

const INITIAL_DEMANDANTE_STATE: DemandanteFormState = {
  nombreComercial: '',
  razonSocial: '',
  cuit: '',
  pais: 'Argentina',
  provincia: '',
  localidad: '',
  sitioWeb: '',
  responsable: '',
  cargo: '',
  correo: '',
  telefono: '',
  institucion: INSTITUTIONS[0],
  actividadesPrincipales: [],
  rubrosInteres: [],
  oferentesSeleccionados: [],
  necesidadesProyectos: '',
  observaciones: '',
  autorizacionCompartirDatos: false,
};

type DemandanteErrors = Partial<Record<keyof DemandanteFormState, string>>;

const INPUT_BASE =
  'mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-[0.9375rem] text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 transition-colors duration-150 focus:border-[#0082C8] focus:outline-none focus:ring-2 focus:ring-[#0082C8]/20';

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

interface SubmittedSummary {
  nombreComercial: string;
  razonSocial: string;
  responsable: string;
  correo: string;
  oferentesCount: number;
}

export function DemandantesModal({ isOpen, onClose }: DemandantesModalProps) {
  const [form, setForm] = useState<DemandanteFormState>(
    INITIAL_DEMANDANTE_STATE,
  );
  const [errors, setErrors] = useState<DemandanteErrors>({});
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [oferenteSearch, setOferenteSearch] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(null);

  const submitted = submittedSummary !== null;

  const initialFocusRef = useRef<HTMLInputElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredOferentes = useMemo(() => {
    const query = normalizeSearch(oferenteSearch);
    const hasRubroFilter = form.rubrosInteres.length > 0;

    return OFERENTES_DIRECTORY.filter((company) => {
      if (hasRubroFilter) {
        const matchesRubro = company.categories.some((category) =>
          form.rubrosInteres.includes(category),
        );
        if (!matchesRubro) return false;
      }

      if (!query) return true;

      const haystack = normalizeSearch(
        `${company.empresa} ${company.equipos.join(' ')} ${company.categories.join(' ')}`,
      );
      return haystack.includes(query);
    });
  }, [oferenteSearch, form.rubrosInteres]);

  const hiddenSelectedCount = useMemo(() => {
    const visibleNames = new Set(filteredOferentes.map((c) => c.empresa));
    return form.oferentesSeleccionados.filter(
      (name) => name !== DEFAULT_MEETING_OPTION && !visibleNames.has(name),
    ).length;
  }, [filteredOferentes, form.oferentesSeleccionados]);

  const handleClose = () => {
    if (isSubmitting) return;
    if (submitted) {
      setSubmittedSummary(null);
      setSubmitError(null);
      setErrors({});
      setCurrentStep(1);
      setOferenteSearch('');
    }
    onClose();
  };

  useModalBehavior(isOpen, handleClose, initialFocusRef);

  if (!isOpen) return null;

  const scrollBodyToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMultiValue = (
    field:
      | 'actividadesPrincipales'
      | 'rubrosInteres'
      | 'oferentesSeleccionados',
    value: string,
  ) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      const next = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value];
      return { ...prev, [field]: next };
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const updateField = <K extends keyof DemandanteFormState>(
    field: K,
    value: DemandanteFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateStep = (step: FormStep): DemandanteErrors => {
    const nextErrors: DemandanteErrors = {};

    if (step === 1) {
      if (!form.nombreComercial.trim()) {
        nextErrors.nombreComercial =
          'Ingresá el nombre comercial de la empresa.';
      }
      if (!form.razonSocial.trim()) {
        nextErrors.razonSocial = 'Ingresá la razón social.';
      }
      if (!form.cuit.trim()) {
        nextErrors.cuit = 'Ingresá el CUIT o identificación fiscal.';
      }
      if (!form.pais.trim()) {
        nextErrors.pais = 'Seleccioná un país.';
      }
      if (!form.provincia.trim()) {
        nextErrors.provincia = 'Ingresá la provincia o departamento.';
      }
      if (!form.localidad.trim()) {
        nextErrors.localidad = 'Ingresá la localidad.';
      }
    } else if (step === 2) {
      if (!form.responsable.trim()) {
        nextErrors.responsable = 'Ingresá nombre y apellido del responsable.';
      }
      if (!form.cargo.trim()) {
        nextErrors.cargo = 'Ingresá el cargo dentro de la empresa.';
      }
      if (!form.correo.trim()) {
        nextErrors.correo = 'Ingresá un correo electrónico de contacto.';
      } else if (!isValidEmail(form.correo)) {
        nextErrors.correo = 'Ingresá un correo electrónico válido.';
      }
      if (!form.telefono.trim()) {
        nextErrors.telefono = 'Ingresá un teléfono o WhatsApp de contacto.';
      }
    } else if (step === 3) {
      if (form.actividadesPrincipales.length === 0) {
        nextErrors.actividadesPrincipales =
          'Seleccioná al menos una actividad principal de la empresa.';
      }
      if (form.rubrosInteres.length === 0) {
        nextErrors.rubrosInteres = 'Seleccioná al menos un rubro de interés.';
      }
      if (form.oferentesSeleccionados.length === 0) {
        nextErrors.oferentesSeleccionados =
          'Seleccioná al menos una empresa oferente o la opción a definir con la organización.';
      }
      if (!form.necesidadesProyectos.trim()) {
        nextErrors.necesidadesProyectos =
          'Indicá tus necesidades actuales o proyectos de inversión.';
      }
      if (!form.autorizacionCompartirDatos) {
        nextErrors.autorizacionCompartirDatos =
          'Debés autorizar el envío de tus datos a los oferentes seleccionados.';
      }
    }

    return nextErrors;
  };

  const handleGoToStep = (targetStep: FormStep) => {
    if (targetStep === currentStep) return;

    if (targetStep < currentStep) {
      setErrors({});
      setCurrentStep(targetStep);
      scrollBodyToTop();
      return;
    }

    // Validate all intermediate steps before advancing forward
    for (let s = currentStep; s < targetStep; s++) {
      const stepErrors = validateStep(s as FormStep);
      if (Object.keys(stepErrors).length > 0) {
        setCurrentStep(s as FormStep);
        setErrors(stepErrors);
        scrollBodyToTop();
        return;
      }
    }

    setErrors({});
    setCurrentStep(targetStep);
    scrollBodyToTop();
  };

  const handleNextStep = () => {
    const stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      scrollBodyToTop();
      return;
    }

    setErrors({});
    if (currentStep < 3) {
      setCurrentStep((currentStep + 1) as FormStep);
      scrollBodyToTop();
    }
  };

  const handlePrevStep = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as FormStep);
      scrollBodyToTop();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    for (const step of [1, 2, 3] as const) {
      const stepErrors = validateStep(step);
      if (Object.keys(stepErrors).length > 0) {
        setCurrentStep(step);
        setErrors(stepErrors);
        setSubmitError(null);
        scrollBodyToTop();
        return;
      }
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const payload = {
      nombreComercial: form.nombreComercial.trim(),
      razonSocial: form.razonSocial.trim(),
      cuit: form.cuit.trim(),
      pais: form.pais.trim(),
      provincia: form.provincia.trim(),
      localidad: form.localidad.trim(),
      sitioWeb: form.sitioWeb.trim(),
      responsable: form.responsable.trim(),
      cargo: form.cargo.trim(),
      email: form.correo.trim(),
      telefono: form.telefono.trim(),
      institucion: form.institucion.trim(),
      actividadesPrincipales: form.actividadesPrincipales,
      rubros: form.rubrosInteres,
      oferentes: form.oferentesSeleccionados,
      necesidades: form.necesidadesProyectos.trim(),
      observaciones: form.observaciones.trim(),
      autorizacionCompartirDatos: form.autorizacionCompartirDatos,
    };

    try {
      const response = await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const rawText = await response.text();
      if (rawText) {
        try {
          const parsed = JSON.parse(rawText) as {
            ok?: boolean;
            status?: string;
            result?: string;
            error?: string;
          };
          if (
            parsed.ok === false ||
            parsed.status === 'error' ||
            parsed.result === 'error'
          ) {
            throw new Error(parsed.error || 'Error reportado por el servidor');
          }
        } catch (parseErr) {
          if (
            parseErr instanceof Error &&
            parseErr.message !== 'Unexpected end of JSON input' &&
            !parseErr.message.includes('JSON')
          ) {
            throw parseErr;
          }
        }
      }

      setSubmittedSummary({
        nombreComercial: payload.nombreComercial,
        razonSocial: payload.razonSocial,
        responsable: payload.responsable,
        correo: payload.email,
        oferentesCount: payload.oferentes.length,
      });
      setForm(INITIAL_DEMANDANTE_STATE);
      setCurrentStep(1);
      setOferenteSearch('');
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    } catch {
      setSubmitError(
        'No pudimos registrar tu solicitud en este momento. Verificá tu conexión e intentá nuevamente; tus datos siguen guardados en el formulario.',
      );
      scrollBodyToTop();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_DEMANDANTE_STATE);
    setErrors({});
    setSubmitError(null);
    setCurrentStep(1);
    setOferenteSearch('');
    setSubmittedSummary(null);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-demandantes-titulo"
      onClick={handleClose}
      className="mw-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="mw-modal-panel flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#0B1F3A]/15 bg-white text-[#0B1F3A] shadow-[0_28px_70px_rgba(11,31,58,0.38)]"
      >
        {/* Cabecera fija independiente del modal Compradores */}
        <div className="flex items-start justify-between gap-4 border-b border-[#0B1F3A]/10 bg-[#F6F8FA] px-5 py-4 text-[#0B1F3A] sm:px-8 sm:py-5">
          <div>
            <p className="text-[0.75rem] font-semibold tracking-[0.04em] text-[#0082C8]">
              MILKWORKING 2027 · Productores e industrias
            </p>
            <h2
              id="modal-demandantes-titulo"
              className="mt-1 font-['Plus_Jakarta_Sans'] text-[1.1875rem] font-bold tracking-[-0.015em] text-[#0B1F3A] sm:text-[1.375rem]"
            >
              Formulario de inscripción | Compradores
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar formulario de compradores"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#0B1F3A]/70 transition-colors duration-150 hover:bg-[#0B1F3A]/8 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Indicador de progreso de 3 etapas */}
        {!submitted && (
          <nav
            aria-label="Etapas del formulario de inscripción"
            className="border-b border-[#0B1F3A]/10 bg-white px-5 py-3.5 sm:px-8"
          >
            <ol className="grid grid-cols-3 gap-2 sm:gap-3">
              {FORM_STEPS.map((step) => {
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToStep(step.id)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`group flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] sm:gap-2.5 sm:px-3.5 sm:py-2.5 ${
                        isActive
                          ? 'border-[#0082C8] bg-[#0082C8]/8 text-[#0B1F3A]'
                          : isCompleted
                            ? 'border-[#0082C8]/30 bg-[#F6F8FA] text-[#0B1F3A] hover:border-[#0082C8]/60'
                            : 'border-[#0B1F3A]/10 bg-white text-[#0B1F3A]/55 hover:border-[#0B1F3A]/25 hover:text-[#0B1F3A]'
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-bold tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#0082C8] text-white'
                            : isCompleted
                              ? 'bg-[#0082C8]/15 text-[#0082C8]'
                              : 'bg-[#0B1F3A]/8 text-[#0B1F3A]/60'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                        ) : (
                          step.number
                        )}
                      </span>
                      <span className="min-w-0 truncate text-[0.75rem] font-semibold leading-tight sm:text-[0.8125rem]">
                        {step.shortLabel}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Cuerpo desplazable */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7"
        >
          {submitted ? (
            <div className="py-6 sm:py-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0082C8]/12 text-[#0082C8]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-5 font-['Plus_Jakarta_Sans'] text-[1.375rem] font-bold tracking-[-0.02em] text-[#0B1F3A]">
                Solicitud registrada correctamente
              </h3>

              <p className="mt-4 text-[1rem] leading-[1.7] text-[#0B1F3A]/84">
                Gracias por tu interés en participar de MILKWORKING 2027. Nuestro
                equipo organizador analizará tus solicitudes y trabajará en la
                coordinación de una agenda personalizada de reuniones con las
                empresas oferentes seleccionadas, sujeta a disponibilidad y
                confirmación.
              </p>

              <div className="mt-6 rounded-lg border border-[#0B1F3A]/10 bg-[#F6F8FA] p-5 text-[0.875rem] text-[#0B1F3A]/78">
                <p>
                  <span className="font-semibold text-[#0B1F3A]">Empresa: </span>
                  {submittedSummary.nombreComercial} (
                  {submittedSummary.razonSocial})
                </p>
                <p className="mt-1.5">
                  <span className="font-semibold text-[#0B1F3A]">
                    Responsable:{' '}
                  </span>
                  {submittedSummary.responsable} · {submittedSummary.correo}
                </p>
                <p className="mt-1.5 tabular-nums">
                  <span className="font-semibold text-[#0B1F3A]">
                    Solicitudes de reunión seleccionadas:{' '}
                  </span>
                  {submittedSummary.oferentesCount}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#0B1F3A]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md bg-[#0B1F3A] px-6 py-3 text-[0.8125rem] font-bold tracking-[0.05em] text-white transition-colors hover:bg-[#132D52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
                >
                  VOLVER AL SITIO
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#0B1F3A]/15 px-5 py-3 text-[0.8125rem] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#F6F8FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
                >
                  Cargar otra solicitud
                </button>
              </div>
            </div>
          ) : (
            <form
              id="form-demandantes"
              noValidate
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3.5 text-[0.875rem] text-red-900"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                    aria-hidden="true"
                  />
                  <p>{submitError}</p>
                </div>
              )}

              {hasErrors && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3.5 text-[0.875rem] text-red-900"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                    aria-hidden="true"
                  />
                  <p>
                    Revisá los campos señalados en esta etapa antes de
                    continuar.
                  </p>
                </div>
              )}

              {/* Etapa 1: Datos de la empresa */}
              {currentStep === 1 && (
                <fieldset className="space-y-4">
                  <legend className="font-['Plus_Jakarta_Sans'] text-[1rem] font-bold tracking-[-0.01em] text-[#0B1F3A]">
                    01. Datos de la empresa
                  </legend>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="dem-nombre-comercial"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Nombre comercial de la empresa *
                      </label>
                      <input
                        ref={initialFocusRef}
                        id="dem-nombre-comercial"
                        type="text"
                        value={form.nombreComercial}
                        onChange={(e) =>
                          updateField('nombreComercial', e.target.value)
                        }
                        aria-invalid={Boolean(errors.nombreComercial)}
                        placeholder="Ej.: Lácteos San Martín"
                        className={`${INPUT_BASE} ${
                          errors.nombreComercial
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.nombreComercial && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.nombreComercial}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-razon-social"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Razón social *
                      </label>
                      <input
                        id="dem-razon-social"
                        type="text"
                        value={form.razonSocial}
                        onChange={(e) =>
                          updateField('razonSocial', e.target.value)
                        }
                        aria-invalid={Boolean(errors.razonSocial)}
                        placeholder="Ej.: Establecimiento San Martín S.R.L."
                        className={`${INPUT_BASE} ${
                          errors.razonSocial
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.razonSocial && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.razonSocial}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-cuit"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        CUIT / Identificación fiscal *
                      </label>
                      <input
                        id="dem-cuit"
                        type="text"
                        value={form.cuit}
                        onChange={(e) => updateField('cuit', e.target.value)}
                        aria-invalid={Boolean(errors.cuit)}
                        placeholder="Ej.: 30-98765432-1"
                        className={`${INPUT_BASE} tabular-nums ${
                          errors.cuit ? 'border-red-500' : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.cuit && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.cuit}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-pais"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        País *
                      </label>
                      <select
                        id="dem-pais"
                        value={form.pais}
                        onChange={(e) => updateField('pais', e.target.value)}
                        aria-invalid={Boolean(errors.pais)}
                        className={`${INPUT_BASE} ${
                          errors.pais ? 'border-red-500' : 'border-[#0B1F3A]/18'
                        }`}
                      >
                        {COUNTRIES.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="dem-provincia"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Provincia / Departamento *
                      </label>
                      <input
                        id="dem-provincia"
                        type="text"
                        value={form.provincia}
                        onChange={(e) =>
                          updateField('provincia', e.target.value)
                        }
                        aria-invalid={Boolean(errors.provincia)}
                        placeholder="Ej.: Córdoba"
                        className={`${INPUT_BASE} ${
                          errors.provincia
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.provincia && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.provincia}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-localidad"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Localidad *
                      </label>
                      <input
                        id="dem-localidad"
                        type="text"
                        value={form.localidad}
                        onChange={(e) =>
                          updateField('localidad', e.target.value)
                        }
                        aria-invalid={Boolean(errors.localidad)}
                        placeholder="Ej.: Villa María"
                        className={`${INPUT_BASE} ${
                          errors.localidad
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.localidad && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.localidad}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="dem-sitio-web"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Sitio web
                      </label>
                      <input
                        id="dem-sitio-web"
                        type="url"
                        value={form.sitioWeb}
                        onChange={(e) =>
                          updateField('sitioWeb', e.target.value)
                        }
                        placeholder="https://www.empresa.com.ar"
                        className={`${INPUT_BASE} border-[#0B1F3A]/18`}
                      />
                    </div>
                  </div>
                </fieldset>
              )}

              {/* Etapa 2: Responsable de contacto */}
              {currentStep === 2 && (
                <fieldset className="space-y-4">
                  <legend className="font-['Plus_Jakarta_Sans'] text-[1rem] font-bold tracking-[-0.01em] text-[#0B1F3A]">
                    02. Responsable de contacto
                  </legend>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="dem-responsable"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Nombre y apellido del responsable *
                      </label>
                      <input
                        id="dem-responsable"
                        type="text"
                        value={form.responsable}
                        onChange={(e) =>
                          updateField('responsable', e.target.value)
                        }
                        aria-invalid={Boolean(errors.responsable)}
                        placeholder="Nombre y apellido"
                        className={`${INPUT_BASE} ${
                          errors.responsable
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.responsable && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.responsable}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-cargo"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Cargo dentro de la empresa *
                      </label>
                      <input
                        id="dem-cargo"
                        type="text"
                        value={form.cargo}
                        onChange={(e) => updateField('cargo', e.target.value)}
                        aria-invalid={Boolean(errors.cargo)}
                        placeholder="Ej.: Director / Jefe de planta"
                        className={`${INPUT_BASE} ${
                          errors.cargo
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.cargo && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.cargo}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-correo"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="dem-correo"
                        type="email"
                        value={form.correo}
                        onChange={(e) => updateField('correo', e.target.value)}
                        aria-invalid={Boolean(errors.correo)}
                        placeholder="responsable@empresa.com.ar"
                        className={`${INPUT_BASE} ${
                          errors.correo
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.correo && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.correo}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-telefono"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="dem-telefono"
                        type="tel"
                        value={form.telefono}
                        onChange={(e) =>
                          updateField('telefono', e.target.value)
                        }
                        aria-invalid={Boolean(errors.telefono)}
                        placeholder="Ej.: +54 9 353 000 0000"
                        className={`${INPUT_BASE} tabular-nums ${
                          errors.telefono
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.telefono && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.telefono}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="dem-institucion"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Institución o cámara a la que pertenece
                      </label>
                      <select
                        id="dem-institucion"
                        value={form.institucion}
                        onChange={(e) =>
                          updateField('institucion', e.target.value)
                        }
                        className={`${INPUT_BASE} border-[#0B1F3A]/18`}
                      >
                        {INSTITUTIONS.map((inst) => (
                          <option key={inst} value={inst}>
                            {inst}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </fieldset>
              )}

              {/* Etapa 3: Perfil de demanda y selección de reuniones */}
              {currentStep === 3 && (
                <>
                  <fieldset className="space-y-5">
                    <legend className="font-['Plus_Jakarta_Sans'] text-[1rem] font-bold tracking-[-0.01em] text-[#0B1F3A]">
                      03. Perfil de demanda y selección de reuniones
                    </legend>

                    <div>
                      <p className="text-[0.84375rem] font-semibold text-[#0B1F3A]">
                        Actividad principal de la empresa * (selección múltiple)
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {COMPRADOR_ACTIVITIES.map((activity) => {
                          const checked =
                            form.actividadesPrincipales.includes(activity);
                          return (
                            <label
                              key={activity}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-[0.84375rem] transition-colors ${
                                checked
                                  ? 'border-[#0082C8] bg-[#0082C8]/6 font-semibold text-[#0B1F3A]'
                                  : 'border-[#0B1F3A]/15 bg-white text-[#0B1F3A]/80 hover:bg-[#F6F8FA]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleMultiValue(
                                    'actividadesPrincipales',
                                    activity,
                                  )
                                }
                                className="h-4 w-4 shrink-0 accent-[#0082C8]"
                              />
                              <span>{activity}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.actividadesPrincipales && (
                        <p className="mt-1.5 text-[0.78125rem] font-medium text-red-700">
                          {errors.actividadesPrincipales}
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="text-[0.84375rem] font-semibold text-[#0B1F3A]">
                        Rubros de interés * (selección múltiple)
                      </p>
                      <p className="mt-1 text-[0.78125rem] text-[#0B1F3A]/62">
                        Al tildar uno o más rubros, el listado de empresas
                        oferentes se filtra automáticamente.
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {BUYER_RUBROS.map((rubro) => {
                          const checked = form.rubrosInteres.includes(rubro);
                          return (
                            <label
                              key={rubro}
                              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-[0.84375rem] transition-colors ${
                                checked
                                  ? 'border-[#0082C8] bg-[#0082C8]/6 font-semibold text-[#0B1F3A]'
                                  : 'border-[#0B1F3A]/15 bg-white text-[#0B1F3A]/80 hover:bg-[#F6F8FA]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  toggleMultiValue('rubrosInteres', rubro)
                                }
                                className="h-4 w-4 shrink-0 accent-[#0082C8]"
                              />
                              <span>{rubro}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.rubrosInteres && (
                        <p className="mt-1.5 text-[0.78125rem] font-medium text-red-700">
                          {errors.rubrosInteres}
                        </p>
                      )}
                    </div>

                    {/* Selección múltiple de empresas oferentes reales */}
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[0.84375rem] font-semibold text-[#0B1F3A]">
                          Empresas oferentes con las que desea reunirse *
                          (selección múltiple)
                        </p>
                        <span className="text-[0.75rem] font-semibold text-[#0082C8] tabular-nums">
                          {form.oferentesSeleccionados.length}{' '}
                          {form.oferentesSeleccionados.length === 1
                            ? 'seleccionada'
                            : 'seleccionadas'}
                          {hiddenSelectedCount > 0 && (
                            <span className="font-normal text-[#0B1F3A]/55">
                              {' '}
                              ({hiddenSelectedCount} fuera del filtro actual)
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[0.78125rem] text-[#0B1F3A]/62">
                        <p className="tabular-nums">
                          {form.rubrosInteres.length > 0
                            ? `Mostrando ${filteredOferentes.length} ${
                                filteredOferentes.length === 1
                                  ? 'empresa coincidente'
                                  : 'empresas coincidentes'
                              } con los rubros seleccionados.`
                            : `Mostrando las ${filteredOferentes.length} empresas oferentes confirmadas.`}
                        </p>
                        {(form.rubrosInteres.length > 0 ||
                          oferenteSearch.trim() !== '') && (
                          <button
                            type="button"
                            onClick={() => {
                              updateField('rubrosInteres', []);
                              setOferenteSearch('');
                            }}
                            className="cursor-pointer font-semibold text-[#0082C8] transition-colors hover:text-[#0B1F3A]"
                          >
                            Limpiar filtros
                          </button>
                        )}
                      </div>

                      {/* Buscador interno cómodo para el catálogo de oferentes */}
                      <div className="relative mt-2.5">
                        <Search
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#0B1F3A]/45"
                        />
                        <input
                          type="search"
                          value={oferenteSearch}
                          onChange={(e) => setOferenteSearch(e.target.value)}
                          placeholder="Filtrar oferentes por nombre o equipo..."
                          aria-label="Filtrar empresas oferentes"
                          className="min-h-[40px] w-full rounded-md border border-[#0B1F3A]/15 bg-[#F6F8FA] py-2 pr-3.5 pl-9 text-[0.84375rem] text-[#0B1F3A] placeholder:text-[#0B1F3A]/45 transition-colors focus:border-[#0082C8] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="mt-2.5 max-h-64 space-y-2 overflow-y-auto rounded-lg border border-[#0B1F3A]/12 bg-[#F6F8FA]/50 p-2.5">
                        {/* Opción comodín de coordinación */}
                        <label
                          className={`flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2 text-[0.84375rem] transition-colors ${
                            form.oferentesSeleccionados.includes(
                              DEFAULT_MEETING_OPTION,
                            )
                              ? 'border-[#0082C8] bg-[#0082C8]/8 font-semibold text-[#0B1F3A]'
                              : 'border-[#0B1F3A]/12 bg-white text-[#0B1F3A]/85 hover:bg-[#F6F8FA]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={form.oferentesSeleccionados.includes(
                              DEFAULT_MEETING_OPTION,
                            )}
                            onChange={() =>
                              toggleMultiValue(
                                'oferentesSeleccionados',
                                DEFAULT_MEETING_OPTION,
                              )
                            }
                            className="h-4 w-4 shrink-0 accent-[#0082C8]"
                          />
                          <span>{DEFAULT_MEETING_OPTION}</span>
                        </label>

                        {filteredOferentes.length === 0 ? (
                          <div className="py-4 text-center text-[0.8125rem] text-[#0B1F3A]/55">
                            <p>
                              No se encontraron empresas oferentes para esa
                              combinación de filtros.
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                updateField('rubrosInteres', []);
                                setOferenteSearch('');
                              }}
                              className="mt-2 cursor-pointer font-semibold text-[#0082C8] hover:text-[#0B1F3A]"
                            >
                              Mostrar todas las empresas
                            </button>
                          </div>
                        ) : (
                          filteredOferentes.map((company) => {
                            const checked =
                              form.oferentesSeleccionados.includes(
                                company.empresa,
                              );
                            const rubrosLabel = company.categories.join(' · ');

                            return (
                              <label
                                key={company.id}
                                className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-md border px-3 py-2 text-[0.84375rem] transition-colors ${
                                  checked
                                    ? 'border-[#0082C8] bg-[#0082C8]/8 font-semibold text-[#0B1F3A]'
                                    : 'border-[#0B1F3A]/12 bg-white text-[#0B1F3A]/82 hover:bg-[#F6F8FA]'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    toggleMultiValue(
                                      'oferentesSeleccionados',
                                      company.empresa,
                                    )
                                  }
                                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#0082C8]"
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="block leading-snug">
                                    {company.empresa}
                                  </span>
                                  {rubrosLabel && (
                                    <span className="mt-0.5 block text-[0.75rem] font-normal text-[#0B1F3A]/55">
                                      {rubrosLabel}
                                    </span>
                                  )}
                                </span>
                              </label>
                            );
                          })
                        )}
                      </div>

                      {errors.oferentesSeleccionados && (
                        <p className="mt-1.5 text-[0.78125rem] font-medium text-red-700">
                          {errors.oferentesSeleccionados}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-necesidades"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Necesidades o proyectos de inversión *
                      </label>
                      <textarea
                        id="dem-necesidades"
                        rows={3}
                        value={form.necesidadesProyectos}
                        onChange={(e) =>
                          updateField('necesidadesProyectos', e.target.value)
                        }
                        aria-invalid={Boolean(errors.necesidadesProyectos)}
                        placeholder="Detallá equipamiento, tecnología, servicios o mejoras productivas que tu empresa evalúa incorporar."
                        className={`${INPUT_BASE} resize-y ${
                          errors.necesidadesProyectos
                            ? 'border-red-500'
                            : 'border-[#0B1F3A]/18'
                        }`}
                      />
                      {errors.necesidadesProyectos && (
                        <p className="mt-1 text-[0.78125rem] font-medium text-red-700">
                          {errors.necesidadesProyectos}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="dem-observaciones"
                        className="block text-[0.84375rem] font-semibold text-[#0B1F3A]"
                      >
                        Observaciones adicionales (opcional)
                      </label>
                      <textarea
                        id="dem-observaciones"
                        rows={2}
                        value={form.observaciones}
                        onChange={(e) =>
                          updateField('observaciones', e.target.value)
                        }
                        placeholder="Preferencias horarias o comentarios adicionales para la coordinación de tu agenda."
                        className={`${INPUT_BASE} resize-y border-[#0B1F3A]/18`}
                      />
                    </div>
                  </fieldset>

                  {/* Autorización obligatoria */}
                  <div className="border-t border-[#0B1F3A]/10 pt-5">
                    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#0B1F3A]/12 bg-[#F6F8FA] p-4">
                      <input
                        type="checkbox"
                        checked={form.autorizacionCompartirDatos}
                        onChange={(e) =>
                          updateField(
                            'autorizacionCompartirDatos',
                            e.target.checked,
                          )
                        }
                        aria-invalid={Boolean(
                          errors.autorizacionCompartirDatos,
                        )}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0082C8]"
                      />
                      <span className="text-[0.84375rem] leading-[1.55] text-[#0B1F3A]/85">
                        Autorizo a la organización de MILKWORKING 2027 a
                        compartir los datos de contacto y perfil de mi empresa
                        con las empresas oferentes seleccionadas para coordinar
                        la agenda de reuniones. *
                      </span>
                    </label>
                    {errors.autorizacionCompartirDatos && (
                      <p className="mt-1.5 text-[0.78125rem] font-medium text-red-700">
                        {errors.autorizacionCompartirDatos}
                      </p>
                    )}
                  </div>
                </>
              )}
            </form>
          )}
        </div>

        {/* Pie fijo con navegación entre etapas y envío final */}
        {!submitted && (
          <div className="flex flex-col-reverse gap-3 border-t border-[#0B1F3A]/10 bg-[#F6F8FA] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-2.5">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#0B1F3A]/18 bg-white px-4 py-2.5 text-[0.8125rem] font-semibold text-[#0B1F3A] transition-colors hover:bg-[#0B1F3A]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] sm:flex-initial"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Anterior</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#0B1F3A]/15 bg-white px-4 py-2.5 text-[0.8125rem] font-semibold text-[#0B1F3A]/75 transition-colors hover:bg-[#0B1F3A]/5 hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8] sm:flex-initial"
              >
                Cancelar
              </button>
            </div>

            {currentStep < 3 ? (
              <button
                key="btn-next-step"
                type="button"
                onClick={handleNextStep}
                className="group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0082C8] px-6 py-2.5 text-[0.8125rem] font-bold tracking-[0.05em] text-white transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_10px_24px_rgba(14,165,233,0.32)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
              >
                <span>Siguiente</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <button
                key="btn-submit-form"
                type="submit"
                form="form-demandantes"
                disabled={isSubmitting}
                className="group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#0082C8] px-6 py-2.5 text-[0.8125rem] font-bold tracking-[0.05em] text-white transition-[background-color,transform,box-shadow,opacity] duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:shadow-[0_10px_24px_rgba(14,165,233,0.32)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:bg-[#0082C8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0082C8]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar formulario</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
