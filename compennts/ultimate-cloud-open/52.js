/* logica TEST
const CFG = {
  cart: {
    url: {
      base: "https://newcart.dslab.nuvolaitaliana.it/ws-carrello", // DEV - "https://carrello.digitalstore.tim.it/ws-carrello" PROD
      back: "https://back.url", // DEV - "https://digitalstore.tim.it/back-up-e-cloud/server-e-cloud/tim-virtual-server" PROD
    },
  },
  valuta: "€",
  default: "XS",

  ui: {
    sticky: { setup: "if_gt_zero", recurrent: "always", overuse: "if_gt_zero" },
    recap: { setup: "if_gt_zero", recurrent: "always", overuse: "if_gt_zero" },
  },

  skus: {
    XS: {
      label: "TIM Cloud Open Source - XS",
      idProduct: 13328,
      idPeriod: 18260,
      prices: { setup: 0, recurrent: 13.99, overuse: 0 },
      card: { title: "Extra Small" },
      resources: {
        vcpu: {
          idResource: 42267,
          label: "vCPU",
          included: 1,
          max: 128,
          step: 1,
          unit: "",
          prices: { setup: 0, recurrent: 7, overuse: 0 },
          input: { type: "counter" },
          textField: "Potenza di calcolo per sostenere più processi.",
          placeholder: " ",
        },
        ram: {
          idResource: 42268,
          label: "RAM",
          included: 2,
          max: 256,
          step: 2,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 6, overuse: 0 },
          input: { type: "counter" },
          textField: "Più memoria per applicazioni rapide e reattive.",
          placeholder: "GB",
        },
        storage: {
          idResource: 42264,
          label: "STORAGE",
          included: 50,
          max: 2000,
          step: 10,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 0.7, overuse: 0 },
          input: { type: "counter" },
          textField: "Spazio per dati, applicazioni e backup.",
          placeholder: "GB",
        },
        backup: {
          idResource: 42265,
          label: "BACKUP STANDARD",
          included: 0,
          max: 12000,
          step: 10,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 0.9, overuse: 0 },
          input: { type: "counter" },
          textField: "Protezione dei dati con un sistema semplice e veloce.",
          placeholder: "GB",
        },
        redhat: {
          idResource: 42270,
          label: "S.O. RED HAT",
          included: 0,
          max: 16,
          step: 1,
          unit: "lic",
          prices: { setup: 0, recurrent: 33.1, overuse: 0 },
          warnPerVCpu: 4,
          input: { type: "counter" },
          textField:
            "Sistema operativo Linux stabile e sicuro, ideale per server e ambienti aziendali con gestione avanzata.",
          placeholder: " ",
        },
        windows: {
          idResource: 42266,
          label: "S.O. MICROSOFT WINDOWS",
          included: 0,
          max: 32,
          step: 1,
          unit: "lic",
          prices: { setup: 0, recurrent: 16.9, overuse: 0 },
          warnPerVCpu: 4,
          input: { type: "counter" },
          textField:
            "Sistema operativo versatile e intuitivo per PC e dispositivi grazie alla sua ampia compatibilità software.",
          placeholder: " ",
        },
        ip: {
          idResource: 42269,
          label: "INDIRIZZI IP",
          included: 0,
          max: 4,
          step: 1,
          unit: "",
          prices: { setup: 0, recurrent: 3.75, overuse: 0 },
          input: { type: "select" },
          textField: "Connessioni dedicate e sicure.",
          placeholder: "GB",
        },
      },
    },
    S: {
      label: "TIM Cloud Open Source - S",
      idProduct: 13329,
      idPeriod: 18261,
      prices: { setup: 0, recurrent: 26.5, overuse: 0 },
      resources: null,
      card: { title: "Small" },
    },
    M: {
      label: "TIM Cloud Open Source - M",
      idProduct: 13330,
      idPeriod: 18262,
      prices: { setup: 0, recurrent: 48.9, overuse: 0 },
      resources: null,
      card: { title: "Medium" },
    },
    L: {
      label: "TIM Cloud Open Source - L",
      idProduct: 13331,
      idPeriod: 18263,
      prices: { setup: 0, recurrent: 89.5, overuse: 0 },
      resources: null,
      card: { title: "Large" },
    },
    XL: {
      label: "TIM Cloud Open Source - XL",
      idProduct: 13332,
      idPeriod: 18264,
      prices: { setup: 0, recurrent: 124.9, overuse: 0 },
      resources: null,
      card: { title: "Extra Large" },
    },
  },
};

(function hydrateSkus() {
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const baseRes = CFG.skus.XS.resources;
  ["S", "M", "L", "XL"].forEach(
    (k) => (CFG.skus[k].resources = clone(baseRes))
  );

  CFG.skus.S.resources.vcpu.idResource = 42274;
  CFG.skus.S.resources.vcpu.included = 2;
  CFG.skus.S.resources.ram.idResource = 42273;
  CFG.skus.S.resources.ram.included = 4;
  CFG.skus.S.resources.storage.idResource = 42277;
  CFG.skus.S.resources.storage.included = 100;
  CFG.skus.S.resources.backup.idResource = 42276;
  CFG.skus.S.resources.windows.idResource = 42275;
  CFG.skus.S.resources.ip.idResource = 42272;
  CFG.skus.S.resources.ip.max = 4;
  CFG.skus.S.resources.redhat.idResource = 42271;

  CFG.skus.M.resources.vcpu.idResource = 42281;
  CFG.skus.M.resources.vcpu.included = 4;
  CFG.skus.M.resources.ram.idResource = 42282;
  CFG.skus.M.resources.ram.included = 8;
  CFG.skus.M.resources.storage.idResource = 42278;
  CFG.skus.M.resources.storage.included = 100;
  CFG.skus.M.resources.backup.idResource = 42279;
  CFG.skus.M.resources.windows.idResource = 42280;
  CFG.skus.M.resources.ip.idResource = 42283;
  CFG.skus.M.resources.ip.max = 4;
  CFG.skus.M.resources.redhat.idResource = 42284;

  CFG.skus.L.resources.vcpu.idResource = 42288;
  CFG.skus.L.resources.vcpu.included = 8;
  CFG.skus.L.resources.ram.idResource = 42287;
  CFG.skus.L.resources.ram.included = 16;
  CFG.skus.L.resources.storage.idResource = 42291;
  CFG.skus.L.resources.storage.included = 150;
  CFG.skus.L.resources.backup.idResource = 42290;
  CFG.skus.L.resources.windows.idResource = 42289;
  CFG.skus.L.resources.ip.idResource = 42286;
  CFG.skus.L.resources.ip.max = 4;
  CFG.skus.L.resources.redhat.idResource = 42285;

  CFG.skus.XL.resources.vcpu.idResource = 42295;
  CFG.skus.XL.resources.vcpu.included = 8;
  CFG.skus.XL.resources.ram.idResource = 42296;
  CFG.skus.XL.resources.ram.included = 32;
  CFG.skus.XL.resources.storage.idResource = 42292;
  CFG.skus.XL.resources.storage.included = 200;
  CFG.skus.XL.resources.backup.idResource = 42293;
  CFG.skus.XL.resources.windows.idResource = 42294;
  CFG.skus.XL.resources.ip.idResource = 42297;
  CFG.skus.XL.resources.ip.max = 8;
  CFG.skus.XL.resources.redhat.idResource = 42298;
})();

*/

