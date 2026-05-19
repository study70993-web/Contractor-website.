const icons = {
  dashboard:
    '<svg viewBox="0 0 24 24"><path d="M4 13h6V4H4v9ZM14 20h6V4h-6v16ZM4 20h6v-3H4v3Z"/></svg>',
  receipt:
    '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-1.8-3 1.8-3-1.8L6 21V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
  credit:
    '<svg viewBox="0 0 24 24"><path d="M4 7h16v10H4V7Z"/><path d="M4 10h16M8 15h3"/><path d="m16 15 2-2 2 2"/></svg>',
  debit:
    '<svg viewBox="0 0 24 24"><path d="M4 7h16v10H4V7Z"/><path d="M4 10h16M8 15h3"/><path d="m16 13 2 2 2-2"/></svg>',
  payable:
    '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/><path d="M4 6v12"/></svg>',
  receivable:
    '<svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/><path d="M20 6v12"/></svg>',
  report:
    '<svg viewBox="0 0 24 24"><path d="M5 4h14v16H5V4Z"/><path d="M9 16V9M12 16v-4M15 16V7"/></svg>',
  search:
    '<svg viewBox="0 0 24 24"><path d="m21 21-4.3-4.3"/><circle cx="11" cy="11" r="7"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><path d="M5 11h14v10H5V11Z"/><path d="M12 15v2"/></svg>',
  unlock:
    '<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 9.6-2"/><path d="M5 11h14v10H5V11Z"/><path d="M12 15v2"/></svg>',
  upload:
    '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
  wallet:
    '<svg viewBox="0 0 24 24"><path d="M4 7h15a2 2 0 0 1 2 2v9H4V7Z"/><path d="M4 7V5h13v2"/><path d="M17 13h4"/></svg>',
  inflow:
    '<svg viewBox="0 0 24 24"><path d="M12 4v12M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
  outflow:
    '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
  alert:
    '<svg viewBox="0 0 24 24"><path d="M12 3 2.8 20h18.4L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg>',
  settings:
    '<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="M4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4"/></svg>',
  edit:
    '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>',
  check:
    '<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg>',
  close:
    '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  project:
    '<svg viewBox="0 0 24 24"><path d="M4 20V8l8-4 8 4v12"/><path d="M9 20v-7h6v7M4 11l8-4 8 4"/></svg>',
  people:
    '<svg viewBox="0 0 24 24"><path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0"/></svg>',
  invoice:
    '<svg viewBox="0 0 24 24"><path d="M7 3h10v18l-2.5-1.5L12 21l-2.5-1.5L7 21V3Z"/><path d="M10 8h4M10 12h4M10 16h2"/></svg>',
  calendar:
    '<svg viewBox="0 0 24 24"><path d="M5 5h14v15H5V5Z"/><path d="M8 3v4M16 3v4M5 10h14"/></svg>',
  file:
    '<svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v5h5M10 13h6M10 17h4"/></svg>',
  sheet:
    '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4V5Z"/><path d="M4 10h16M4 15h16M10 5v14M15 5v14"/></svg>',
};

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = icons[element.dataset.icon] || "";
});

const themeToggle = document.querySelector("#themeToggle");
const storedTheme = localStorage.getItem("contractor-ledger-theme");
const contractorName = document.querySelector("#contractorName");
const editNameButton = document.querySelector("#editNameButton");
const brandNameForm = document.querySelector("#brandNameForm");
const contractorNameInput = document.querySelector("#contractorNameInput");
const cancelNameButton = document.querySelector("#cancelNameButton");
const storedName = localStorage.getItem("contractor-ledger-name");
const calcExpression = document.querySelector("#calcExpression");
const calcResult = document.querySelector("#calcResult");
const privacyToggle = document.querySelector("#privacyToggle");
const privacyLabel = document.querySelector("#privacyLabel");
const layoutToggle = document.querySelector("#layoutToggle");
const layoutToggleText = document.querySelector("#layoutToggleText");
const actionGrid = document.querySelector(".action-grid");
const summaryStatus = document.querySelector("[data-summary-status]");
let calculatorInput = "";
let layoutEditing = false;
let pointerDragButton = null;
let pointerDragStart = null;
let pointerDragOffset = null;
let floatingTile = null;
let layoutPlaceholder = null;
let lastPlaceholderTarget = null;
let lastPlaceholderPlacement = null;
let lastPlaceholderMoveAt = 0;
let floatingOrigin = null;
let latestDragPoint = null;
let dragFrame = null;
let floatingCurrent = null;
let floatingTarget = null;

