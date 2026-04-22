const initialParticipants = [
  { id: 1, name: "Pante", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 2, name: "Marco stagista", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 3, name: "Marta", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 4, name: "FraZanchi", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 5, name: "Sara", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 1, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 6, name: "Crazy", hasReplied: true, fromClub: false, isRace: true, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 7, name: "Paolo", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 8, name: "JC", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 5, carKayaks: 4, notes: "" },
  { id: 9, name: "Matteo R", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 1, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 10, name: "Luigi", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 1, hasCar: true, carPeople: 3, carKayaks: 3, notes: "" },
  { id: 11, name: "Ale Gorla", hasReplied: true, fromClub: false, isRace: true, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 12, name: "Ciocca", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 5, carKayaks: 4, notes: "" },
  { id: 13, name: "ET", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 5, carKayaks: 4, notes: "" },
  { id: 14, name: "Mauro", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 15, name: "Silva the PRESIDENT", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 16, name: "Fabietto", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 17, name: "Monica", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 18, name: "Matteo A", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 4, carKayaks: 4, notes: "" },
  { id: 19, name: "Giuseppe", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 4, carKayaks: 4, notes: "0 bidoni" },
  { id: 20, name: "Max", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 1, hasCar: true, carPeople: 2, carKayaks: 2, notes: "" },
  { id: 21, name: "Claudia", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 1, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 22, name: "Roberto Roma", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 2, carKayaks: 1, notes: "" },
  { id: 23, name: "Annette", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 24, name: "Lambez", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 25, name: "Doc", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 26, name: "Ale Rouge", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 27, name: "RichiZ", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
  { id: 28, name: "Fabione", hasReplied: true, fromClub: true, isRace: false, clubKayaks: 0, hasCar: true, carPeople: 4, carKayaks: 4, notes: "" },
  { id: 29, name: "dottora X2", hasReplied: true, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "x2" },
  { id: 30, name: "Tommaso", hasReplied: false, fromClub: false, isRace: false, clubKayaks: 0, hasCar: false, carPeople: 0, carKayaks: 0, notes: "" },
];

const storageKey = "kayak-team-board-demo";
const config = window.KAYAK_APP_CONFIG || {};
const hasSupabaseConfig =
  typeof config.supabaseUrl === "string" &&
  typeof config.supabaseAnonKey === "string" &&
  config.supabaseUrl &&
  config.supabaseAnonKey;
let supabase = null;

const elements = {
  participantList: document.querySelector("#participant-list"),
  boardList: document.querySelector("#board-list"),
  boardFooter: document.querySelector("#board-footer"),
  summaryGrid: document.querySelector("#summary-grid"),
  searchInput: document.querySelector("#search-input"),
  participantForm: document.querySelector("#participant-form"),
  formTitle: document.querySelector("#form-title"),
  fromClub: document.querySelector("#from-club"),
  isRace: document.querySelector("#is-race"),
  clubKayaks: document.querySelector("#club-kayaks"),
  clubKayaksField: document.querySelector("#club-kayaks-field"),
  hasCar: document.querySelector("#has-car"),
  carPeople: document.querySelector("#car-people"),
  carPeopleField: document.querySelector("#car-people-field"),
  carKayaks: document.querySelector("#car-kayaks"),
  carKayaksField: document.querySelector("#car-kayaks-field"),
  notes: document.querySelector("#notes"),
  closeForm: document.querySelector("#close-form"),
  resetPerson: document.querySelector("#reset-person"),
  exportOutput: document.querySelector("#export-output"),
  copyExport: document.querySelector("#copy-export"),
  exportWhatsapp: document.querySelector("#export-whatsapp"),
  scrollToForm: document.querySelector("#scroll-to-form"),
  storageBadge: document.querySelector("#storage-badge"),
  toggleScreenshotMode: document.querySelector("#toggle-screenshot-mode"),
};

let participants = initialParticipants.map((person) => ({ ...person }));
let activeParticipantId = null;
let filterText = "";
let storageMode = hasSupabaseConfig ? "connected" : "demo";
let storageMessage = hasSupabaseConfig ? "Config Supabase trovata" : "Demo locale";
let screenshotMode = false;

bootstrap();

elements.searchInput.addEventListener("input", (event) => {
  filterText = event.target.value.trim().toLowerCase();
  renderParticipantList();
});

elements.participantForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (activeParticipantId === null) return;

  const updatedParticipant = participants.find((person) => person.id === activeParticipantId);
  if (!updatedParticipant) return;

  const nextParticipant = {
    ...updatedParticipant,
    hasReplied: true,
    fromClub: parseTriState(elements.fromClub.value),
    isRace: parseTriState(elements.isRace.value),
    clubKayaks: normalizeNumber(elements.clubKayaks.value),
    hasCar: elements.hasCar.value === "yes",
    carPeople: normalizeNumber(elements.carPeople.value),
    carKayaks: normalizeNumber(elements.carKayaks.value),
    notes: elements.notes.value.trim(),
  };

  participants = participants.map((person) => (person.id === activeParticipantId ? nextParticipant : person));
  render();
  await persistParticipant(nextParticipant);
});