/* LOGICA DI PRODUZIONE */
const CFG = {
  cart: {
    url: {
      base: "https://carrello.digitalstore.tim.it/ws-carrello",
      back: "https://timbusiness.tim.it/soluzioni-digitali/collaborazione-cloud/tim-cloud-open",
    },
  },
  valuta: "€",
  default: "XS",

  ui: {
    sticky: { setup: "if_gt_zero", recurrent: "always", overuse: "if_gt_zero" },
    recap: { setup: "if_gt_zero", recurrent: "always", overuse: "if_gt_zero" },
  },

  skus: {
    XS: {
      label: "TIM Cloud Open - XS",
      idProduct: 16950,
      idPeriod: 21226,
      prices: { setup: 0, recurrent: 13.99, overuse: 0 },
      card: { title: "Extra Small" },
      resources: {
        vcpu: {
          idResource: 79002,
          label: "vCPU",
          included: 1,
          max: 128,
          step: 1,
          unit: "",
          prices: { setup: 0, recurrent: 7, overuse: 0 },
          input: { type: "counter" },
          textField: "Potenza di calcolo per sostenere più processi.",
          placeholder: " ",
        },
        ram: {
          idResource: 78997,
          label: "RAM",
          included: 2,
          max: 256,
          step: 2,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 6, overuse: 0 },
          input: { type: "counter" },
          textField: "Più memoria per applicazioni rapide e reattive.",
          placeholder: "GB",
        },
        storage: {
          idResource: 78998,
          label: "STORAGE",
          included: 50,
          max: 2000,
          step: 10,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 0.7, overuse: 0 },
          input: { type: "counter" },
          textField: "Spazio per dati, applicazioni e backup.",
          placeholder: "GB",
        },
        backup: {
          idResource: 78999,
          label: "BACKUP STANDARD",
          included: 0,
          max: 12000,
          step: 10,
          unit: "GB",
          pricePer: "per_step",
          prices: { setup: 0, recurrent: 0.9, overuse: 0 },
          input: { type: "counter" },
          textField: "Protezione dei dati con un sistema semplice e veloce.",
          placeholder: "GB",
        },
        redhat: {
          idResource: 78995,
          label: "S.O. RED HAT",
          included: 0,
          max: 16,
          step: 1,
          unit: "lic",
          prices: { setup: 0, recurrent: 33.1, overuse: 0 },
          warnPerVCpu: 4,
          input: { type: "counter" },
          textField:
            " Sistema operativo Linux stabile e sicuro, ideale per server e ambienti aziendali con gestione avanzata (RHEL 9.7 e 10.1).",
          placeholder: " ",
        },
        windows: {
          idResource: 78996,
          label: "S.O. MICROSOFT WINDOWS",
          included: 0,
          max: 32,
          step: 1,
          unit: "lic",
          prices: { setup: 0, recurrent: 16.9, overuse: 0 },
          warnPerVCpu: 4,
          input: { type: "counter" },
          textField:
            " Sistema operativo versatile e intuitivo per PC e dispositivi grazie alla sua ampia compatibilità software, (Windows Server 2022 e 2025, acquistare una licenza ogni 4 vCPU).",
          placeholder: " ",
        },
        ip: {
          idResource: 79003,
          label: "INDIRIZZI IP",
          included: 0,
          max: 4,
          step: 1,
          unit: "",
          prices: { setup: 0, recurrent: 3.75, overuse: 0 },
          input: { type: "select" },
          textField: "Connessioni dedicate e sicure.",
          placeholder: "GB",
        },
      },
    },

    S: {
      label: "TIM Cloud Open - S",
      idProduct: 16951,
      idPeriod: 21227,
      prices: { setup: 0, recurrent: 26.5, overuse: 0 },
      resources: null,
      card: { title: "Small" },
    },

    M: {
      label: "TIM Cloud Open - M",
      idProduct: 16952,
      idPeriod: 21228,
      prices: { setup: 0, recurrent: 48.9, overuse: 0 },
      resources: null,
      card: { title: "Medium" },
    },

    L: {
      label: "TIM Cloud Open - L",
      idProduct: 16953,
      idPeriod: 21229,
      prices: { setup: 0, recurrent: 89.5, overuse: 0 },
      resources: null,
      card: { title: "Large" },
    },

    XL: {
      label: "TIM Cloud Open - XL",
      idProduct: 16954,
      idPeriod: 21230,
      prices: { setup: 0, recurrent: 124.9, overuse: 0 },
      resources: null,
      card: { title: "Extra Large" },
    },
  },
};

(function hydrateSkus() {
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const baseRes = CFG.skus.XS.resources;
  ["S", "M", "L", "XL"].forEach(
    (k) => (CFG.skus[k].resources = clone(baseRes))
  );

  // --- S (PROD) ---
  CFG.skus.S.resources.vcpu.idResource = 79009;
  CFG.skus.S.resources.vcpu.included = 2;

  CFG.skus.S.resources.ram.idResource = 79012;
  CFG.skus.S.resources.ram.included = 4;

  CFG.skus.S.resources.storage.idResource = 79011;
  CFG.skus.S.resources.storage.included = 100;

  CFG.skus.S.resources.backup.idResource = 79010;
  CFG.skus.S.resources.windows.idResource = 79008;

  CFG.skus.S.resources.ip.idResource = 79007;
  CFG.skus.S.resources.ip.max = 4;

  CFG.skus.S.resources.redhat.idResource = 79006;

  // --- M (PROD) ---
  CFG.skus.M.resources.vcpu.idResource = 79013;
  CFG.skus.M.resources.vcpu.included = 4;

  CFG.skus.M.resources.ram.idResource = 79014;
  CFG.skus.M.resources.ram.included = 8;

  CFG.skus.M.resources.storage.idResource = 79021;
  CFG.skus.M.resources.storage.included = 100;

  CFG.skus.M.resources.backup.idResource = 79020;
  CFG.skus.M.resources.windows.idResource = 79017;

  CFG.skus.M.resources.ip.idResource = 79016;
  CFG.skus.M.resources.ip.max = 4;

  CFG.skus.M.resources.redhat.idResource = 79015;

  // --- L (PROD) ---
  CFG.skus.L.resources.vcpu.idResource = 79025;
  CFG.skus.L.resources.vcpu.included = 8;

  CFG.skus.L.resources.ram.idResource = 79030;
  CFG.skus.L.resources.ram.included = 16;

  CFG.skus.L.resources.storage.idResource = 79029;
  CFG.skus.L.resources.storage.included = 150;

  CFG.skus.L.resources.backup.idResource = 79028;
  CFG.skus.L.resources.windows.idResource = 79024;

  CFG.skus.L.resources.ip.idResource = 79023;
  CFG.skus.L.resources.ip.max = 4;

  CFG.skus.L.resources.redhat.idResource = 79022;

  // --- XL (PROD) ---
  CFG.skus.XL.resources.vcpu.idResource = 79034;
  CFG.skus.XL.resources.vcpu.included = 8;

  CFG.skus.XL.resources.ram.idResource = 79039;
  CFG.skus.XL.resources.ram.included = 32;

  CFG.skus.XL.resources.storage.idResource = 79038;
  CFG.skus.XL.resources.storage.included = 200;

  CFG.skus.XL.resources.backup.idResource = 79037;
  CFG.skus.XL.resources.windows.idResource = 79033;

  CFG.skus.XL.resources.ip.idResource = 79032;
  CFG.skus.XL.resources.ip.max = 8;

  CFG.skus.XL.resources.redhat.idResource = 79031;
})();