const featureButtons = () => [...actionGrid.querySelectorAll(".feature-button")];
const layoutItems = () => [...actionGrid.children];
const moneyFormatter = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const setSummaryValue = (key, value) => {
  const element = document.querySelector(`[data-summary="${key}"]`);
  if (!element) return;
  element.textContent = key === "due" ? String(value) : `Rs ${moneyFormatter.format(value || 0)}`;
};

const sumRecords = (records, field = "amount") =>
  (records || []).reduce((total, record) => total + Number(record[field] || 0), 0);

const isDateWithinWeek = (dateValue) => {
  if (!dateValue) return false;
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return false;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekEnd = new Date(today);
  weekEnd.setDate(today.getDate() + 7);

  return date >= today && date <= weekEnd;
};

const loadSupabaseSummary = async () => {
  const config = window.CONTRACTOR_LEDGER_SUPABASE;
  if (!window.supabase || !config?.url || !config?.anonKey) {
    summaryStatus.textContent = "Supabase config missing";
    return;
  }

  const client = window.supabase.createClient(config.url, config.anonKey);
  summaryStatus.textContent = "Loading live totals";

  try {
    const [
      expensesResult,
      creditsResult,
      debitsResult,
      payablesResult,
      receivablesResult,
    ] = await Promise.all([
      client.from("expenses").select("amount"),
      client.from("credits").select("amount"),
      client.from("debits").select("amount"),
      client.from("payables").select("amount,due_date,status"),
      client.from("receivables").select("amount,due_date,status"),
    ]);

    const results = [
      expensesResult,
      creditsResult,
      debitsResult,
      payablesResult,
      receivablesResult,
    ];
    const failed = results.find((result) => result.error);
    if (failed) throw failed.error;

    const totalIncome = sumRecords(creditsResult.data) + sumRecords(receivablesResult.data);
    const totalOutgoing = sumRecords(expensesResult.data) + sumRecords(debitsResult.data) + sumRecords(payablesResult.data);
    const pendingPayables = (payablesResult.data || []).filter((item) => item.status !== "paid");
    const pendingReceivables = (receivablesResult.data || []).filter((item) => item.status !== "paid");
    const dueThisWeek = [...pendingPayables, ...pendingReceivables].filter((item) =>
      isDateWithinWeek(item.due_date),
    ).length;

    setSummaryValue("balance", totalIncome - totalOutgoing);
    setSummaryValue("receivable", sumRecords(pendingReceivables));
    setSummaryValue("payable", sumRecords(pendingPayables));
    setSummaryValue("due", dueThisWeek);
    summaryStatus.textContent = "Live from Supabase";
  } catch (error) {
    console.error("Supabase summary failed", error);
    summaryStatus.textContent = "Supabase connection failed";
  }
};

if (storedName) {
  contractorName.textContent = storedName;
  document.title = `${storedName} Contractor Ledger`;
}

loadSupabaseSummary();

if (storedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", themeToggle.checked);
  localStorage.setItem(
    "contractor-ledger-theme",
    themeToggle.checked ? "dark" : "light",
  );
});

privacyToggle.addEventListener("click", () => {
  const isHidden = document.body.classList.toggle("prices-hidden");
  privacyToggle.setAttribute("aria-pressed", String(isHidden));
  privacyToggle.setAttribute("aria-label", isHidden ? "Show prices" : "Hide prices");
  privacyToggle.setAttribute("title", isHidden ? "Show prices" : "Hide prices");
  privacyToggle.querySelector(".icon").innerHTML = icons[isHidden ? "unlock" : "lock"];
  privacyLabel.textContent = isHidden ? "Show values" : "Hide values";
});