elements.closeForm.addEventListener("click", () => {
  activeParticipantId = null;
  renderParticipantList();
  renderForm();
});

elements.resetPerson.addEventListener("click", async () => {
  if (activeParticipantId === null) return;
  const initial = initialParticipants.find((person) => person.id === activeParticipantId);
  participants = participants.map((person) => (person.id === activeParticipantId ? { ...initial } : person));
  render();
  await persistParticipant(initial);
});

elements.copyExport.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(elements.exportOutput.value);
    elements.copyExport.textContent = "Copiato";
    window.setTimeout(() => {
      elements.copyExport.textContent = "Copia testo";
    }, 1400);
  } catch (error) {
    elements.copyExport.textContent = "Copia non disponibile";
  }
});

elements.exportWhatsapp.addEventListener("click", () => {
  document.querySelector(".export-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

elements.scrollToForm.addEventListener("click", () => {
  document.querySelector("#editor-panel").scrollIntoView({ behavior: "smooth", block: "start" });
  elements.searchInput.focus();
});

elements.toggleScreenshotMode.addEventListener("click", () => {
  screenshotMode = !screenshotMode;
  document.body.classList.toggle("screenshot-mode", screenshotMode);
  elements.toggleScreenshotMode.textContent = screenshotMode ? "Esci da screenshot" : "Modalita screenshot";
});

elements.fromClub.addEventListener("change", () => {
  updateConditionalFields();
});

elements.hasCar.addEventListener("change", () => {
  updateConditionalFields();
});

async function bootstrap() {
  if (hasSupabaseConfig) {
    const clientReady = await ensureSupabaseClient();

    if (clientReady) {
      supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
      const remoteParticipants = await loadParticipantsFromSupabase();
      if (remoteParticipants && remoteParticipants.length > 0) {
        participants = remoteParticipants;
      } else {
        storageMode = "demo";
        storageMessage = "Supabase vuoto, uso dati iniziali";
        participants = loadParticipantsFromLocal();
      }
    } else {
      storageMode = "demo";
      storageMessage = "Supabase non caricato, uso demo locale";
      participants = loadParticipantsFromLocal();
    }
  } else {
    participants = loadParticipantsFromLocal();
  }

  render();
}

function render() {
  renderSummary();
  renderParticipantList();
  renderBoard();
  renderForm();
  renderExport();
  renderStorageBadge();
}

function renderSummary() {
  const totals = getTotals();
  const cards = [
    { label: "Partecipanti", value: totals.total },
    { label: "Hanno risposto", value: totals.replied },
    { label: "Partono dal club", value: totals.fromClub },
    { label: "Fanno gara", value: totals.race },
    { label: "Canoe richieste al club", value: totals.clubKayaks },
    { label: "Auto disponibili", value: totals.cars },
    { label: "Posti totali", value: totals.carPeople },
    { label: "Kayak caricabili", value: totals.carKayaks },
  ];

  elements.summaryGrid.innerHTML = cards
    .map(
      (card) => `
        <article class="summary-card">
          <span>${card.label}</span>
          <strong>${card.value}</strong>
        </article>
      `
    )
    .join("");
}

function renderParticipantList() {
  const filtered = participants.filter((person) => person.name.toLowerCase().includes(filterText));
  elements.participantList.innerHTML = filtered
    .map((person) => {
      const activeClass = person.id === activeParticipantId ? "active" : "";
      return `
        <button type="button" class="participant-card ${activeClass}" data-person-id="${person.id}">
          <strong>${withNumber(person.id)} ${person.name}</strong>
          <small>${buildParticipantHint(person)}</small>
          <div class="participant-meta">${renderChips(person)}</div>
        </button>
      `;
    })
    .join("");

  elements.participantList.querySelectorAll("[data-person-id]").forEach((button) => {
    button.addEventListener("click", () => {
      activeParticipantId = Number(button.dataset.personId);
      renderParticipantList();
      renderForm();
      elements.participantForm.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderBoard() {
  const totals = getTotals();

  elements.boardList.innerHTML = participants
    .map(
      (person) => `
        <tr class="${person.hasReplied ? "" : "unreplied-row"}">
          <td>${withNumber(person.id)}</td>
          <td class="board-name">${person.name}</td>
          <td>
            <span class="table-badge ${person.hasReplied ? "replied" : "unreplied"}">
              ${person.hasReplied ? "Ha risposto" : "Non ha risposto"}
            </span>
          </td>
          <td>${person.hasReplied ? (person.fromClub ? "Si" : "No") : "-"}</td>
          <td>${person.hasReplied ? (person.isRace ? "Si" : "No") : "-"}</td>
          <td>${person.hasReplied ? person.clubKayaks : "-"}</td>
          <td>${person.hasReplied ? (person.hasCar ? "Si" : "No") : "-"}</td>
          <td>${person.hasReplied && person.hasCar ? person.carPeople : "-"}</td>
          <td>${person.hasReplied && person.hasCar ? person.carKayaks : "-"}</td>
          <td class="muted-cell">${person.notes || "-"}</td>
        </tr>
      `
    )
    .join("");

  elements.boardFooter.innerHTML = `
    <tr>
      <td colspan="2">Totale</td>
      <td>${totals.replied}/${participants.length}</td>
      <td>${totals.fromClub}</td>
      <td>${totals.race}</td>
      <td>${totals.clubKayaks}</td>
      <td>${totals.cars}</td>
      <td>${totals.carPeople}</td>
      <td>${totals.carKayaks}</td>
      <td>-</td>
    </tr>
  `;
}

function renderForm() {
  if (activeParticipantId === null) {
    elements.participantForm.classList.add("hidden");
    return;
  }

  const person = participants.find((entry) => entry.id === activeParticipantId);
  if (!person) return;

  elements.participantForm.classList.remove("hidden");
  elements.formTitle.textContent = `${withNumber(person.id)} ${person.name}`;
  elements.fromClub.value = formatTriState(person.fromClub);
  elements.isRace.value = formatTriState(person.isRace);
  elements.clubKayaks.value = person.clubKayaks;
  elements.hasCar.value = person.hasCar ? "yes" : "no";
  elements.carPeople.value = person.carPeople;
  elements.carKayaks.value = person.carKayaks;
  elements.notes.value = person.notes;
  updateConditionalFields();
}

function renderExport() {
  const header = [
    "Di seguito la lista dei partecipanti da integrare in base a quanto indicato sopra.",
    "@Luca Zucchetti ...in totale a oggi siamo..",
    "PFV SOLO CHI FA GARA LO INDICHI.. e rinvia elenco",
    "SOLO SOLO PER CHI PARTIRA DAL CLUB lo indichi e rinvii l'elenco.",
  ];

  const lines = participants.map((person) => {
    const description = describePerson(person, true);
    return description ? `${withNumber(person.id)} ${person.name}: ${description}` : `${withNumber(person.id)} ${person.name}`;
  });
  elements.exportOutput.value = [...header, ...lines].join("\n");
}

function renderStorageBadge() {
  elements.storageBadge.textContent = storageMessage;
  elements.storageBadge.classList.remove("connected", "demo", "error");
  elements.storageBadge.classList.add(storageMode);
}

function renderChips(person) {
  const chips = [];
  chips.push(chip(person.hasReplied ? "Ha risposto" : "Non ha risposto"));
  if (person.fromClub === true) chips.push(chip("Club"));
  if (person.hasReplied && person.fromClub === false) chips.push(chip("No club"));
  if (person.isRace === true) chips.push(chip("Gara"));
  if (person.hasReplied && person.isRace === false) chips.push(chip("No gara"));
  if (person.clubKayaks > 0) chips.push(chip(`${person.clubKayaks} KClub`));
  if (person.hasCar) chips.push(chip(`Auto ${person.carPeople}P ${person.carKayaks}K`));
  return chips.join("");
}

function chip(text) {
  return `<span class="chip">${text}</span>`;
}

function buildParticipantHint(person) {
  if (!person.hasReplied) return "Non ha ancora risposto al messaggio.";
  if (person.fromClub === true) return "Aggiorna partenza, canoa e trasporto.";
  if (person.hasCar) return "Aggiorna i posti auto disponibili.";
  if (person.isRace === true) return "Controlla che la gara sia indicata.";
  return "Apri la scheda e compila solo se serve.";
}

function describePerson(person, compact = false) {
  if (!person.hasReplied && compact) return "";

  const parts = [];
  if (person.fromClub === true) parts.push("Club");
  if (person.fromClub === false && !compact) parts.push("No Club");
  if (person.isRace === true) parts.push("GARA");
  if (person.isRace === false && !compact) parts.push("No gara");
  if (person.hasCar) parts.push(`A; ${person.carPeople} P; ${person.carKayaks} K`);
  if (person.clubKayaks > 0 || !compact) parts.push(`${person.clubKayaks} KClub`);
  if (person.notes) parts.push(person.notes);

  return parts.join("; ") || "Non ancora aggiornato";
}

async function loadParticipantsFromSupabase() {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("participants")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Supabase load failed", error);
    return null;
  }

  if (!data || data.length === 0) {
    return [];
  }

  storageMode = "connected";
  storageMessage = "Supabase collegato";
  return data.map(mapSupabaseRowToParticipant);
}

async function persistParticipant(participant) {
  if (supabase) {
    const payload = mapParticipantToSupabaseRow(participant);
    const { error } = await supabase.from("participants").update(payload).eq("id", participant.id);
    if (error) {
      console.error("Supabase save failed", error);
      storageMode = "error";
      storageMessage = "Errore salvataggio";
      saveParticipantsToLocal();
      renderStorageBadge();
      return;
    }

    storageMode = "connected";
    storageMessage = "Salvato su Supabase";
    renderStorageBadge();
    return;
  }

  saveParticipantsToLocal();
}

function loadParticipantsFromLocal() {
  if (!hasLocalStorage()) return initialParticipants.map((person) => ({ ...person }));

  try {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return initialParticipants.map((person) => ({ ...person }));
    const parsed = JSON.parse(saved);
    return initialParticipants.map((person) => {
      const match = parsed.find((entry) => entry.id === person.id);
      return match ? { ...person, ...match } : { ...person };
    });
  } catch (error) {
    return initialParticipants.map((person) => ({ ...person }));
  }
}

function saveParticipantsToLocal() {
  if (!hasLocalStorage()) return;
  window.localStorage.setItem(storageKey, JSON.stringify(participants));
  storageMode = "demo";
  storageMessage = "Salvato in locale";
  renderStorageBadge();
}

function hasLocalStorage() {
  try {
    return typeof window.localStorage !== "undefined";
  } catch (error) {
    return false;
  }
}

function getTotals() {
  return participants.reduce(
    (accumulator, person) => {
      accumulator.total += 1;
      if (person.hasReplied) accumulator.replied += 1;
      if (person.fromClub === true) accumulator.fromClub += 1;
      if (person.isRace === true) accumulator.race += 1;
      accumulator.clubKayaks += person.clubKayaks;
      if (person.hasCar) {
        accumulator.cars += 1;
        accumulator.carPeople += person.carPeople;
        accumulator.carKayaks += person.carKayaks;
      }
      return accumulator;
    },
    { total: 0, replied: 0, fromClub: 0, race: 0, clubKayaks: 0, cars: 0, carPeople: 0, carKayaks: 0 }
  );
}

function mapSupabaseRowToParticipant(row) {
  return {
    id: row.id,
    name: row.name,
    hasReplied: row.has_replied,
    fromClub: row.from_club,
    isRace: row.is_race,
    clubKayaks: row.club_kayaks,
    hasCar: row.has_car,
    carPeople: row.car_people,
    carKayaks: row.car_kayaks,
    notes: row.notes || "",
  };
}

function mapParticipantToSupabaseRow(person) {
  return {
    display_order: person.id,
    name: person.name,
    has_replied: person.hasReplied,
    from_club: person.fromClub,
    is_race: person.isRace,
    club_kayaks: person.clubKayaks,
    has_car: person.hasCar,
    car_people: person.carPeople,
    car_kayaks: person.carKayaks,
    notes: person.notes,
    updated_at: new Date().toISOString(),
  };
}

function withNumber(id) {
  return String(id).padStart(2, "0");
}

function normalizeNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : 0;
}

function parseTriState(value) {
  if (value === "yes") return true;
  if (value === "no") return false;
  return false;
}

function formatTriState(value) {
  return value === true ? "yes" : "no";
}

function updateConditionalFields() {
  const fromClub = elements.fromClub.value;
  const hasCar = elements.hasCar.value;

  elements.clubKayaksField.classList.toggle("hidden-field", fromClub === "no");
  elements.carPeopleField.classList.toggle("hidden-field", hasCar !== "yes");
  elements.carKayaksField.classList.toggle("hidden-field", hasCar !== "yes");
}

async function ensureSupabaseClient() {
  if (typeof window.supabase !== "undefined") return true;

  const existingScript = document.querySelector('script[data-supabase-client="true"]');
  if (existingScript) {
    return new Promise((resolve) => {
      existingScript.addEventListener("load", () => resolve(typeof window.supabase !== "undefined"), { once: true });
      existingScript.addEventListener("error", () => resolve(false), { once: true });
      window.setTimeout(() => resolve(typeof window.supabase !== "undefined"), 4000);
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.async = true;
    script.dataset.supabaseClient = "true";
    script.onload = () => resolve(typeof window.supabase !== "undefined");
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
    window.setTimeout(() => resolve(typeof window.supabase !== "undefined"), 4000);
  });
}