const formatEuro = (n) =>
  Number(n || 0).toLocaleString("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) +
  " " +
  CFG.valuta;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
function snapToStep(value, min, max, step) {
  const v = Number(value);
  const s = Number(step) || 1;
  const clamped = Math.min(max, Math.max(min, v));
  return Math.ceil(clamped / s) * s;
}
const gid = (id) => document.getElementById(id);
const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
function setAllByIdText(id, text) {
  document
    .querySelectorAll(`#${CSS.escape(id)}`)
    .forEach((el) => (el.textContent = text));
}
const showRule = (where, type, amount) => {
  // Nascondi sempre Setup e A consumo nella tabella recap
  if (where === "recap" && (type === "setup" || type === "overuse")) {
    return false;
  }
  const rule = CFG.ui?.[where]?.[type] || "always";
  if (rule === "hidden") return false;
  if (rule === "if_gt_zero") return Number(amount) > 0;
  return true;
};

function showStickyBar() {
  // Usa la funzione globale definita nell'HTML se esiste
  if (
    typeof window.showStickyBar === "function" &&
    window.showStickyBar !== showStickyBar
  ) {
    window.showStickyBar();
    return;
  }
  // Fallback alla logica standard
  const stickyBar = document.querySelector(".riepilogo-offerta");
  if (stickyBar && !stickyBar.classList.contains("visible")) {
    stickyBar.classList.add("visible");
  }
}

function hideStickyBar() {
  // Usa la funzione globale definita nell'HTML se esiste
  if (
    typeof window.hideStickyBar === "function" &&
    window.hideStickyBar !== hideStickyBar
  ) {
    window.hideStickyBar();
    return;
  }
  // Fallback alla logica standard
  const stickyBar = document.querySelector(".riepilogo-offerta");
  if (stickyBar && stickyBar.classList.contains("visible")) {
    stickyBar.classList.remove("visible");
  }
}
const priceParts = (amount = 0) => {
  const normalized = Number(amount || 0);
  const fixed = normalized.toFixed(2);
  const [intPart, decimalPart] = fixed.split(".");
  const main = Number(intPart).toLocaleString("it-IT");
  return { main, cents: `,${decimalPart}€` };
};
const skuCardFeatures = (sku) => {
  const cardFeatures = sku.card?.features;
  if (Array.isArray(cardFeatures) && cardFeatures.length) return cardFeatures;
  const parts = [];
  const res = sku.resources || {};
  if (res.ram) parts.push(`${res.ram.included} GB di RAM`);
  if (res.vcpu) parts.push(`${res.vcpu.included} vCPU`);
  if (res.storage) parts.push(`${res.storage.included} GB di storage`);
  return parts;
};
const skuCardTitle = (key, sku) =>
  sku.card?.title || (sku.label ?? `Profilo ${key}`);
// Arrotonda un valore al multiplo superiore dello step a partire dal minimo, mantenendolo nel range [min, max]
const roundToStep = (value, step, min, max) => {
  if (!step || step <= 0) return clamp(value, min, max);
  if (value <= min) return min;
  const rel = value - min;
  const roundedRel = Math.ceil(rel / step) * step;
  return clamp(min + roundedRel, min, max);
};
const correctionTimers = {};
const sanitizeInteger = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value === null || value === undefined) return NaN;
  const cleaned = String(value).replace(/[^\d]/g, "");
  return cleaned === "" ? NaN : Number(cleaned);
};
const setCounterCorrectionState = (key, isCorrected) => {
  const wrapper = document.querySelector(
    `.tm-counter__wrapper[data-counter="${CSS.escape(key)}"]`
  );
  if (!wrapper) return;
  wrapper.classList.toggle(
    "tm-counter__wrapper--corrected",
    Boolean(isCorrected)
  );
  if (!isCorrected) {
    clearTimeout(correctionTimers[key]);
    return;
  }
  clearTimeout(correctionTimers[key]);
  correctionTimers[key] = setTimeout(() => {
    wrapper.classList.remove("tm-counter__wrapper--corrected");
  }, 2000);
};
const updateResourceValue = (key, rawValue, options = {}) => {
  const { userInitiated = false, skipRender = false } = options;
  const res = CFG.skus[state.sku].resources;
  const r = res?.[key];
  if (!r) return;
  const step = r.step || 1;
  const min = r.included;
  const max = r.max;
  const sanitized = sanitizeInteger(rawValue);
  const normalized = Number.isNaN(sanitized) ? min : sanitized;
  const corrected = snapToStep(normalized, min, max, step);
  const input = gid(`timSkuCfg-input-${key}`);
  if (input) input.value = String(corrected);
  state.values[key] = corrected;
  if (userInitiated) setCounterCorrectionState(key, false);
  else setCounterCorrectionState(key, false);
  if (!skipRender) {
    if (key === "vcpu" || key === "windows" || key === "redhat")
      updateOsWarnings();
    renderReceipt();
    showStickyBar();
  }
  return corrected;
};
function syncFigmaReceiptPanel() {
  const originalReceipt = document.querySelector(
    "#timSkuCfg-drawer .tm-receipt"
  );
  const figmaReceiptPanel = document.getElementById("timSkuCfg-receiptPanel");
  if (!originalReceipt || !figmaReceiptPanel) return;
  const clone = originalReceipt.cloneNode(true);
  if (clone.removeAttribute) clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  figmaReceiptPanel.innerHTML = "";
  figmaReceiptPanel.appendChild(clone);
}