const showNameEditor = () => {
  contractorNameInput.value = contractorName.textContent.trim();
  brandNameForm.hidden = false;
  editNameButton.closest(".brand-name-view").hidden = true;
  contractorNameInput.focus();
  contractorNameInput.select();
};

const hideNameEditor = () => {
  brandNameForm.hidden = true;
  editNameButton.closest(".brand-name-view").hidden = false;
};

editNameButton.addEventListener("click", showNameEditor);
cancelNameButton.addEventListener("click", hideNameEditor);

brandNameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nextName = contractorNameInput.value.trim() || "Ledger";
  contractorName.textContent = nextName;
  localStorage.setItem("contractor-ledger-name", nextName);
  document.title = `${nextName} Contractor Ledger`;
  hideNameEditor();
});

const formatCalcNumber = (value) => {
  if (!Number.isFinite(value)) return "Error";
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(value);
};

const calculateExpression = () => {
  if (!calculatorInput) return 0;
  if (!/^[\d+\-*/.() ]+$/.test(calculatorInput)) return NaN;
  return Function(`"use strict"; return (${calculatorInput})`)();
};

const updateCalculator = (label = calculatorInput || "Ready") => {
  calcExpression.textContent = label;
  if (!calculatorInput) {
    calcResult.textContent = "0";
    return;
  }

  try {
    calcResult.textContent = formatCalcNumber(calculateExpression());
  } catch {
    calcResult.textContent = calculatorInput;
  }
};

const commitCalculatorResult = () => {
  try {
    const result = calculateExpression();
    calculatorInput = Number.isFinite(result) ? String(Number(result.toFixed(8))) : "";
    updateCalculator("Result");
  } catch {
    calcResult.textContent = "Error";
  }
};

document.querySelectorAll("[data-calc-value]").forEach((button) => {
  button.addEventListener("click", () => {
    calculatorInput = `${calculatorInput}${button.dataset.calcValue}`.slice(0, 28);
    updateCalculator();
  });
});

document.querySelectorAll("[data-calc-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.calcAction;

    if (action === "clear") {
      calculatorInput = "";
      updateCalculator();
      return;
    }

    if (action === "backspace") {
      calculatorInput = calculatorInput.slice(0, -1);
      updateCalculator();
      return;
    }

    if (action === "percent") {
      calculatorInput = calculatorInput ? `(${calculatorInput})/100` : "";
      updateCalculator("Percent");
      return;
    }

    if (action === "gst") {
      calculatorInput = calculatorInput ? `(${calculatorInput})*1.18` : "";
      updateCalculator("+ GST 18%");
      return;
    }

    if (action === "equals") {
      commitCalculatorResult();
    }
  });
});

const saveLayoutOrder = () => {
  const order = featureButtons().map((button) => button.dataset.layoutId);
  localStorage.setItem("contractor-ledger-layout", JSON.stringify(order));
};

const restoreLayoutOrder = () => {
  const savedOrder = JSON.parse(localStorage.getItem("contractor-ledger-layout") || "[]");
  if (!savedOrder.length) return;

  const buttonsById = new Map(
    featureButtons().map((button) => [button.dataset.layoutId, button]),
  );

  savedOrder.forEach((id) => {
    const button = buttonsById.get(id);
    if (button) actionGrid.appendChild(button);
  });
};

const setLayoutEditing = (enabled) => {
  layoutEditing = enabled;
  actionGrid.classList.toggle("layout-editing", enabled);
  layoutToggle.setAttribute("aria-pressed", String(enabled));
  layoutToggleText.textContent = enabled ? "Save Layout" : "Manage Layout";

  featureButtons().forEach((button) => {
    if (enabled) {
      button.dataset.editing = "true";
    } else {
      delete button.dataset.editing;
    }
  });

  if (!enabled) {
    finishFloatingDrag();
    saveLayoutOrder();
  }
};

