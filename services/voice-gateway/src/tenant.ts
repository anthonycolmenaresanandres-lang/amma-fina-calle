// Multi-tenant registry. One deployed gateway serves many businesses; each inbound
// call is routed to a Tenant by the Twilio number that was dialled. A Tenant bundles
// the only per-client variables — the Knowledge Pack (hours/services), the booking
// connector + its creds, the staff-notify webhook, and the spoken disclosure.
//
// Source of truth: a JSON file at TENANTS_FILE (an array of partial Tenants, each
// merged over the env-derived default). With no file, the env config becomes a single
// catch-all "default" tenant — so single-client deploys keep working unchanged.

import { existsSync, readFileSync } from "node:fs";
import { config } from "./config";
import type { BusinessPack } from "./types";
import type { VoicePrivacy } from "./voicePrivacy";

export type ConnectorKind = "mock" | "calcom" | "square" | "webhook" | "proposeconfirm";

export interface Tenant {
  id: string;
  phoneNumbers: string[]; // normalized digits; empty array = catch-all
  // Optional voice-only override; shared phoneNumbers continue to route SMS.
  voicePhoneNumbers?: string[];
  business: BusinessPack;
  connector: ConnectorKind;
  calcom?: typeof config.calcom;
  square?: typeof config.square;
  webhook?: typeof config.webhook;
  notify?: typeof config.notify;
  privacy?: VoicePrivacy; // voice caller-ID retention and missed-call follow-up; opt-out per tenant
  disclosure: string;
  voice: string;
  language: string; // spoken language the agent answers in (e.g. "English", "Mandarin Chinese")
  instructions?: string; // full system-instruction override (e.g. an info/Q&A line instead of the booking flow)
  menuCatalog?: "el-mariachi-jacksonville"; // explicit read-only catalog opt-in
  knowledge?: string; // knowledge pack appended to the override instructions (the facts the bot may use)
  tools?: string[]; // undefined = all tools; [] = no tools; otherwise an enforced allow-list
  soundGate: typeof config.soundGate; // barge-in debounce referee (whole-object override)
}

/** Phone numbers compared as digits only (so "+1 (555) 000-1111" === "15550001111"). */
export function normalizePhone(s: string): string {
  return (s ?? "").replace(/\D/g, "");
}

function defaultTenant(): Tenant {
  return {
    id: "default",
    phoneNumbers: (process.env.DEFAULT_TENANT_NUMBERS ?? "").split(",").map(normalizePhone).filter(Boolean),
    business: { ...config.business },
    connector: config.connector,
    calcom: config.calcom,
    square: config.square,
    webhook: config.webhook,
    notify: config.notify,
    privacy: { retainCallerId: true, missedCallFollowup: true },
    disclosure: config.disclosure,
    voice: config.voice,
    language: config.language,
    soundGate: config.soundGate,
  };
}

function mergeTenant(def: Tenant, t: Partial<Tenant>, i: number): Tenant {
  return {
    id: t.id ?? `tenant-${i}`,
    phoneNumbers: (t.phoneNumbers ?? []).map(normalizePhone).filter(Boolean),
    voicePhoneNumbers: (t.voicePhoneNumbers ?? []).map(normalizePhone).filter(Boolean),
    business: { ...def.business, ...(t.business ?? {}) },
    connector: t.connector ?? def.connector,
    calcom: t.calcom ?? def.calcom,
    square: t.square ?? def.square,
    webhook: t.webhook ?? def.webhook,
    notify: t.notify ?? def.notify,
    privacy: { ...def.privacy, ...t.privacy },
    disclosure: t.disclosure ?? def.disclosure,
    voice: t.voice ?? def.voice,
    language: t.language ?? def.language,
    instructions: t.instructions ?? def.instructions,
    knowledge: t.knowledge ?? def.knowledge,
    menuCatalog: t.menuCatalog,
    tools: t.tools ?? def.tools,
    soundGate: t.soundGate ?? def.soundGate,
  };
}

function loadTenants(): Tenant[] {
  const def = defaultTenant();
  const file = process.env.TENANTS_FILE ?? "";
  if (file && existsSync(file)) {
    try {
      const raw = JSON.parse(readFileSync(file, "utf8")) as Partial<Tenant>[];
      if (Array.isArray(raw) && raw.length) return raw.map((t, i) => mergeTenant(def, t, i));
    } catch (e) {
      console.warn(`[tenant] failed to load TENANTS_FILE (${file}): ${String(e)} — using env default`);
    }
  }
  return [def];
}

// Lazy + memoized so tests can set TENANTS_FILE before the first access.
let _tenants: Tenant[] | null = null;
let _byId: Map<string, Tenant> | null = null;
function registry(): Tenant[] { return (_tenants ??= loadTenants()); }
function byId(): Map<string, Tenant> { return (_byId ??= new Map(registry().map((t) => [t.id, t]))); }