const state = {
  sku:
    CFG.default && CFG.skus[CFG.default]
      ? CFG.default
      : Object.keys(CFG.skus)[0],
  values: {},
};

function suggestedLicenses(vcpu, perVCpu = 0) {
  const v = Number(vcpu) || 0;
  return Math.ceil(v / perVCpu);
}

function renderSkuRadios() {
  const ul = gid("timSkuCfg-skuRadios");
  if (!ul) return;
  ul.innerHTML = "";
  Object.entries(CFG.skus).forEach(([key, sku], idx) => {
    const price = sku.prices?.recurrent ?? 0;
    const priceSplit = priceParts(price);
    const cardTitle = skuCardTitle(key, sku);
    const features = skuCardFeatures(sku);
    const featuresHtml = features.length
      ? `<ul class="tm-sku-card__features">${features
          .map((text) => `<li>${text}</li>`)
          .join("")}</ul>`
      : "";
    const id = `timSkuCfg-sku-${key.toLowerCase()}`;
    const li = document.createElement("li");
    li.className = "tm-radiobuttons__opt";
    li.innerHTML = `
      <label for="${id}" class="tm-radiobuttons__label">
        <input type="radio" id="${id}" name="timSkuCfg-sku" value="${key}" class="tm-radiobuttons__radio" ${
      key === state.sku ? "checked" : ""
    }>
        <span class="tm-sku-card">
          <span class="tm-sku-card__check" aria-hidden="true"></span>
          <div class="tm-sku-card__body">
            <div class="tm-sku-card__title">${cardTitle}</div>
            ${featuresHtml}
          </div>
          <div class="tm-sku-card__price">
            <span class="tm-sku-card__price-main">${priceSplit.main}</span>
            <div class="tm-sku-card__price-right">
            <span class="tm-sku-card__price-cents">${priceSplit.cents}</span>
            <span class="tm-sku-card__price-period">al mese</span>
            </div>
          </div>
        </span>
      </label>`;
    ul.appendChild(li);
  });
}

function controlTypeFor(r) {
  return r.input.type ? r.input.type : "counter";
}

function renderResourceRow(key, r) {
  const row = document.createElement("div");
  row.className = "tm-server-item";
  row.id = `timSkuCfg-row-${key}`;

  const iconMap = {
    vcpu: "cpu.png",
    ram: "ram.png",
    storage: "spazio-disco.png",
    backup: "backup.png",
    redhat: "os.png",
    windows: "os.png",
    antivirus: "os.png",
    ip: "ip.png",
    lb: "server-preconfigurati.png",
  };
  const icon = iconMap[key] || "server.png";
  const title = r.label;
  const step = r.step || 1;
  const unit = r.unit || "";
  const max = r.max || 0;
  // Formatta il numero max con punto come separatore delle migliaia

  const formatMax = (val) => {
    return val.toLocaleString("it-IT").replace(/,/g, ".");
  };

  const windowsSuggestion =
    key === "windows"
      ? `<div class="windows-suggestion">Suggerimento: acquistare 1 S.O. Windows ogni 4 vCPU per VM.</div>`
      : "";

  // Per Windows e Red Hat, non mostrare "lic" né in "Incremento di..." né in "Fino a..."
  const isWindowsOrRedhat = key === "windows" || key === "redhat";
  const limitsText = isWindowsOrRedhat
    ? `Incremento di ${step} alla volta. Fino a ${formatMax(max)}.`
    : unit
    ? `Incremento di ${step} ${unit} alla volta. Fino a ${formatMax(
        max
      )}${unit}.`
    : `Incremento di ${step} unità alla volta. Fino a ${formatMax(max)}.`;

  const type = controlTypeFor(r);
  const text = r.textField;
  const place = r.placeholder;

  const inputId = `timSkuCfg-input-${key}`;
  const limitsId = `timSkuCfg-limits-${key}`;

  let inputHtml = "";

  let current = Number(state.values[key] ?? r.included);
  current = roundToStep(current, r.step || 1, r.included, r.max);
  const start = r.included;
  const end = r.max;
  const name = r.label;

  if (type === "pills") {
    const stepValue = step || 1;
    const roundedStart = Math.ceil(start / stepValue) * stepValue;
    const roundedEnd = Math.floor(end / stepValue) * stepValue;

    const validValues = [];
    for (let v = roundedStart; v <= roundedEnd; v += stepValue) {
      validValues.push(v);
    }

    if (validValues.length === 0) {
      validValues.push(roundToStep(start, stepValue, start, end));
    }

    const items = validValues
      .map((v) => {
        const rid = `${key}Pill${v}`;
        const checked = v === current ? " checked" : "";
        return `
        <li class="tm-radiobuttons__opt">
          <label for="${rid}" class="tm-radiobuttons__label">
            <input type="radio" id="${rid}" name="${name}" value="${v}" class="tm-radiobuttons__radio"${checked}>
            <span>${v}${r.unit ? ` ${r.unit}` : ""}</span>
          </label>
        </li>`;
      })
      .join("");

    inputHtml = `
      <div class="tm-radiobuttons tm-radiobuttons--radio">
        <fieldset class="tm-radiobuttons__fieldset">
          <ul class="tm-radiobuttons__opts" data-pills-for="${key}">
            ${items}
          </ul>
        </fieldset>
      </div>
      <!-- hidden di compatibilità con il resto del codice -->
      <input id="${inputId}" type="hidden" value="${current}">
    `;
  } else if (type === "range") {
    inputHtml = `
      <div class="tim-range">
        <input id="${inputId}" type="range" min="${r.included}" max="${
      r.max
    }" step="${r.step || 1}" value="${r.included}">
        <output class="tim-range__out" for="${inputId}">${r.included}${
      r.unit ? ` ${r.unit}` : ""
    }</output>
      </div>
    `;
  } else if (type === "counter") {
    inputHtml = `
      <div class="tm-counter">
        <div class="tm-counter__wrapper" data-counter="${key}">
          <button type="button" class="tm-counter__wrapper-minus" data-action="dec" data-key="${key}"></button>
          <div class="tm-counter__wrapper-value">
            <div class="tm-counter__input-wrapper">
              <div class="input-container">
                <input
                type="text"
                id="${inputId}"
                class="tm-counter__wrapper-number"
                data-key="${key}"
                inputmode="numeric"
                pattern="[0-9]*"
                autocomplete="off"
                value="${current}">
                <div class="input-place">
                <div class="input-place-top">${place}</div>
                <div class="input-place-bottom">/${max}</div>
                </div>
              </div>
              </div>
          </div>
          <button type="button" class="tm-counter__wrapper-plus" data-action="inc" data-key="${key}"></button>
          </div>
          <div class="tm-counter__limits" id="${limitsId}">${limitsText}</div>
      </div>
    `;
  } else if (type === "select") {
    const opts = [];
    if (key === "ip") {
      opts.push(
        `<option value="" disabled${
          current === 0 ? " selected" : ""
        }>Indirizzi IP</option>`
      );
    }
    const startOption = key === "ip" ? Math.max(start, 0) : start;
    for (let v = startOption; v <= end; v += step) {
      const sel = v === current ? " selected" : "";
      opts.push(
        `<option value="${v}"${sel}>${v}${r.unit ? ` ${r.unit}` : ""}</option>`
      );
    }
    inputHtml = `
      <div class="ta-configuratore-select">
        <select id="${inputId}" data-key="${key}" class="tm-select">${opts.join(
      ""
    )}</select>
      </div>
    `;
  } else {
    inputHtml = `<input id="${inputId}" class="tm-input" type="number" value="${current}" min="${start}" max="${end}" step="${step}" data-key="${key}">`;
  }

  row.innerHTML = `
   <div>
    <div class="tm-server-item--wrapper">
      <div class="tm-server-item--content -content-info">
        <div class="tm-server-item--icon">
          <img src="./Server virtuale per aziende e imprese _ TIM BUSINESS_files/${icon}" alt="${title}">
        </div>
        <div class="tm-server-item--content-text">
          <div class="tm-server-item--content-title">
            <h3 class="ta-heading">${title}</h3>
          </div>
          <p class="ta-paragraph"> ${text} </p>
          ${windowsSuggestion}
        </div>
      </div>
      <div class="tm-server-item--content -content-input">
        ${inputHtml}
      </div>
    </div>
    
   </div>
  `;
  return row;
}

