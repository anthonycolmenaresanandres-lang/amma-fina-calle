"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { restaurantCampaign, type MeasurementMode } from "@/lib/restaurant-ads/campaign";
import styles from "./landing.module.css";

// Package inquiries use the existing public intake. Only report receipt when
// the endpoint confirms persistence or email delivery, not HTTP success alone.

type SubmitStatus = "idle" | "loading" | "success" | "error";

const formCopy = {
  en: {
    business: "Restaurant name",
    businessPlaceholder: "e.g. Ocean View Cantina…",
    name: "Your name",
    optional: "(optional)",
    contact: "Email or phone",
    contactPlaceholder: "Email or phone for your reply…",
    note: "Anything we should know",
    notePlaceholder: "Your current menu link or what you need…",
    submit: "Request the plan in writing",
    sending: "Sending…",
    progress: "Sending your inquiry…",
    local: "Optional. Let Fina Calle save which campaign brought you here with your inquiry. We won’t share this information with OpenAI.",
    measure: "Optional. Let Fina Calle record the ad source and share the ad click ID, page and request time with OpenAI to measure this ad. Your form answers stay private.",
    privacy: "We use these details to review your inquiry and reply. This form does not start a subscription or authorize payment.",
    success: "Your restaurant-plan inquiry was received. We will use your contact details to reply about the scope. No subscription or charge has started.",
    error: "We could not confirm receipt. Your details are still here. Check your restaurant name and contact details, then retry, or",
    email: "email Fina Calle",
    noScript: "JavaScript is needed to send this form. You can",
    noScriptEnd: " to request a restaurant plan instead.",
  },
  es: {
    business: "Nombre del restaurante",
    businessPlaceholder: "Ej. Cafetería del Mar…",
    name: "Tu nombre",
    optional: "(opcional)",
    contact: "Correo electrónico o teléfono",
    contactPlaceholder: "Tu correo o teléfono…",
    note: "¿Qué necesitas?",
    notePlaceholder: "Comparte el enlace a tu menú actual o cuéntanos qué necesitas…",
    submit: "Solicitar una propuesta por escrito",
    sending: "Enviando…",
    progress: "Estamos enviando tu solicitud…",
    local: "Opcional. Permito que Fina Calle guarde junto con mi solicitud qué campaña me trajo aquí. No se compartirá esta información con OpenAI.",
    measure: "Opcional. Permito que Fina Calle registre el origen del anuncio y comparta con OpenAI el identificador del clic, la página y la hora de la solicitud para medir el anuncio. No se compartirán mis respuestas con OpenAI.",
    privacy: "Usaremos estos datos para revisar tu solicitud y responderte. Enviar este formulario no inicia una suscripción ni autoriza ningún cobro.",
    success: "Recibimos tu solicitud. Te contactaremos para revisar los detalles del plan. No se ha iniciado ninguna suscripción ni se ha realizado ningún cobro.",
    error: "No pudimos confirmar la recepción. Tus datos siguen en el formulario. Revisa el nombre del restaurante y tus datos de contacto. Vuelve a intentarlo o",
    email: "escríbenos por correo",
    noScript: "Para enviar este formulario necesitas activar JavaScript. Si lo prefieres,",
    noScriptEnd: " para solicitar la propuesta.",
  },
};

const subscribeToHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function paidQuery(mode: MeasurementMode) {
  if (mode === "off") return "";
  try {
    if (window.top !== window.self || navigator.doNotTrack === "1" ||
        (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl ||
        /(?:^|;\s*)traffic_internal=1(?:;|$)/.test(document.cookie) ||
        sessionStorage.getItem("traffic-qa") === "1" || sessionStorage.getItem("traffic-internal") === "1") return "";
    const campaign = restaurantCampaign(new URLSearchParams(window.location.search));
    if (mode === "local") campaign?.delete("oppref");
    return campaign?.toString() ?? "";
  } catch {
    return "";
  }
}

export function OfferLanguageLink({ href, lang, measureAds, children }: {
  href: string; lang: "en" | "es"; measureAds: MeasurementMode; children: React.ReactNode;
}) {
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const query = hydrated ? paidQuery(measureAds) : "";
  return (
    <Link className={styles.language} href={query ? href + "?" + query : href}
      prefetch={query ? false : undefined} lang={lang} hrefLang={lang === "en" ? "en-US" : "es-US"}>
      {children}
    </Link>
  );
}

export default function LeadForm({ locale = "en", measureAds = "off" }: {
  locale?: "en" | "es"; measureAds?: MeasurementMode;
}): React.JSX.Element {
  const copy = formCopy[locale];
  const isHydrated = useSyncExternalStore(subscribeToHydration, getClientSnapshot, getServerSnapshot);
  const [business, setBusiness] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const feedbackRef = useRef<HTMLParagraphElement>(null);
  const inFlight = useRef(false);

  useEffect(() => {
    if (status === "error" || status === "success") feedbackRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isHydrated || inFlight.current) return;
    if (!business.trim() || !contact.trim()) {
      setStatus("error");
      return;
    }
    inFlight.current = true;
    setStatus("loading");

    const formData = new FormData();
    formData.set("businessName", business.trim());
    formData.set("contactName", name.trim() || "Not provided");
    formData.set("contactInfo", contact.trim());
    // Must be one of the intake endpoint's allowed types (see
    // app/api/customer-requests/route.ts) — anything else is rejected with a
    // 400 and the lead is lost. The ad-campaign context lives in the message
    // body and sourcePage instead.
    formData.set("requestType", "Question for AMMA");
    formData.set("priority", "Normal");
    formData.set(
      "message",
      [
        "Restaurant package inquiry — request a written plan starting at $199/month per location",
        `Restaurant: ${business.trim()}`,
        `Contact: ${contact.trim()}`,
        "",
        note.trim() || "(no note)",
      ].join("\n"),
    );
    formData.set("sourcePage", "for-restaurants package inquiry");
    const attribution = event.currentTarget.querySelector("#lead-measure:checked") ? paidQuery(measureAds) : "";
    if (attribution) formData.set("measureAd", measureAds);
    formData.set("company", "");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/customer-requests", {
        method: "POST",
        body: formData,
        // Only the opted-in request carries the allowlisted campaign parameters.
        referrer: attribution ? window.location.origin + window.location.pathname + "?" + attribution : "",
        referrerPolicy: "same-origin",
        signal: controller.signal,
      });
      const receipt: unknown = await response.json();
      if (
        !response.ok ||
        typeof receipt !== "object" ||
        receipt === null ||
        !("ok" in receipt) ||
        receipt.ok !== true ||
        !(("persistenceActive" in receipt && receipt.persistenceActive === true) ||
          ("emailActive" in receipt && receipt.emailActive === true))
      ) {
        setStatus("error");
        return;
      }
      setStatus("success");
      setBusiness("");
      setName("");
      setContact("");
      setNote("");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeoutId);
      inFlight.current = false;
    }
  }

  if (status === "success") {
    return (
      <p lang={locale} ref={feedbackRef} className={styles.success} role="status" tabIndex={-1}>
        {copy.success}
      </p>
    );
  }

  return (
    <form lang={locale} className={styles.form} onSubmit={onSubmit} aria-busy={status === "loading"}>
      <noscript>
        <p className={styles.formNote}>
          {copy.noScript}{" "}
          <a className={styles.proofLink} href="mailto:Ammaventuresvb@gmail.com">{copy.email}</a>{copy.noScriptEnd}
        </p>
      </noscript>
      <fieldset disabled={!isHydrated || status === "loading"}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="lead-business">{copy.business}</label>
        <input
          id="lead-business"
          name="businessName"
          className={styles.input}
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          required
          maxLength={200}
          disabled={status === "loading"}
          autoComplete="organization"
          placeholder={copy.businessPlaceholder}
        />
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="lead-name">
            {copy.name} <span className={styles.optional}>{copy.optional}</span>
          </label>
          <input
            id="lead-name"
            name="contactName"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={200}
            disabled={status === "loading"}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="lead-contact">{copy.contact}</label>
          <input
            id="lead-contact"
            name="contactInfo"
            type="text"
            className={styles.input}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            autoComplete="email"
            spellCheck={false}
            maxLength={300}
            disabled={status === "loading"}
            placeholder={copy.contactPlaceholder}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="lead-note">
          {copy.note} <span className={styles.optional}>{copy.optional}</span>
        </label>
        <textarea
          id="lead-note"
          name="message"
          className={styles.input}
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={3000}
          disabled={status === "loading"}
          placeholder={copy.notePlaceholder}
        />
      </div>

      {status === "error" ? (
        <p ref={feedbackRef} className={styles.error} role="alert" tabIndex={-1}>
          {copy.error}{" "}
          <a className={styles.proofLink} href="mailto:Ammaventuresvb@gmail.com">{copy.email}</a>.
        </p>
      ) : null}

      {isHydrated && paidQuery(measureAds) ? (
        <label className={styles.measure} htmlFor="lead-measure">
          <input type="checkbox" id="lead-measure" name="measureAd" autoComplete="off" />
          <span>{measureAds === "local" ? copy.local : copy.measure}</span>
        </label>
      ) : null}
      <button className={styles.submit} type="submit" disabled={status === "loading"}>
        {status === "loading" ? copy.sending : copy.submit}
      </button>
      <p className={styles.formNote} role="status">{status === "loading" ? copy.progress : ""}</p>
      <p className={styles.formNote}>{copy.privacy}</p>
      </fieldset>
    </form>
  );
}