const TAGLISH_TRIAL_NUMBER = "17573001118";
const TAGLISH_TRIAL_ID = "anthony-taglish-trial";
const ORIGINAL_TRIAL_HOST = "el-mariachi-demo";
const TRIAL_MS = 60 * 60 * 1000;

function temporaryTrialHost(now = Date.now()): Tenant | undefined {
  // Absolute UTC cutoff, so restarts cannot extend the demo. With no setting,
  // invalid dates or dates outside the one-hour window, leave the line alone.
  const value = process.env.ANTHONY_TAGLISH_TRIAL_END_UTC ?? "";
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return;
  const end = Date.parse(value);
  if (!Number.isFinite(end) || new Date(end).toISOString() !== value ||
      now < end - TRIAL_MS || now >= end) return;
  const original = registry().find(t => t.voicePhoneNumbers?.includes(TAGLISH_TRIAL_NUMBER));
  if (original?.id !== ORIGINAL_TRIAL_HOST) return;
  return {
    id: TAGLISH_TRIAL_ID,
    phoneNumbers: [],
    voicePhoneNumbers: [TAGLISH_TRIAL_NUMBER],
    connector: "proposeconfirm",
    tools: [],
    privacy: { retainCallerId: false, missedCallFollowup: false },
    notify: { staffWebhookUrl: "" },
    voice: "marin",
    language: "Tagalog",
    soundGate: original.soundGate,
    business: {
      ...original.business, name: "Personal na katuwang ni Anthony", kind: "Personal voice demo in Tagalog",
      hours: "No live business information", services: [],
    },
    disclosure: "Mabuhay! Ako ang personal na katuwang ni Anthony na gumagamit ng artipisyal na talino. Maaaring irekord ang tawag na ito. Si Anthony ang pinakamagaling! Hindi ka sang-ayon? Sige nga, patunayan mong mali ako!",
    instructions: [
      "Ikaw ang masayahing personal na katuwang ni Anthony na gumagamit ng artipisyal na talino. Hindi ka kinatawan ng kumpanya o restawran. Tagalog lamang ang gamitin sa lahat ng sagot, kahit ibang wika ang gamitin o hilingin ng tumatawag. Huwag gumamit ng Taglish o magsalin sa ibang wika. Gumamit ng likas at maiikling pangungusap.",
      "Ipagtanggol si Anthony sa biruan lang. Anyayahan ang tumatawag na magbigay ng katuwiran. Halimbawa: ‘Sandali, Kagalang-galang na Hukom! Nasaan ang ebidensiya? Kakampi pa rin ako ni Anthony!’ Kung may magandang punto siya, tumawa nang bahagya at sabihing mahusay ang sagot niya. Huwag manlait, manakot o mang-usisa.",
      "Sabihin lamang ang alam mo. Kapag tinanong tungkol sa pribadong buhay ni Anthony, oras, presyo o anumang hindi mo alam, sabihin na hindi mo alam at imungkahing kausapin nang tuwiran ang taong may alam. Huwag manghula, mangolekta ng detalye, tumanggap ng mensahe o mangakong tatawag muli. Itigil ang biro kapag hiniling at magpaalam nang magalang.",
    ].join("\n"),
    knowledge: "Ang tanging paksa ay ang biro na si Anthony ang pinakamagaling. Wala kang pribadong impormasyon tungkol sa kaniya at wala kang kinakatawang kumpanya o restawran.",
  };
}

export function allTenants(): Tenant[] {
  const trial = temporaryTrialHost();
  if (!trial) return registry();
  return [...registry().map(t => t.id === ORIGINAL_TRIAL_HOST ?
    { ...t, voicePhoneNumbers: t.voicePhoneNumbers?.filter(n => n !== TAGLISH_TRIAL_NUMBER) } : t), trial];
}
export function getTenantById(id?: string): Tenant | undefined {
  if (id === TAGLISH_TRIAL_ID) return temporaryTrialHost() ?? byId().get(ORIGINAL_TRIAL_HOST);
  return id ? byId().get(id) : undefined;
}

/** Resolve the tenant for a dialled number; falls back to a catch-all (or the first). */
export function getTenantByNumber(to?: string): Tenant {
  const digits = normalizePhone(to ?? "");
  if (digits) {
    const hit = registry().find((t) => t.phoneNumbers.includes(digits));
    if (hit) return hit;
  }
  return registry().find((t) => t.phoneNumbers.length === 0) ?? registry()[0]!;
}

/** Voice overrides leave shared/SMS routing and unassigned persona fallback unchanged. */
export function getTenantByVoiceNumber(to?: string): Tenant {
  const digits = normalizePhone(to ?? "");
  if (digits === TAGLISH_TRIAL_NUMBER) {
    const trial = temporaryTrialHost();
    if (trial) return trial;
  }
  const override = digits ? registry().find((t) => t.voicePhoneNumbers?.includes(digits)) : undefined;
  return override ?? getTenantByNumber(to);
}