function renderResources() {
  const box = gid("timSkuCfg-items");
  if (!box) return;
  box.innerHTML = "";
  const res = CFG.skus[state.sku].resources;
  const order = ["ram", "vcpu", "storage", "ip", "backup", "windows", "redhat"];
  order.forEach((key) => {
    if (res[key]) box.appendChild(renderResourceRow(key, res[key]));
  });
  Object.entries(res).forEach(([key, r]) => {
    if (order.includes(key)) return;
    box.appendChild(renderResourceRow(key, r));
  });
}

function bindDynamicControls() {
  const res = CFG.skus[state.sku].resources;

  // 🔧 Helper: aggiorna stato abilitato/disabilitato per plus/minus
  function updateButtonStates(key, currentValue) {
    const r = res[key];
    if (!r) return;
    const min = r.included;
    const max = r.max;

    const minusBtn = document.querySelector(
      `.tm-counter__wrapper-minus[data-key="${CSS.escape(key)}"]`
    );
    const plusBtn = document.querySelector(
      `.tm-counter__wrapper-plus[data-key="${CSS.escape(key)}"]`
    );

    if (minusBtn) minusBtn.disabled = currentValue <= min;
    if (plusBtn) plusBtn.disabled = currentValue >= max;
  }

  // 🔹 Gestione click su bottoni plus/minus
  qsa('[data-action="dec"], [data-action="inc"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const r = res[key];
      const input = gid(`timSkuCfg-input-${key}`);
      if (!r || !input) return;

      const delta = btn.dataset.action === "inc" ? +1 : -1;
      const step = r.step || 1;
      const curr = Number(input.value || r.included);
      let next = curr + delta * step;
      next = snapToStep(next, r.included, r.max, r.step);

      updateResourceValue(key, next);

      // 🎯 Rimuovi focus dall'input per evitare apertura tastiera su mobile
      input.blur();

      // 🔁 Aggiorna stato pulsanti
      updateButtonStates(key, next);
    });

    // Stato iniziale pulsanti (load)
    const key = btn.dataset.key;
    const input = gid(`timSkuCfg-input-${key}`);
    if (input && key in res) {
      updateButtonStates(key, Number(input.value || res[key].included));
    }
  });

  // 🔹 Gestione input numerico manuale
  qsa(".tm-counter__wrapper-number[data-key]").forEach((input) => {
    let inputTimeout;
    const key = input.getAttribute("data-key");
    if (!key) return;
    const r = res[key];
    if (!r) return;

    input.addEventListener("input", () => {
      // Salva la posizione del cursore
      const cursorPosition = input.selectionStart;
      const oldLength = input.value.length;

      // Rimuovi caratteri non numerici
      const cleanedValue = input.value.replace(/[^\d]/g, "");
      const newLength = cleanedValue.length;

      // Aggiorna il valore solo se è cambiato
      if (input.value !== cleanedValue) {
        input.value = cleanedValue;
        // Ripristina la posizione del cursore, aggiustata per i caratteri rimossi
        const diff = oldLength - newLength;
        const newCursorPosition = Math.max(0, cursorPosition - diff);
        input.setSelectionRange(newCursorPosition, newCursorPosition);
      }

      const raw = sanitizeInteger(input.value);
      const step = r.step || 1;
      const min = r.included;
      const max = r.max;
      const isInvalid =
        !Number.isFinite(raw) ||
        raw < min ||
        raw > max ||
        (raw - min) % step !== 0;
      setCounterCorrectionState(key, isInvalid);
      updateButtonStates(key, raw);

      clearTimeout(inputTimeout);
      inputTimeout = setTimeout(() => {
        const val = updateResourceValue(key, input.value, {
          userInitiated: true,
        });
        updateButtonStates(key, val);
      }, 900);
    });

    /*     input.addEventListener("input", () => {
      input.value = input.value.replace(/[^\d]/g, "");
      const raw = sanitizeInteger(input.value);
      const step = r.step || 1;
      const min = r.included;
      const max = r.max;
      const isInvalid =
        !Number.isFinite(raw) ||
        raw < min ||
        raw > max ||
        (raw - min) % step !== 0;
      setCounterCorrectionState(key, isInvalid);
      updateButtonStates(key, raw);
    }); */

    const commitValue = () => {
      const val = updateResourceValue(key, input.value, {
        userInitiated: true,
      });
      updateButtonStates(key, val);
    };

    input.addEventListener("blur", commitValue);
    input.addEventListener("keydown", (evt) => {
      if (evt.key === "Enter") {
        evt.preventDefault();
        commitValue();
        input.blur();
      }
    });
  });

  // 🔹 Gestione SELECT dinamiche
  document.querySelectorAll("select.tm-select[data-key]").forEach((sel) => {
    const key = sel.getAttribute("data-key");
    const r = res[key];
    sel.addEventListener("change", () => {
      let v = snapToStep(sel.value, r.included, r.max, r.step);
      sel.value = String(v);
      state.values[key] = v;
      renderReceipt();
      showStickyBar();
    });
  });

  // 🔹 Gestione INPUT (tipo libero)
  document.querySelectorAll("input.tm-input").forEach((sel) => {
    const key = sel.getAttribute("data-key");
    const r = res[key];
    sel.addEventListener("change", () => {
      let v = snapToStep(sel.value, r.included, r.max, r.step);
      sel.value = String(v);
      state.values[key] = v;
      renderReceipt();
      showStickyBar();
    });
  });

  // 🔹 Gestione RANGE
  qsa('input[type="range"]').forEach((inp) => {
    const id = inp.id || "";
    const prefix = "timSkuCfg-input-";
    const key = id.startsWith(prefix) ? id.slice(prefix.length) : null;
    if (!key) return;
    const r = res[key];
    if (!r) return;
    const out =
      inp.parentElement && inp.parentElement.querySelector(".tim-range__out");
    inp.addEventListener("change", () => {
      let v = snapToStep(inp.value, r.included, r.max, r.step);
      inp.value = String(v);
      state.values[key] = v;
      if (out) out.textContent = `${v}${r.unit ? ` ${r.unit}` : ""}`;
      renderReceipt();
      showStickyBar();
    });
  });

  // 🔹 Gestione PILLS (radio buttons)
  Object.entries(res).forEach(([key, r]) => {
    const pillsContainer = document.querySelector(`[data-pills-for="${key}"]`);
    if (pillsContainer) {
      const pills = pillsContainer.querySelectorAll('input[type="radio"]');
      pills.forEach((pill) => {
        pill.addEventListener("change", () => {
          if (pill.checked) {
            const v = Number(pill.value);
            const hiddenInput = gid(`timSkuCfg-input-${key}`);
            if (hiddenInput) hiddenInput.value = String(v);
            state.values[key] = v;
            renderReceipt();
            showStickyBar();
          }
        });
      });
    }
  });
}

