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

      // 🎯 Focus immediato sull’input
      input.focus();
      input.select?.();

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
    const key = input.getAttribute("data-key");
    if (!key) return;
    const r = res[key];
    if (!r) return;

    input.addEventListener("input", () => {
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
    });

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
