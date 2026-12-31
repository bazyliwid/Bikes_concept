import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Minus } from 'lucide-react';
import { tripData } from '../data/trip';

interface BookingFormState {
  fullName: string;
  email: string;
  phone: string;
  participants: number;
  transport: 'own' | 'bus';
  bikeType: string;
  notes: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  consent?: string;
}

const initialFormState: BookingFormState = {
  fullName: '',
  email: '',
  phone: '',
  participants: 1,
  transport: 'own',
  bikeType: 'Gravel',
  notes: '',
  consent: false,
};

const bikeOptions = [
  'Gravel',
  'MTB (górski)',
  'Trekking',
  'E-bike (z wyjmowaną baterią)',
  'Chcę wypożyczyć rower',
];

export function BookingSection() {
  const [form, setForm] = useState<BookingFormState>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<BookingFormState | null>(null);

  const unitPrice =
    tripData.pricePln + (form.transport === 'bus' ? tripData.optionalBusPln : 0);
  const totalPrice = unitPrice * form.participants;

  const validate = (values: BookingFormState): FormErrors => {
    const next: FormErrors = {};
    if (values.fullName.trim().length < 3) {
      next.fullName = 'Podaj imię i nazwisko (minimum 3 znaki).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Podaj poprawny adres e-mail.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      next.phone = 'Podaj numer telefonu (minimum 9 cyfr).';
    }
    if (!values.consent) {
      next.consent = 'Zaznacz zgodę na kontakt w sprawie zgłoszenia.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedData({ ...form });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm(initialFormState);
    setErrors({});
  };

  return (
    <section
      id="rezerwacja"
      className="gg-section scroll-mt-[84px] bg-white sm:scroll-mt-[96px] lg:scroll-mt-[106px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        {/* Go Girl–aligned header: ZAREZERWUJ + TY JEŹDZISZ NA ROWERZE – MY OGARNIAMY CAŁĄ RESZTĘ */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="gg-display-title text-[3.5rem] text-ink sm:text-[4.8rem]">
            Zarezerwuj miejsce
          </h2>
          <p className="mt-2 font-editorial text-[18px] font-normal tracking-[0.05em] text-ink-muted uppercase sm:text-[20px]">
            Ty jeździsz na rowerze – my ogarniamy całą resztę
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT COLUMN: Go Girl–style Price Table + Complete Via Verde Conditions */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden border-2 border-ink bg-white">
              {/* Go Girl diagonal corner ribbon (.elementor-ribbon-inner) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-9 -right-12 w-56 rotate-45 bg-lilac-section py-1.5 text-center font-ui text-[11px] font-semibold tracking-[0.08em] text-ink uppercase"
              >
                {tripData.availabilityLabel}
              </div>

              <div className="border-b border-hairline px-6 pt-9 pb-8 text-center sm:px-8">
                <p className="font-ui text-[13px] font-semibold tracking-[0.14em] text-plum-dark uppercase">
                  {tripData.dateRange}
                </p>

                <div className="mt-4 flex items-start justify-center gap-1.5">
                  <span className="font-hero text-[3.6rem] leading-none font-black tracking-tight text-ink sm:text-[4.3rem]">
                    {tripData.pricePln.toLocaleString('pl-PL')}
                  </span>
                  <span className="mt-1 font-display text-3xl text-ink">zł</span>
                </div>

                <p className="mt-2 font-display text-[22px] tracking-[0.06em] text-ink-soft uppercase">
                  {tripData.durationSummary}
                </p>
                <p className="mt-1.5 text-balance font-editorial text-[14px] font-normal text-ink-muted">
                  <span className="whitespace-nowrap">
                    Opcjonalny bus z&nbsp;Warszawy: +{tripData.optionalBusPln}&nbsp;zł
                  </span>
                  <span className="mx-1.5">•</span>
                  <span className="whitespace-nowrap">Grupa {tripData.groupSize}</span>
                </p>
              </div>

              {/* Cena obejmuje */}
              <div className="px-6 py-7 sm:px-8">
                <h3 className="font-hero text-[18px] font-extrabold tracking-[0.04em] text-ink uppercase">
                  Cena wycieczki obejmuje
                </h3>
                <ul className="mt-4 divide-y divide-hairline font-editorial text-[15px] leading-relaxed font-normal text-ink-soft">
                  {tripData.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-3">
                      <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-plum-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Cena NIE obejmuje */}
                <h3 className="mt-8 border-t border-hairline pt-7 font-hero text-[18px] font-extrabold tracking-[0.04em] text-ink uppercase">
                  Cena nie obejmuje
                </h3>
                <ul className="mt-4 space-y-2.5 font-editorial text-[15px] leading-relaxed font-normal text-ink-soft">
                  {tripData.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Minus className="mt-1 h-4.5 w-4.5 shrink-0 text-ink-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Polish Reservation / Inquiry Form */}
          <div className="min-w-0 border border-hairline bg-lilac-tint/55 p-6 sm:p-9 lg:col-span-7 lg:p-10">
            {submittedData ? (
              <div className="py-6 text-left">
                <div className="inline-flex h-12 w-12 items-center justify-center bg-lilac-section text-plum-dark">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-hero text-3xl font-extrabold text-ink uppercase">
                  Dziękujemy za zgłoszenie!
                </h3>
                <p className="mt-3 font-editorial text-[16px] leading-relaxed font-normal text-ink-soft">
                  Twoje wstępne zapytanie na wyprawę{' '}
                  <strong className="font-semibold text-ink">{tripData.title}</strong> ({tripData.dateRange})
                  zostało zapisane w formularzu demonstracyjnym. Poniżej podsumowanie wybranych opcji:
                </p>

                <dl className="mt-6 divide-y divide-hairline border-y border-hairline font-editorial text-[15px]">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-muted">Uczestnik</dt>
                    <dd className="text-right font-medium text-ink">{submittedData.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-muted">Kontakt</dt>
                    <dd className="text-right font-medium text-ink">
                      {submittedData.email} • {submittedData.phone}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-muted">Liczba miejsc / rower</dt>
                    <dd className="text-right font-medium text-ink">
                      {submittedData.participants} os. • {submittedData.bikeType}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-ink-muted">Transport</dt>
                    <dd className="text-right font-medium text-ink">
                      {submittedData.transport === 'bus'
                        ? `Bus z Warszawy (+${tripData.optionalBusPln} zł / os.)`
                        : 'Dojazd własny'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-semibold text-ink">Szacunkowy koszt całkowity</dt>
                    <dd className="text-right font-hero text-xl font-extrabold text-plum-dark">
                      {(
                        (tripData.pricePln +
                          (submittedData.transport === 'bus' ? tripData.optionalBusPln : 0)) *
                        submittedData.participants
                      ).toLocaleString('pl-PL')}{' '}
                      zł
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 bg-ink px-7 py-3.5 font-hero text-[15px] font-extrabold tracking-[0.08em] text-white uppercase transition-colors hover:bg-plum-dark"
                >
                  Wyślij kolejne zapytanie
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-hairline pb-5">
                  <h3 className="font-hero text-2xl font-extrabold text-ink uppercase sm:text-[28px]">
                    Formularz zgłoszeniowy
                  </h3>
                  <p className="mt-1 font-editorial text-[15px] font-normal text-ink-soft">
                    Wypełnij krótkie zgłoszenie — potwierdzimy dostępność miejsc i prześlemy
                    szczegóły organizacyjne.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-name"
                      className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                    >
                      Imię i nazwisko *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="np. Anna Kowalska"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink placeholder:text-ink-muted/70 focus:border-plum-dark focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 font-ui text-[13px] font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                    >
                      Adres e-mail *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="anna@przyklad.pl"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink placeholder:text-ink-muted/70 focus:border-plum-dark focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-ui text-[13px] font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                    >
                      Telefon kontaktowy *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+48 500 000 000"
                      aria-invalid={Boolean(errors.phone)}
                      className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink placeholder:text-ink-muted/70 focus:border-plum-dark focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 font-ui text-[13px] font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-participants"
                      className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                    >
                      Liczba osób
                    </label>
                    <select
                      id="booking-participants"
                      value={form.participants}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, participants: Number(e.target.value) }))
                      }
                      className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink focus:border-plum-dark focus:outline-none"
                    >
                      {[1, 2, 3, 4].map((count) => (
                        <option key={count} value={count}>
                          {count === 1 ? '1 osoba' : `${count} osoby`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-bike"
                      className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                    >
                      Rodzaj roweru
                    </label>
                    <select
                      id="booking-bike"
                      value={form.bikeType}
                      onChange={(e) => setForm((prev) => ({ ...prev, bikeType: e.target.value }))}
                      className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink focus:border-plum-dark focus:outline-none"
                    >
                      {bikeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Transport toggle */}
                <fieldset>
                  <legend className="font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase">
                    Opcja dojazdu
                  </legend>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                        form.transport === 'own'
                          ? 'border-ink bg-ink text-white'
                          : 'border-ink/25 bg-white text-ink hover:border-ink'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-editorial text-[15px]">
                        <input
                          type="radio"
                          name="transport"
                          value="own"
                          checked={form.transport === 'own'}
                          onChange={() => setForm((prev) => ({ ...prev, transport: 'own' }))}
                          className="sr-only"
                        />
                        Dojazd własny
                      </span>
                      <span className="font-ui text-[13px] font-semibold">0&nbsp;zł</span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition-colors ${
                        form.transport === 'bus'
                          ? 'border-ink bg-ink text-white'
                          : 'border-ink/25 bg-white text-ink hover:border-ink'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-editorial text-[15px]">
                        <input
                          type="radio"
                          name="transport"
                          value="bus"
                          checked={form.transport === 'bus'}
                          onChange={() => setForm((prev) => ({ ...prev, transport: 'bus' }))}
                          className="sr-only"
                        />
                        Bus z Warszawy
                      </span>
                      <span className="font-ui text-[13px] font-semibold">
                        +{tripData.optionalBusPln}&nbsp;zł / os.
                      </span>
                    </label>
                  </div>
                </fieldset>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block font-ui text-[13px] font-semibold tracking-[0.08em] text-ink uppercase"
                  >
                    Dodatkowe uwagi (opcjonalnie)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Np. preferencje żywieniowe, pokój 1-osobowy, pytania o transport roweru..."
                    className="mt-2 w-full border border-ink/25 bg-white px-4 py-3 font-editorial text-[16px] text-ink placeholder:text-ink-muted/70 focus:border-plum-dark focus:outline-none"
                  />
                </div>

                {/* Consent checkbox */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3 font-editorial text-[14px] leading-relaxed font-normal text-ink-soft">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, consent: e.target.checked }));
                        if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-plum-dark"
                    />
                    <span>
                      Wyrażam zgodę na kontakt w sprawie rezerwacji miejsc i organizacji wyprawy
                      Beskidy &amp; Velo Soła (31.07 – 07.08.2027). *
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 font-ui text-[13px] font-medium text-red-700">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Live Total + Sharp Go Girl CTA Button */}
                <div className="flex flex-col justify-between gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-ui text-[12px] font-semibold tracking-[0.1em] text-ink-muted uppercase">
                      Szacunkowa suma ({form.participants}{' '}
                      {form.participants === 1 ? 'osoba' : 'osoby'})
                    </p>
                    <p className="font-hero text-[32px] leading-tight font-black text-ink">
                      {totalPrice.toLocaleString('pl-PL')}&nbsp;zł
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-ink px-9 py-4 font-hero text-[15px] font-extrabold tracking-[0.08em] text-white uppercase transition-colors hover:bg-plum-dark sm:w-auto"
                  >
                    Zapisz się i jedź z nami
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