function extraBreakdownFor(key, r) {
  const included = r.included;
  const current = Number(state.values[key] ?? included);
  const extra = Math.max(0, current - included);
  if (extra <= 0) {
    return { setup: 0, recurrent: 0, overuse: 0 };
  }
  const step = Number(r.step || 1);
  const units = step > 1 ? extra / step : extra;
  const setup = 0;
  const recurrent = (r.prices?.recurrent || 0) * units;
  const overuse = 0;
  return { setup, recurrent, overuse };
}

function calcTotals() {
  const res = CFG.skus[state.sku].resources;
  const skuPrices = CFG.skus[state.sku].prices || {
    setup: 0,
    recurrent: 0,
    overuse: 0,
  };
  const totals = { setup: 0, recurrent: 0, overuse: 0 };

  totals.setup += skuPrices.setup || 0;
  totals.recurrent += skuPrices.recurrent || 0;
  totals.overuse += skuPrices.overuse || 0;

  Object.entries(res).forEach(([k, r]) => {
    const br = extraBreakdownFor(k, r);
    totals.setup += br.setup;
    totals.recurrent += br.recurrent;
    totals.overuse += br.overuse;
  });
  return totals;
}

function updateSticky(totals) {
  const setBlock = (wrapId, type, amount) => {
    const wrap = gid(wrapId);
    if (!wrap) return;
    const visible = showRule("sticky", type, amount);
    wrap.style.display = visible ? "" : "none";
    const euros = Math.trunc(Number(amount || 0));
    const cents = Math.round((Number(amount || 0) - euros) * 100);
    setAllByIdText(`price-${type}`, String(euros));
    setAllByIdText(`cents-${type}`, `,${String(cents).padStart(2, "0")}€`);
  };
  setBlock("timSkuCfg-sticky-setup", "setup", totals.setup);
  setBlock("timSkuCfg-sticky-recurrent", "recurrent", totals.recurrent);
  setBlock("timSkuCfg-sticky-overuse", "overuse", totals.overuse);

  const extraLabel = gid("prezzo-totale-extra");
  if (extraLabel) {
    const skuPrices = CFG.skus[state.sku].prices || {
      setup: 0,
      recurrent: 0,
      overuse: 0,
    };
    const base = Number(skuPrices.recurrent || 0);
    const options = Math.max(0, Number(totals.recurrent || 0) - base);
    const parts = [];
    parts.push(`Pacchetto: ${formatEuro(base)}`);
    if (options > 0) {
      parts.push(`Opzioni: ${formatEuro(options)}`);
    }
    extraLabel.textContent = parts.join(" • ");
  }
}

function updateOsWarnings() {
  // Funzione rimossa - i box gialli non vengono più mostrati
  // Il testo di incremento viene mostrato tramite limitsText come per le altre risorse
}

function renderReceipt() {
  const res = CFG.skus[state.sku].resources;
  const skuPrices = CFG.skus[state.sku].prices || {
    setup: 0,
    recurrent: 0,
    overuse: 0,
  };

  gid("timSkuCfg-recap-skuTitle").textContent =
    CFG.skus[state.sku].label || state.sku;
  gid("timSkuCfg-recap-skuName").textContent =
    CFG.skus[state.sku].label || state.sku;

  const setSkuCol = (type, amount) => {
    const wrap = gid(`timSkuCfg-recap-col-sku-${type}`);
    const el = gid(`timSkuCfg-cost-sku-${type}`);
    const visible = showRule("recap", type, amount);
    if (wrap) wrap.style.display = visible ? "" : "none";
    if (el) el.textContent = formatEuro(amount);
  };
  setSkuCol("setup", skuPrices.setup || 0);
  setSkuCol("recurrent", skuPrices.recurrent || 0);
  setSkuCol("overuse", skuPrices.overuse || 0);

  const container = gid("timSkuCfg-receipt-rows");
  container.innerHTML = "";
  Object.entries(res).forEach(([key, r]) => {
    const v = state.values[key] ?? r.included;
    const br = extraBreakdownFor(key, r);
    const row = document.createElement("div");
    row.className = "tm-receipt__item-single tm-receipt__cols";
    row.innerHTML = `
  <div class="tm-receipt__item-single-title">
    ${r.label}
    <span id="timSkuCfg-recap-${key}">
      ${r.unit ? `${v} ${r.unit}` : `${v}`}
    </span>
  </div>

  <div
    class="tm-receipt__col"
    id="timSkuCfg-recap-col-${key}-setup"
    style="${showRule("recap", "setup", br.setup) ? "" : "display:none"}"
  >
    <span id="timSkuCfg-cost-${key}-setup">
      ${formatEuro(br.setup)}
    </span>
  </div>

  <div
    class="tm-receipt__col"
    id="timSkuCfg-recap-col-${key}-recurrent"
    style=" ${
      showRule("recap", "recurrent", br.recurrent) ? "" : "display:none"
    }"
  >
    <div class="riepilogo-summary-price">
      ${(() => {
        const [intero, resto] = formatEuro(br.recurrent).split(",");
        const centesimi = resto ? resto.replace("€", "") : "00";
        return `
          <span class="riepilogo-summary-price-main">${intero}</span>
          <div class="riepilogo-summary-price-suffix">
            <span class="riepilogo-summary-price-cents">,${centesimi}€</span>
            <span class="riepilogo-summary-price-vat">IVA&nbsp;ESCLUSA</span>
          </div>
        `;
      })()}
    </div>
  </div>

  <div
    class="tm-receipt__col"
    id="timSkuCfg-recap-col-${key}-overuse"
    style="${showRule("recap", "overuse", br.overuse) ? "" : "display:none"}"
  >
    <span id="timSkuCfg-cost-${key}-overuse">
      ${formatEuro(br.overuse)}
    </span>
  </div>
`;

    container.appendChild(row);
  });

  updateSticky(calcTotals());
  syncFigmaReceiptPanel();
}