restoreLayoutOrder();

layoutToggle.addEventListener("click", () => {
  setLayoutEditing(!layoutEditing);
});

const getPointerLayoutIndex = (clientX, clientY) => {
  const items = layoutItems();
  const slots = items.map((item) => {
    const rect = item.getBoundingClientRect();
    return {
      item,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      rect,
    };
  });

  if (!slots.length) return -1;

  const rowThreshold = slots[0].rect.height * 0.72;
  const sameRowSlots = slots.filter(
    (slot) => Math.abs(clientY - slot.centerY) <= rowThreshold,
  );
  const candidates = sameRowSlots.length ? sameRowSlots : slots;

  const nearest = candidates.reduce((closest, slot) => {
    const distance = Math.hypot(clientX - slot.centerX, clientY - slot.centerY);
    return !closest || distance < closest.distance ? { slot, distance } : closest;
  }, null)?.slot;

  if (!nearest) return -1;

  const nearestIndex = items.indexOf(nearest.item);
  return clientX > nearest.centerX ? nearestIndex + 1 : nearestIndex;
};

const animateGridMove = (changeLayout) => {
  const before = new Map(
    layoutItems().map((item) => [item, item.getBoundingClientRect()]),
  );

  layoutItems().forEach((item) => {
    (item.getAnimations?.() || []).forEach((animation) => animation.cancel());
  });

  changeLayout();

  layoutItems().forEach((item) => {
    const start = before.get(item);
    if (!start) return;

    const end = item.getBoundingClientRect();
    const deltaX = start.left - end.left;
    const deltaY = start.top - end.top;

    if (Math.abs(deltaX) < 1 && Math.abs(deltaY) < 1) return;

    item.animate(
      [
        { transform: `translate(${deltaX}px, ${deltaY}px)` },
        { transform: "translate(0, 0)" },
      ],
      {
        duration: 430,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    );
  });
};

const renderFloatingTile = () => {
  if (!floatingTile || !floatingCurrent || !floatingTarget) {
    dragFrame = null;
    return;
  }

  floatingCurrent.x += (floatingTarget.x - floatingCurrent.x) * 0.16;
  floatingCurrent.y += (floatingTarget.y - floatingCurrent.y) * 0.16;

  const closeEnough =
    Math.abs(floatingCurrent.x - floatingTarget.x) < 0.4 &&
    Math.abs(floatingCurrent.y - floatingTarget.y) < 0.4;

  if (closeEnough) {
    floatingCurrent.x = floatingTarget.x;
    floatingCurrent.y = floatingTarget.y;
  }

  floatingTile.style.transform = `translate3d(${floatingCurrent.x}px, ${floatingCurrent.y}px, 0) rotate(-1deg) scale(1.02)`;
  dragFrame = closeEnough ? null : requestAnimationFrame(renderFloatingTile);
};

const moveFloatingTile = (clientX, clientY) => {
  latestDragPoint = { x: clientX, y: clientY };
  if (!floatingTile || !floatingOrigin || !pointerDragOffset) return;

  floatingTarget = {
    x: clientX - pointerDragOffset.x - floatingOrigin.x,
    y: clientY - pointerDragOffset.y - floatingOrigin.y,
  };

  if (!floatingCurrent) {
    floatingCurrent = { ...floatingTarget };
  }

  if (!dragFrame) {
    dragFrame = requestAnimationFrame(renderFloatingTile);
  }
};

const updateFloatingDrag = (clientX, clientY, forcePlacement = false) => {
  if (!floatingTile || !layoutPlaceholder || !pointerDragButton || !pointerDragOffset) return;

  moveFloatingTile(clientX, clientY);

  const now = performance.now();
  if (!forcePlacement && now - lastPlaceholderMoveAt < 120) return;

  const items = layoutItems();
  const currentIndex = items.indexOf(layoutPlaceholder);
  const desiredIndex = getPointerLayoutIndex(clientX, clientY);

  if (desiredIndex === -1 || currentIndex === desiredIndex) return;

  const stepDirection = desiredIndex > currentIndex ? 1 : -1;
  const neighbor =
    stepDirection > 0
      ? layoutPlaceholder.nextElementSibling
      : layoutPlaceholder.previousElementSibling;

  if (!neighbor) return;

  featureButtons().forEach((item) => item.classList.remove("drag-over"));
  neighbor.classList.add("drag-over");

  lastPlaceholderTarget = neighbor;
  lastPlaceholderPlacement = stepDirection > 0 ? "after" : "before";
  lastPlaceholderMoveAt = now;

  animateGridMove(() => {
    if (stepDirection > 0) {
      neighbor.after(layoutPlaceholder);
    } else {
      neighbor.before(layoutPlaceholder);
    }
  });
};

const startFloatingDrag = (button, event) => {
  const rect = button.getBoundingClientRect();
  pointerDragOffset = {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };

  layoutPlaceholder = document.createElement("div");
  layoutPlaceholder.className = "layout-placeholder";
  layoutPlaceholder.style.height = `${rect.height}px`;
  button.replaceWith(layoutPlaceholder);

  floatingTile = button.cloneNode(true);
  floatingTile.classList.add("floating-tile");
  floatingTile.style.width = `${rect.width}px`;
  floatingTile.style.height = `${rect.height}px`;
  floatingTile.style.left = `${rect.left}px`;
  floatingTile.style.top = `${rect.top}px`;
  document.body.appendChild(floatingTile);

  button.classList.add("layout-source-hidden");
  lastPlaceholderTarget = null;
  lastPlaceholderPlacement = null;
  lastPlaceholderMoveAt = 0;
  floatingOrigin = { x: rect.left, y: rect.top };
  floatingCurrent = { x: 0, y: 0 };
  floatingTarget = { x: 0, y: 0 };
  updateFloatingDrag(event.clientX, event.clientY);
};

function finishFloatingDrag() {
  if (layoutPlaceholder && pointerDragButton) {
    layoutPlaceholder.replaceWith(pointerDragButton);
  }

  pointerDragButton?.classList.remove("layout-source-hidden", "dragging");
  floatingTile?.remove();
  layoutPlaceholder?.remove();
  featureButtons().forEach((item) => item.classList.remove("drag-over"));

  pointerDragButton = null;
  pointerDragStart = null;
  pointerDragOffset = null;
  floatingTile = null;
  layoutPlaceholder = null;
  lastPlaceholderTarget = null;
  lastPlaceholderPlacement = null;
  lastPlaceholderMoveAt = 0;
  floatingOrigin = null;
  latestDragPoint = null;
  floatingCurrent = null;
  floatingTarget = null;
  if (dragFrame) {
    cancelAnimationFrame(dragFrame);
    dragFrame = null;
  }
}

document.addEventListener("pointermove", (event) => {
  if (!layoutEditing || !pointerDragButton || !pointerDragStart) return;
  const distance = Math.hypot(
    event.clientX - pointerDragStart.x,
    event.clientY - pointerDragStart.y,
  );

  if (!floatingTile && distance >= 8) {
    startFloatingDrag(pointerDragButton, event);
  }

  if (floatingTile) {
    event.preventDefault();
    updateFloatingDrag(event.clientX, event.clientY);
  }
});

document.addEventListener("pointerup", () => {
  if (!pointerDragButton) return;
  if (latestDragPoint) {
    updateFloatingDrag(latestDragPoint.x, latestDragPoint.y, true);
  }
  finishFloatingDrag();
  saveLayoutOrder();
});

featureButtons().forEach((button) => {
  button.addEventListener("click", () => {
    if (layoutEditing) return;
    document.querySelectorAll(".feature-button").forEach((item) => {
      item.classList.remove("selected");
    });
    button.classList.add("selected");
  });

  button.addEventListener("pointerdown", (event) => {
    if (!layoutEditing || event.button !== 0) return;
    event.preventDefault();
    pointerDragButton = button;
    pointerDragStart = { x: event.clientX, y: event.clientY };
  });
});