function setIncludedAndLimits() {
  const res = CFG.skus[state.sku].resources;
  Object.entries(res).forEach(([key, r]) => {
    let initialValue = r.included;
    initialValue = snapToStep(initialValue, r.included, r.max, r.step || 1);
    state.values[key] = initialValue;

    const input = gid(`timSkuCfg-input-${key}`);
    if (input) {
      // Per la select degli IP: lascia il placeholder "Indirizzi IP" selezionato
      // quando il valore iniziale è 0, senza forzare il value a "0".
      if (key === "ip" && input.tagName === "SELECT" && initialValue === 0) {
        input.value = "";
      } else {
        input.value = String(initialValue);
      }
    }
    setCounterCorrectionState(key, false);

    const limitsId = `timSkuCfg-limits-${key}`;
    const lim = gid(limitsId);
    if (lim) {
      const step = r.step || 1;
      const unit = r.unit || "";
      const max = r.max || 0;
      const formatMax = (val) => {
        return val.toLocaleString("it-IT").replace(/,/g, ".");
      };
      // Per Windows e Red Hat, non mostrare "lic" né in "Incremento di..." né in "Fino a..."
      const isWindowsOrRedhat = key === "windows" || key === "redhat";
      const limitsText = isWindowsOrRedhat
        ? `Incremento di ${step} alla volta. Fino a ${formatMax(max)}.`
        : unit
        ? `Incremento di ${step} ${unit} alla volta. Fino a ${formatMax(
            max
          )}${unit}.`
        : `Incremento di ${step} unità alla volta. Fino a ${formatMax(max)}.`;
      lim.textContent = limitsText;
    }
  });
  updateOsWarnings();
}

function bindSkuRadios() {
  qsa('input[name="timSkuCfg-sku"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      if (!e.target.checked) return;
      state.sku = e.target.value;
      renderResources();
      setIncludedAndLimits();
      bindDynamicControls();
      renderReceipt();
      showStickyBar();
    });

    // Aggiungi listener anche per il click sulla card (per gestire il caso in cui il radio è già checked)
    const label =
      radio.closest("label") || radio.parentElement?.closest("label");
    if (label) {
      label.addEventListener("click", () => {
        if (radio.checked) {
          showStickyBar();
        }
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSkuRadios();
  bindSkuRadios();

  renderResources();
  setIncludedAndLimits();
  bindDynamicControls();

  renderReceipt();
});

(function mountDrawer() {
  const root = document.getElementById("configuratore-server");
  const triggerEl = document.getElementById("trigger") || root;
  const drawer = document.getElementById("timSkuCfg-drawer");
  const drawerBtn = document.getElementById("timSkuCfg-drawerBtn");
  const footer = document.getElementById("timSkuCfg-stickyFooter");
  if (!drawer || !drawerBtn || !footer || !triggerEl) return;

  const setLabels = () => {
    const openLbl = drawerBtn.querySelector(".drawOpen");
    const closeLbl = drawerBtn.querySelector(".drawClose");
    const isActive = drawer.classList.contains("active");
    if (openLbl && closeLbl) {
      openLbl.style.display = isActive ? "none" : "inline";
      closeLbl.style.display = isActive ? "inline" : "none";
    }
  };

  drawerBtn.addEventListener("click", () => {
    drawer.classList.toggle("active");
    drawerBtn.setAttribute(
      "aria-expanded",
      drawer.classList.contains("active") ? "true" : "false"
    );
    setLabels();
  });

  // Logica scroll con direzione + trigger preciso
  if ("IntersectionObserver" in window) {
    let lastY = window.scrollY;
    let direction = "down";

    const updateDir = () => {
      const y = window.scrollY;
      direction = y > lastY ? "down" : "up";
      lastY = y;
    };

    // Funzione per inizializzare l'observer dopo il caricamento completo
    const initObserver = () => {
      // Calcola l'altezza dell'header per il rootMargin
      const header = document.querySelector(".to-header");
      const headerHeight = header ? header.offsetHeight : 0;
      const rootMarginTop = headerHeight > 0 ? `-${headerHeight}px` : "0px";

      console.log(
        "[Sticky] Header height:",
        headerHeight,
        "rootMarginTop:",
        rootMarginTop
      );

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;

          // Scorro GIÙ e il trigger tocca il bordo inferiore dell'header -> apro sticky
          if (!entry.isIntersecting && direction === "down") {
            footer.classList.add("-open");
            showStickyBar();
          }

          // Scorro SU e il trigger rientra sotto l'header -> chiudo sticky (MA NON il riepilogo)
          if (entry.isIntersecting && direction === "up") {
            footer.classList.remove("-open");
            // Chiudi sticky solo se il riepilogo NON è aperto
            const receiptPanel = document.getElementById("receiptPanel");
            if (!receiptPanel || !receiptPanel.classList.contains("expanded")) {
              hideStickyBar();
            }
          }
        },
        {
          threshold: 0,
          rootMargin: `${rootMarginTop} 0px 0px 0px`, // Attiva quando il trigger tocca il bordo inferiore dell'header
        }
      );

      observer.observe(triggerEl);
    };

    // Aspetta che la pagina sia completamente caricata
    if (document.readyState === "complete") {
      // Se la pagina è già caricata, aggiungi un piccolo delay
      setTimeout(initObserver, 100);
    } else {
      // Altrimenti aspetta l'evento load
      window.addEventListener("load", () => {
        setTimeout(initObserver, 100);
      });
    }

    window.addEventListener("scroll", updateDir, { passive: true });
  }

  document.addEventListener("click", (e) => {
    if (!drawer.classList.contains("active")) return;
    const panel = document.getElementById("timSkuCfg-receiptPanel");
    if (panel && !panel.contains(e.target) && !drawerBtn.contains(e.target)) {
      drawer.classList.remove("active");
      setLabels();
    }
  });

  setLabels();
})();

(() => {
  const form = document.getElementById("myform");
  if (!form) return;

  const selection = () => {
    const skuKey = state.sku;
    const sku = CFG.skus[skuKey];
    const sel = { skuKey, idProduct: sku.idProduct, idPeriod: sku.idPeriod };
    Object.keys(sku.resources).forEach((k) => {
      const el = document.getElementById(`timSkuCfg-input-${k}`);
      const v = el
        ? Number(el.value)
        : Number(state.values[k] ?? sku.resources[k].included);
      sel[k] = Number.isFinite(v) ? v : sku.resources[k].included;
    });
    return sel;
  };

  const deltasById = (sel) => {
    const resCfg = CFG.skus[sel.skuKey].resources;
    const out = {};

    for (const [k, cfg] of Object.entries(resCfg)) {
      const chosen = Number(sel[k] ?? cfg.included);
      const included = Number(cfg.included || 0);
      const extra = Math.max(0, chosen - included);
      if (extra <= 0) continue;

      const step = Number(cfg.step || 1);

      let units = step > 1 ? extra / step : extra;
      units = Math.round(units);

      if (units > 0 && cfg.idResource) {
        out[cfg.idResource] = units;
      }
    }

    return out;
  };

  const buildUrl = (sel) => {
    const head = `?id=${encodeURIComponent(sel.idPeriod)}`;
    const tail = Object.entries(deltasById(sel))
      .map(
        ([id, q], i) =>
          `&resId${i + 1}=${encodeURIComponent(id)}&resNum${
            i + 1
          }=${encodeURIComponent(q)}`
      )
      .join("");
    const back = CFG.cart.url.back
      ? `&bckurl=${encodeURIComponent(CFG.cart.url.back)}`
      : "";
    return `${CFG.cart.url.base}${head}${tail}${back}`;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Forza la validazione di tutti gli input prima del submit
    document
      .querySelectorAll("input.tm-counter__wrapper-number[data-key]")
      .forEach((input) => {
        const key = input.getAttribute("data-key");
        if (key) {
          updateResourceValue(key, input.value, { userInitiated: true });
        }
      });

    const sel = selection();
    const url = buildUrl(sel);
    document.getElementById("buy-button")?.setAttribute("href", url);
    window.open(url, "_blank");
  });

  /* ======
   STICKY
   ====== */

  // Disattivo logica sticky TIM originale (drawer)
  console.log("Sticky TIM disattivata");

  // Se esiste la funzione globale, la sovrascrivo così non fa nulla
  window.mountDrawer = function () {};

  // ------------------------------
  // Elementi
  // ------------------------------
  const sticky = document.querySelector(".riepilogo-offerta");
  const expandButton = document.getElementById("expandButton");
  const receiptPanel = document.getElementById("receiptPanel");
  const triggerStart = document.getElementById("trigger");
  let firstOption = null;

  // Trova la prima opzione caricata (RAM)
  document.addEventListener("DOMContentLoaded", () => {
    firstOption = document.getElementById("timSkuCfg-row-ram");
  });

  // ------------------------------
  // Sticky helpers
  // ------------------------------
  function OPEN_STICKY() {
    if (!sticky) return;

    // non mostrare sticky se il riepilogo è aperto
    if (receiptPanel?.classList.contains("expanded")) return;

    sticky.classList.add("visible");
  }

  function CLOSE_STICKY() {
    if (!sticky) return;

    // Non chiudere se il riepilogo è aperto manualmente
    if (receiptPanel?.classList.contains("expanded")) return;

    sticky.classList.remove("visible");
  }

  // Override ufficiali
  window.showStickyBar = OPEN_STICKY;
  window.hideStickyBar = CLOSE_STICKY;

  // ------------------------------
  // Direzione scroll
  // ------------------------------
  let lastY = window.scrollY;
  let direction = "down";

  function updateDirection() {
    const y = window.scrollY;
    direction = y > lastY ? "down" : "up";
    lastY = y;
  }

  window.addEventListener("scroll", updateDirection, { passive: true });

  // ------------------------------
  // Intersection Observer
  // ------------------------------
  // Funzione per inizializzare l'observer con l'altezza corretta dell'header
  const initStickyObserver = () => {
    // Calcola dinamicamente l'altezza dell'header
    const header = document.querySelector(".to-header");
    const headerHeight = header ? header.offsetHeight : 115;
    const rootMarginTop = `-${headerHeight}px`;

    console.log(
      "[Sticky IO] Header height:",
      headerHeight,
      "rootMargin:",
      rootMarginTop
    );

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Quando appare il trigger → apri sticky
          if (entry.target === triggerStart) {
            if (entry.isIntersecting && direction === "down") {
              OPEN_STICKY();
            }
            // Quando esco dal trigger scrollando su → chiudi sticky
            if (!entry.isIntersecting && direction === "up") {
              CLOSE_STICKY();
            }
          }

          // Quando riappare la RAM scrollando su → chiudi sticky (backup)
          if (firstOption && entry.target === firstOption) {
            if (entry.isIntersecting && direction === "up") {
              CLOSE_STICKY();
            }
          }
        });
      },
      {
        threshold: 0.01,
        /* il primo valore regola l'apertura, il secondo la chiusura */
        rootMargin: `${rootMarginTop} 0px 0px 0px`,
      }
    );

    io.observe(triggerStart);
  };

  // Aspetta che la pagina sia completamente caricata prima di inizializzare
  if (document.readyState === "complete") {
    setTimeout(initStickyObserver, 100);
  } else {
    window.addEventListener("load", () => {
      setTimeout(initStickyObserver, 100);
    });
  }

  // Attendi caricamento prima riga RAM
  /*   document.addEventListener("DOMContentLoaded", () => {
    if (firstOption) io.observe(firstOption);
  }); */

  // ------------------------------
  // Comportamento Espandi Riepilogo
  // ------------------------------
  if (expandButton) {
    expandButton.addEventListener("click", () => {
      const expanded = receiptPanel.classList.toggle("expanded");
      expandButton.classList.toggle("expanded");

      if (expanded) {
        // Apri riepilogo
        // 1. Assicurati che la sticky sia visibile come base
        sticky.classList.add("visible");

        // 2. Aggiungi classe per nascondere il contenuto sticky (prezzo e bottoni)
        sticky.classList.add("riepilogo-visible");

        // 3. Cambia testo bottone
        const btnText = expandButton.querySelector("span");
        if (btnText) btnText.textContent = "CHIUDI RIEPILOGO";
      } else {
        // Chiudi riepilogo
        // 1. Rimuovi classe che nasconde sticky content
        sticky.classList.remove("riepilogo-visible");

        // 2. Cambia testo bottone
        const btnText = expandButton.querySelector("span");
        if (btnText) btnText.textContent = "ESPANDI RIEPILOGO";

        // 3. Ripristina sticky solo se sotto trigger
        const rect = triggerStart.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          OPEN_STICKY();
        } else {
          CLOSE_STICKY();
        }
      }
    });
  }
})();
