// ===== 1. Find the HTML elements we need (using their id "name tags") =====
const sheet = document.getElementById('expense-sheet');
const sheetTitle = document.getElementById('sheet-title');
const sheetClose = document.getElementById('sheet-close');
const form = document.getElementById('expense-form');
const amountField = document.getElementById('amount-field');
const amountInput = document.getElementById('amount');
const amountError = document.getElementById('amount-error');
const categoryChips = document.getElementById('category-chips');
const dateInput = document.getElementById('date');
const noteInput = document.getElementById('note');
const noteCount = document.getElementById('note-count');
const submitBtn = document.getElementById('submit-btn');
const deleteArea = document.getElementById('delete-area');
const deleteBtn = document.getElementById('delete-btn');
const deleteConfirm = document.getElementById('delete-confirm');
const deleteYes = document.getElementById('delete-yes');
const deleteNo = document.getElementById('delete-no');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toast-text');
const toastUndo = document.getElementById('toast-undo');
const toastVinyl = document.getElementById('toast-vinyl');
const mottoBtn = document.getElementById('motto');
const recap = document.getElementById('recap');
const recapTitle = document.getElementById('recap-title');
const recapSubtitle = document.getElementById('recap-subtitle');
const recapKept = document.getElementById('recap-kept');
const recapBudget = document.getElementById('recap-budget');
const recapBudgetFill = document.getElementById('recap-budget-fill');
const recapSpentOf = document.getElementById('recap-spent-of');
const recapBudgetOf = document.getElementById('recap-budget-of');
const recapSums = document.getElementById('recap-sums');
const recapMotto = document.getElementById('recap-motto');
const recapStart = document.getElementById('recap-start');
const recapContent = document.getElementById('recap-content');
const recapChip = document.getElementById('recap-chip');
const recapTicket = document.getElementById('recap-ticket');
const recapBand = document.getElementById('recap-band');
const recapKeptLabel = document.getElementById('recap-kept-label');
const recapBtn = document.getElementById('recap-btn');
const disco = document.getElementById('disco');
const flecks = document.getElementById('flecks');
const budgetBox = document.getElementById('budget-box');
const budgetFill = document.getElementById('budget-fill');
const budgetOf = document.getElementById('budget-of');
const budgetLeft = document.getElementById('budget-left');
const settingsSheet = document.getElementById('settings-sheet');
const settingsBtn = document.getElementById('settings-btn');
const settingsClose = document.getElementById('settings-close');
const budgetInput = document.getElementById('budget');
const budgetField = document.getElementById('budget-field');
const budgetError = document.getElementById('budget-error');
const backupReminder = document.getElementById('backup-reminder');
const backupLast = document.getElementById('backup-last');
const list = document.getElementById('expense-list');
const totalEl = document.getElementById('total');
const totalLabel = document.getElementById('total-label');
const earnedLabel = document.getElementById('earned-label');
const earnedEl = document.getElementById('earned');
const spentLabel = document.getElementById('spent-label');
const spentEl = document.getElementById('spent');
const listFilter = document.getElementById('list-filter');
const amountPrefix = document.getElementById('amount-prefix');
const deleteQuestion = document.getElementById('delete-question');
const openingSheet = document.getElementById('opening-sheet');
const openingForm = document.getElementById('opening-form');
const openingText = document.getElementById('opening-text');
const openingField = document.getElementById('opening-field');
const openingAmount = document.getElementById('opening-amount');
const openingError = document.getElementById('opening-error');
const openingSkip = document.getElementById('opening-skip');
const actualBalanceInput = document.getElementById('actual-balance');
const balanceField = document.getElementById('balance-field');
const balanceError = document.getElementById('balance-error');
const balanceStatus = document.getElementById('balance-status');
const balanceSaveBtn = document.getElementById('balance-save');
const emptyMessage = document.getElementById('empty-message');
const liveBadge = document.getElementById('live-badge');
const liveLabel = document.getElementById('live-label');
const filterMonth = document.getElementById('filter-month');
const filterText = document.getElementById('filter-text');
const filterClear = document.getElementById('filter-clear');
const speakerPanel = document.getElementById('speaker-panel');
const cones = document.getElementById('cones');
const recordLabel = document.getElementById('record-label');
const pokerChip = document.getElementById('poker-chip');
const monkeyPatch = document.getElementById('monkey-patch');
const monkeyTag = document.getElementById('monkey-tag');
const monkeyLine = document.getElementById('monkey-line');
const peekBubble = document.getElementById('peek-bubble');
const addBtn = document.getElementById('add-btn');
const exportMonth = document.getElementById('export-month');
const exportBtn = document.getElementById('export-btn');
const backupStatus = document.getElementById('backup-status');
const importBtn = document.getElementById('import-btn');
const importFile = document.getElementById('import-file');
const importPreview = document.getElementById('import-preview');
const importSummary = document.getElementById('import-summary');
const importProblems = document.getElementById('import-problems');
const importMergeBtn = document.getElementById('import-merge');
const importReplaceBtn = document.getElementById('import-replace');
const importCancelBtn = document.getElementById('import-cancel');
const transferTypeLabel = document.getElementById('entry-transfer-label');
const transferTypeRadio = document.getElementById('entry-transfer');
const directionGroup = document.getElementById('direction-group');
const categoryLegend = document.getElementById('category-legend');
const moveWarning = document.getElementById('move-warning');
const networthBtn = document.getElementById('networth');
const holdingsBtn = document.getElementById('holdings-btn');
const holdingsSheet = document.getElementById('holdings-sheet');
const holdingsClose = document.getElementById('holdings-close');
const holdingsSummary = document.getElementById('holdings-summary');
const holdingsList = document.getElementById('holdings-list');
const holdingsEmpty = document.getElementById('holdings-empty');
const holdingsMoveBtn = document.getElementById('holdings-move');
const holdingsAddBtn = document.getElementById('holdings-add');
const holdingSheet = document.getElementById('holding-sheet');
const holdingForm = document.getElementById('holding-form');
const holdingTitle = document.getElementById('holding-title');
const holdingClose = document.getElementById('holding-close');
const holdingNameInput = document.getElementById('holding-name');
const holdingNameError = document.getElementById('holding-name-error');
const holdingKindChips = document.getElementById('holding-kind-chips');
const holdingRate = document.getElementById('holding-rate');
const holdingRateField = document.getElementById('holding-rate-field');
const holdingRateError = document.getElementById('holding-rate-error');
const holdingTaxed = document.getElementById('holding-taxed');
const holdingMatures = document.getElementById('holding-matures');
const holdingMaturesHint = document.getElementById('holding-matures-hint');
const holdingExistingSection = document.getElementById('holding-existing-section');
const holdingExisting = document.getElementById('holding-existing');
const holdingExistingField = document.getElementById('holding-existing-field');
const holdingExistingError = document.getElementById('holding-existing-error');
const holdingValueSection = document.getElementById('holding-value-section');
const holdingValueLine = document.getElementById('holding-value-line');
const holdingActual = document.getElementById('holding-actual');
const holdingActualField = document.getElementById('holding-actual-field');
const holdingActualError = document.getElementById('holding-actual-error');
const holdingActualSave = document.getElementById('holding-actual-save');
const holdingActualStatus = document.getElementById('holding-actual-status');
const holdingWithdrawBtn = document.getElementById('holding-withdraw');
const holdingRemoveArea = document.getElementById('holding-remove-area');
const holdingRemoveBtn = document.getElementById('holding-remove');
const holdingRemoveHint = document.getElementById('holding-remove-hint');
const holdingRemoveConfirm = document.getElementById('holding-remove-confirm');
const holdingRemoveQuestion = document.getElementById('holding-remove-question');
const holdingRemoveYes = document.getElementById('holding-remove-yes');
const holdingRemoveNo = document.getElementById('holding-remove-no');
const holdingSubmit = document.getElementById('holding-submit');
const goalCard = document.getElementById('goal-card');
const goalsBtn = document.getElementById('goals-btn');
const goalsSheet = document.getElementById('goals-sheet');
const goalsClose = document.getElementById('goals-close');
const goalsList = document.getElementById('goals-list');
const goalsEmpty = document.getElementById('goals-empty');
const goalsAddBtn = document.getElementById('goals-add');
const goalSheet = document.getElementById('goal-sheet');
const goalForm = document.getElementById('goal-form');
const goalTitle = document.getElementById('goal-title');
const goalClose = document.getElementById('goal-close');
const goalDetails = document.getElementById('goal-details');
const goalNameInput = document.getElementById('goal-name');
const goalNameError = document.getElementById('goal-name-error');
const goalAmountLabel = document.getElementById('goal-amount-label');
const goalAmountInput = document.getElementById('goal-amount');
const goalAmountField = document.getElementById('goal-amount-field');
const goalAmountHint = document.getElementById('goal-amount-hint');
const goalAmountError = document.getElementById('goal-amount-error');
const goalDeadlineInput = document.getElementById('goal-deadline');
const goalSubmit = document.getElementById('goal-submit');
const goalRemoveArea = document.getElementById('goal-remove-area');
const goalRemoveBtn = document.getElementById('goal-remove');
const goalRemoveConfirm = document.getElementById('goal-remove-confirm');
const goalRemoveYes = document.getElementById('goal-remove-yes');
const goalRemoveNo = document.getElementById('goal-remove-no');
const recapGoal = document.getElementById('recap-goal');

// ===== 2. The categories: ONE list per type (the chips, the cones and CSV import all use them) =====
const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Nights out', 'School', 'Other'];
const INCOME_CATEGORIES = [
  'Allowance', 'Salary', 'Internship', 'Side hustle', 'Interest/dividends', 'Gift', 'Sold something', 'Other',
];

// A transfer moves money between your cash and a holding (see 2c). It isn't money in or out:
// it changes the cash balance, but never Earned / Spent, the budget, the record or the recap.
// Its category is always this; which holding it is and which way it goes are in
// entry.holding (the holding's id) and entry.direction ('in' = cash -> holding, 'out' = holding -> cash).
const TRANSFER = 'Transfer';

// "Adjust balance" (in settings) logs the difference under this category, as income or expense.
// Adjustments count in the balance, but not in the cones, the budget or "Earned / Spent".
const ADJUSTMENT = 'Adjustment';

// The chips for a type: 'expense' or 'income'
function categoriesFor(type) {
  return type === 'income' ? INCOME_CATEGORIES : CATEGORIES;
}

function isAdjustment(entry) {
  return entry.category === ADJUSTMENT;
}

// Old names that were renamed. Saved expenses, saved filters and imported CSVs are updated.
const RENAMED_CATEGORIES = { Entertainment: 'Nights out' };

// ===== 2b. Storage: save and load with localStorage =====
// localStorage is a small storage area in the browser. It only stores TEXT,
// so we turn our array into JSON text to save it, and back into an array to load it.
const STORAGE_KEY = 'expenses';

function loadExpenses() {
  try {
    const text = localStorage.getItem(STORAGE_KEY); // null if nothing saved yet
    const data = JSON.parse(text);
    // Only trust it if it really is an array. Otherwise start fresh.
    if (!Array.isArray(data)) return [];

    // One-time updates, then save once:
    // - "Entertainment" is now "Nights out";
    // - every entry has a type ('expense' or 'income'). Entries from before income existed are expenses.
    let changed = false;
    for (const entry of data) {
      if (RENAMED_CATEGORIES[entry.category]) {
        entry.category = RENAMED_CATEGORIES[entry.category];
        changed = true;
      }
      if (entry.type !== 'expense' && entry.type !== 'income' && entry.type !== 'transfer') {
        entry.type = 'expense';
        changed = true;
      }
    }
    if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  } catch (error) {
    // Broken JSON, or storage blocked (e.g. some private windows):
    // don't crash, just start with an empty list.
    console.warn('Could not load saved expenses:', error);
    return [];
  }
}

function saveExpenses(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (error) {
    // A toast instead of alert(): some in-app browsers block alert(), and it stops everything
    showToast("Can't save on this browser");
    console.warn('Could not save expenses:', error);
  }
}

// The filter choice is saved too, so the app opens the way you left it.
// It's only a convenience, so if anything goes wrong we quietly fall back to the defaults.
// month: which month the screen shows ("all" from older versions becomes the current month,
// see updateMonthOptions). category: the speaker cone that's picked, or "all".
// type: the All | Expenses | Income switch above the list ('all', 'expense' or 'income').
const FILTERS_KEY = 'filters';
const NO_FILTERS = { month: 'all', category: 'all', type: 'all' };

function loadFilters() {
  try {
    const data = JSON.parse(localStorage.getItem(FILTERS_KEY));
    if (data && typeof data.month === 'string' && typeof data.category === 'string') {
      data.category = RENAMED_CATEGORIES[data.category] || data.category;
      if (!['all', 'expense', 'income'].includes(data.type)) data.type = 'all'; // saved before income existed
      return data;
    }
  } catch (error) {
    // ignore: we'll just show everything
  }
  return { ...NO_FILTERS };
}

function saveFilters(value) {
  try {
    localStorage.setItem(FILTERS_KEY, JSON.stringify(value));
  } catch (error) {
    // ignore: not being able to remember a filter isn't worth an alert
  }
}

// When "All months" was last exported (a full backup), as milliseconds since 1970. null = never.
const LAST_BACKUP_KEY = 'lastBackup';

function loadLastBackup() {
  try {
    const value = Number(localStorage.getItem(LAST_BACKUP_KEY));
    return value > 0 ? value : null;
  } catch (error) {
    return null;
  }
}

function saveLastBackup(time) {
  try {
    localStorage.setItem(LAST_BACKUP_KEY, String(time));
  } catch (error) {
    // not being able to remember this only means the reminder may show again
  }
}

// Asks the browser to keep this app's storage even when the phone runs low on space.
// Without it, a browser may clear "unimportant" site data, and your expenses with it.
// Some browsers grant it straight away (often for installed apps), some decide by how much
// you use the app, some don't support it; in every case the app works the same.
async function askToKeepStorage() {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) {
      await navigator.storage.persist();
    }
  } catch (error) {
    // not supported here: nothing to do
  }
}

// The opening balance: what you had before the first entry, { amount, date }. null = not asked yet.
// Balance = opening amount + all income - all expenses.
const OPENING_KEY = 'openingBalance';

function loadOpening() {
  try {
    const data = JSON.parse(localStorage.getItem(OPENING_KEY));
    if (data && Number.isFinite(data.amount)) return { amount: data.amount, date: String(data.date || '') };
  } catch (error) {
    // broken or blocked: treat as not set
  }
  return null;
}

function saveOpening(value) {
  try {
    localStorage.setItem(OPENING_KEY, JSON.stringify(value));
  } catch (error) {
    showToast("Can't save on this browser");
  }
}

// The monthly budget: a number of pesos, or null when there's none (the key is then removed).
const BUDGET_KEY = 'budget';

function loadBudget() {
  try {
    const value = Number(localStorage.getItem(BUDGET_KEY));
    return value > 0 ? value : null; // missing, 0 or rubbish = no budget
  } catch (error) {
    return null;
  }
}

// Returns false if the browser wouldn't save it
function saveBudget(value) {
  try {
    if (value === null) localStorage.removeItem(BUDGET_KEY);
    else localStorage.setItem(BUDGET_KEY, String(value));
    return true;
  } catch (error) {
    return false;
  }
}

// ===== 2c. Holdings: money that's still yours, but not cash (a bank, MP2, bonds, a fund) =====
// Each holding looks like:
//   { id, name, kind, rate, taxed, created, existing, actual, closed, matures }
// - matures: the day it can be taken out without losing interest (MP2: 5 years), or null.
// - kind: one of HOLDING_KINDS. rate: % a year (7.12). taxed: true = 20% of the interest is withheld.
// - created: the day it was added. existing: what was already in it then (not taken from cash).
// - actual: the last real value you typed in { value, date, time }, or null. The estimate grows
//   from it. time = when it was typed (milliseconds), to tell which same-day transfers it includes.
// - closed: true once it's emptied and closed. It's kept so old transfers still show its name.
// Money moves in and out with transfer entries in the expenses array (see TRANSFER).
const HOLDINGS_KEY = 'holdings';
const HOLDING_KINDS = ['Bank', 'MP2', 'Bonds (RTB)', 'Fund', 'Other'];
// Interest withheld on bank deposits and bonds in the Philippines (MP2 dividends are tax-free)
const WITHHOLDING_TAX = 0.2;
const TAXED_BY_DEFAULT = ['Bank', 'Bonds (RTB)'];

// Checks one holding read from storage or a file. Returns a clean copy, or null if it's broken.
function cleanHolding(data) {
  if (!data || typeof data !== 'object') return null;
  const id = String(data.id ?? '');
  const name = String(data.name ?? '').trim().slice(0, 40);
  if (!/^[\w-]{1,40}$/.test(id) || !name) return null;
  const rate = Number(data.rate);
  const existing = Number(data.existing);
  const created = String(data.created ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(created)) return null;
  let actual = null;
  if (data.actual && Number.isFinite(Number(data.actual.value)) && /^\d{4}-\d{2}-\d{2}$/.test(String(data.actual.date))) {
    actual = { value: Number(data.actual.value), date: String(data.actual.date) };
    if (Number.isFinite(data.actual.time)) actual.time = data.actual.time;
  }
  return {
    id,
    name,
    kind: HOLDING_KINDS.includes(data.kind) ? data.kind : 'Other',
    rate: Number.isFinite(rate) && rate >= 0 && rate <= 100 ? rate : 0,
    taxed: Boolean(data.taxed),
    created,
    existing: Number.isFinite(existing) && existing >= 0 ? existing : 0,
    actual,
    closed: Boolean(data.closed),
    // When it can be taken out without losing interest ("YYYY-MM-DD"), or null (any time)
    matures: /^\d{4}-\d{2}-\d{2}$/.test(String(data.matures ?? '')) ? String(data.matures) : null,
  };
}

function loadHoldings() {
  try {
    const data = JSON.parse(localStorage.getItem(HOLDINGS_KEY));
    if (!Array.isArray(data)) return [];
    return data.map(cleanHolding).filter(Boolean);
  } catch (error) {
    console.warn('Could not load saved holdings:', error);
    return [];
  }
}

function saveHoldings(value) {
  try {
    localStorage.setItem(HOLDINGS_KEY, JSON.stringify(value));
  } catch (error) {
    showToast("Can't save on this browser");
    console.warn('Could not save holdings:', error);
  }
}

// ===== 2d. Goals: a target to reach, and whether you're on track =====
// Each goal looks like:
//   { id, name, kind, amount, measure, start, created, deadline, reached, celebrated }
// - kind 'reach': get to `amount` ("₱60,000"). kind 'add': gain `amount` on top of `start`
//   ("+₱10,000"), where start is what the measure was on the day the goal was made.
// - measure: what counts: 'networth' (cash + holdings), 'invested' (holdings only) or 'cash'.
// - deadline: "YYYY-MM-DD" or null. reached: the day it was first reached, or null.
// - celebrated: the disco ball has been shown for it (once).
const GOALS_KEY = 'goals';
const GOAL_MEASURES = { networth: 'Net worth', invested: 'Invested only', cash: 'Cash only' };
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function cleanGoal(data) {
  if (!data || typeof data !== 'object') return null;
  const id = String(data.id ?? '');
  const name = String(data.name ?? '').trim().slice(0, 40);
  const amount = Number(data.amount);
  const start = Number(data.start);
  const created = String(data.created ?? '');
  if (!/^[\w-]{1,40}$/.test(id) || !name || !(amount > 0) || !DATE_RE.test(created)) return null;
  const deadline = DATE_RE.test(String(data.deadline ?? '')) ? String(data.deadline) : null;
  const reached = DATE_RE.test(String(data.reached ?? '')) ? String(data.reached) : null;
  return {
    id,
    name,
    kind: data.kind === 'add' ? 'add' : 'reach',
    amount: Math.round(amount * 100) / 100,
    measure: GOAL_MEASURES[data.measure] ? data.measure : 'networth',
    start: Number.isFinite(start) ? start : 0,
    created,
    deadline,
    reached,
    celebrated: Boolean(data.celebrated),
  };
}

function loadGoals() {
  try {
    const data = JSON.parse(localStorage.getItem(GOALS_KEY));
    return Array.isArray(data) ? data.map(cleanGoal).filter(Boolean) : [];
  } catch (error) {
    console.warn('Could not load saved goals:', error);
    return [];
  }
}

function saveGoals(value) {
  try {
    localStorage.setItem(GOALS_KEY, JSON.stringify(value));
  } catch (error) {
    showToast("Can't save on this browser");
    console.warn('Could not save goals:', error);
  }
}

// ===== 3. State: the app's data =====
// Every entry looks like: { id, type, amount, category, date, note }
// type is 'expense' (money out), 'income' (money in) or 'transfer' (cash <-> a holding, which also
// has holding and direction, see TRANSFER); amount is always positive.
// (The array is still called "expenses", and saved under the "expenses" key, from before income existed.)
// We start with whatever was saved last time.
let expenses = loadExpenses();

// Which expense the sheet is editing right now. null = it's adding a new one (or closed).
let editingId = null;

// What the screen shows. month looks like "2026-11" (the first 7 characters of a date),
// category like "Food" ("all" = every category).
let filters = loadFilters();

// The monthly budget in pesos, or null
let budget = loadBudget();

// The opening balance { amount, date }, or null when it hasn't been asked yet
let opening = loadOpening();

// Your holdings (see 2c)
let holdings = loadHoldings();

// Your goals (see 2d)
let goals = loadGoals();

// ===== 4. Helpers =====

// Today's date as "YYYY-MM-DD" in YOUR time zone.
// (toISOString() uses UTC time, which could give yesterday's date in the Philippines before 8 AM.)
function todayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // months start at 0 in JS
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// A unique id, so we can later find the exact expense to edit or delete.
function makeId() {
  return Date.now() + '-' + Math.random().toString(36).slice(2, 6);
}

// Formats a number as Philippine pesos, e.g. 10000 -> "₱10,000.00".
// Intl.NumberFormat is built into the browser, so we don't write this by hand.
const pesoFormatter = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
function formatPeso(amount) {
  return pesoFormatter.format(amount);
}

// Whole pesos, e.g. 2849.5 -> "₱2,850". Only for the big total on the lightbox;
// everywhere else keeps the centavos.
const wholePesoFormatter = new Intl.NumberFormat('en-PH', {
  style: 'currency', currency: 'PHP', maximumFractionDigits: 0,
});
function formatWholePeso(amount) {
  return wholePesoFormatter.format(amount);
}

// Rows: centavos only when there are some. 185 -> "₱185", 49.5 -> "₱49.50".
function formatRowPeso(amount) {
  return Math.round(amount * 100) % 100 === 0 ? formatWholePeso(amount) : formatPeso(amount);
}

// A money amount that can be below zero, in whole pesos: -1250 -> "−₱1,250" (a real minus sign).
// Under ₱1 keeps the centavos, so a tiny amount doesn't show as "₱0".
function formatBalance(amount) {
  const size = Math.abs(amount);
  const text = size > 0 && size < 1 ? formatPeso(size) : formatWholePeso(size);
  return amount < 0 && text !== formatWholePeso(0) ? `−${text}` : text;
}

// Money in / out with its sign: "+₱16,200", "−₱2,849", or "₱0"
function formatIn(amount) {
  return amount > 0 ? `+${formatWholePeso(amount)}` : formatWholePeso(0);
}
function formatOut(amount) {
  return amount > 0 ? `−${formatWholePeso(amount)}` : formatWholePeso(0);
}

// What an entry does to your cash: + for income, - for an expense.
// A transfer into a holding takes cash out (-); one back from a holding puts it back (+).
function signedAmount(entry) {
  if (entry.type === 'transfer') return entry.direction === 'out' ? entry.amount : -entry.amount;
  return entry.type === 'income' ? entry.amount : -entry.amount;
}

// The balance: the opening amount plus every entry. With a month ("2026-10"): the balance at
// the end of that month (entries up to and including it). Dates are text, so "<=" compares them.
function balanceAt(monthKey) {
  const start = opening ? opening.amount : 0;
  return expenses
    .filter((e) => !monthKey || monthOf(e) <= monthKey)
    .reduce((sum, e) => sum + signedAmount(e), start);
}

// "Expense" / "Income" / "Transfer", for labels
function typeName(entry) {
  if (entry?.type === 'transfer') return 'Transfer';
  return entry?.type === 'income' ? 'Income' : 'Expense';
}

// ----- Holdings: what each one is worth -----

function findHolding(id) {
  return holdings.find((h) => h.id === id) || null;
}

// The holding's name, for a transfer row. (A holding missing from this phone still gets a name.)
function holdingName(id) {
  return findHolding(id)?.name ?? 'a holding';
}

// The holdings you can still move money in and out of
function activeHoldings() {
  return holdings.filter((h) => !h.closed);
}

// Days from one "YYYY-MM-DD" to another, read in local time (never below 0)
function daysBetween(from, to) {
  const [y1, m1, d1] = from.split('-').map(Number);
  const [y2, m2, d2] = to.split('-').map(Number);
  return Math.max(0, Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 86400000));
}

// The last day of a month: "2026-02" -> "2026-02-28"
function endOfMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const last = new Date(year, month, 0).getDate(); // day 0 of next month = last day of this one
  return `${monthKey}-${String(last).padStart(2, '0')}`;
}

// How much 1 peso grows to in `days` at the holding's rate (after tax if it's taxed).
// The rate is treated as what you earn in a full year, spread smoothly over the days:
// after exactly 365 days you have exactly the rate. (A bank that adds interest daily pays a
// little more than its quoted rate, so this runs slightly low; MP2 only credits once a year,
// so between dividends this runs ahead of the Pag-IBIG app. "Actual value" corrects both.)
function growth(holding, days) {
  const rate = (holding.rate / 100) * (holding.taxed ? 1 - WITHHOLDING_TAX : 1);
  return (1 + rate) ** (days / 365);
}

// The holding's transfers up to a date (inclusive)
function holdingTransfers(holdingId, upTo) {
  return expenses.filter((e) => e.type === 'transfer' && e.holding === holdingId && e.date <= upTo);
}

// The ESTIMATED value of a holding on a date ("YYYY-MM-DD"):
// start from the last actual value you typed (or what was in it when you added it), let it grow,
// then add every transfer in (and take away every transfer out) since, each growing from its own day.
function holdingValue(holding, onDate) {
  // The starting point: the actual value, if it's from on or before this date
  const base = holding.actual && holding.actual.date <= onDate
    ? holding.actual
    : { value: holding.created <= onDate ? holding.existing : 0, date: holding.created };
  let value = base.value * growth(holding, daysBetween(base.date, onDate));
  for (const t of holdingTransfers(holding.id, onDate)) {
    // An actual value already includes the transfers before its day, and the ones on its day
    // that were made before you typed it (base.time; without one, all of that day's)
    if (base === holding.actual) {
      if (t.date < base.date) continue;
      if (t.date === base.date && !((createdTime(t) ?? 0) > (base.time ?? Infinity))) continue;
    }
    const sign = t.direction === 'out' ? -1 : 1;
    value += sign * t.amount * growth(holding, daysBetween(t.date, onDate));
  }
  return Math.round(value * 100) / 100;
}

// What you've put in so far: what was already there, plus money moved in, minus money taken out
function holdingPutIn(holding, onDate) {
  return holdingTransfers(holding.id, onDate).reduce(
    (sum, t) => sum + (t.direction === 'out' ? -t.amount : t.amount),
    holding.created <= onDate ? holding.existing : 0
  );
}

// Every holding's estimated value added up, on a date
function investedAt(onDate) {
  return holdings.reduce((sum, h) => sum + holdingValue(h, onDate), 0);
}

// The date the screen is "on": today for the current month, the month's last day for an earlier one
function screenDate() {
  return filters.month === currentMonth() ? todayString() : endOfMonth(filters.month);
}

// A gain or loss with its sign: "+₱160", "−₱40", "₱0"
function formatGain(amount) {
  const rounded = Math.round(amount);
  if (rounded > 0) return `+${formatWholePeso(rounded)}`;
  if (rounded < 0) return `−${formatWholePeso(-rounded)}`;
  return formatWholePeso(0);
}

// The day money first went into a holding: the day it was added (if something was already in
// it), or its first transfer in. null = nothing in it yet.
function heldSince(holding) {
  const dates = holdingTransfers(holding.id, '9999-12-31')
    .filter((t) => t.direction !== 'out')
    .map((t) => t.date);
  if (holding.existing > 0) dates.push(holding.created);
  return dates.length ? dates.sort()[0] : null;
}

// "Held 12 days", "Held 4 months", "Held 1 yr 3 mo", or "Nothing in it yet".
// Months are counted by the calendar (Jan 15 -> Mar 14 is 1 month), like a person would.
function heldText(holding) {
  const since = heldSince(holding);
  if (!since) return 'Nothing in it yet';
  const today = todayString();
  if (since > today) return 'Starts ' + dayLabel(since);
  const [y1, m1, d1] = since.split('-').map(Number);
  const [y2, m2, d2] = today.split('-').map(Number);
  const months = (y2 - y1) * 12 + (m2 - m1) - (d2 < d1 ? 1 : 0);
  if (months < 1) {
    const days = daysBetween(since, today);
    if (days === 0) return 'Held since today';
    return days === 1 ? 'Held 1 day' : `Held ${days} days`;
  }
  if (months < 12) return months === 1 ? 'Held 1 month' : `Held ${months} months`;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest ? `Held ${years} yr ${rest} mo` : `Held ${years} ${years === 1 ? 'year' : 'years'}`;
}

// Is the holding still locked on this date? (It has a maturity date that hasn't come yet)
function isLocked(holding, onDate) {
  return Boolean(holding.matures) && holding.matures > onDate;
}

// "2032-01-15" -> "Jan 2032"
function monthYear(dateString) {
  const [year, month] = dateString.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-PH', { month: 'short', year: 'numeric' });
}

// "Matures Jan 2032", "Matured", or '' (no maturity date)
function maturesText(holding) {
  if (!holding.matures) return '';
  return isLocked(holding, todayString()) ? `Matures ${monthYear(holding.matures)}` : 'Matured';
}

// A date n years later: "2027-01-15" + 5 -> "2032-01-15" (Feb 29 becomes Feb 28)
function addYears(dateString, years) {
  const [year, month, day] = dateString.split('-').map(Number);
  const target = new Date(year + years, month - 1, day);
  if (target.getMonth() !== month - 1) target.setDate(0); // Feb 29 in a non-leap year
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;
}

// ----- Goals: progress, pace and the estimated finish -----

const DAYS_PER_MONTH = 365 / 12; // 30.4: an average month, for "per month" maths

// Your cash at the end of a day: the opening amount plus every entry up to that date
function cashOn(date) {
  return expenses
    .filter((e) => e.date <= date)
    .reduce((sum, e) => sum + signedAmount(e), opening ? opening.amount : 0);
}

// What a goal's measure was on a date: cash, holdings, or both
function measureAt(measure, date) {
  if (measure === 'cash') return cashOn(date);
  if (measure === 'invested') return investedAt(date);
  return cashOn(date) + investedAt(date);
}

// A date `days` days from another: "2026-12-02" + 30 -> "2027-01-01"
function addDays(dateString, days) {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day + Math.round(days));
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

// The first day the app has anything about your money: the opening balance, an entry, a holding
function firstDataDate() {
  const dates = [...expenses.map((e) => e.date), ...holdings.map((h) => h.created)];
  if (opening?.date) dates.push(opening.date);
  return dates.length ? dates.sort()[0] : null;
}

const PACE_WINDOW_DAYS = 91; // about 3 months
const PACE_MIN_DAYS = 14;    // less than 2 weeks of data is too little to guess from

// How much the measure grew per month lately: over the last 3 months, or since your first data
// if that's shorter. Moving money into a holding doesn't count for net worth (it's the same
// money); interest it earns does. Returns { perMonth, from }, or null with under 2 weeks of data.
function goalPace(measure) {
  const today = todayString();
  const first = firstDataDate();
  if (!first) return null;
  const windowStart = addDays(today, -PACE_WINDOW_DAYS);
  const from = first > windowStart ? first : windowStart;
  const days = daysBetween(from, today);
  if (days < PACE_MIN_DAYS) return null;
  const change = measureAt(measure, today) - measureAt(measure, from);
  return { perMonth: (change / days) * DAYS_PER_MONTH, from, short: from !== windowStart };
}

// How far along a goal is: { done, of } in pesos.
// Reach ₱60,000: done = where you are now. Add +₱10,000: done = how much it's grown since the start.
function goalProgress(goal, date = todayString()) {
  const now = measureAt(goal.measure, date);
  return goal.kind === 'add'
    ? { done: now - goal.start, of: goal.amount }
    : { done: now, of: goal.amount };
}

// "early March", "mid-March", "late March" (with the year when it isn't this year)
function whenText(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  const name = new Date(year, month - 1, 1).toLocaleDateString('en-PH', { month: 'long' });
  const part = day <= 10 ? 'early ' : day <= 20 ? 'mid-' : 'late ';
  return `${part}${name}${year === new Date().getFullYear() ? '' : ` ${year}`}`;
}

// "Apr 30" (with the year when it isn't this year)
function shortDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-PH', {
    month: 'short', day: 'numeric', year: year === new Date().getFullYear() ? undefined : 'numeric',
  });
}

// Everything the screens say about a goal, worked out in one place
function goalStatus(goal) {
  const today = todayString();
  const { done, of } = goalProgress(goal);
  const remaining = Math.max(of - done, 0);
  const percent = goal.reached ? 1 : of > 0 ? Math.min(Math.max(done / of, 0), 1) : 0;
  const pace = goalPace(goal.measure);
  const perMonth = pace ? pace.perMonth : null;

  // At this pace, when will it be done? (Not if the pace is flat or going down, or 10+ years away)
  let finish = null;
  if (remaining > 0 && perMonth > 0) {
    const days = (remaining / perMonth) * DAYS_PER_MONTH;
    if (days <= 3650) finish = addDays(today, Math.max(days, 1));
  }

  const status = { done, of, remaining, percent, pace, perMonth, finish, reached: goal.reached };
  if (goal.deadline) {
    status.deadlinePassed = goal.deadline < today;
    const monthsLeft = Math.max(daysBetween(today, goal.deadline), 1) / DAYS_PER_MONTH;
    status.needPerMonth = remaining / monthsLeft;
    status.onTrack = remaining <= 0 || (perMonth !== null && perMonth * monthsLeft >= remaining);
    status.behindBy = perMonth === null ? null : Math.max(remaining - Math.max(perMonth, 0) * monthsLeft, 0);

    // Money that counts toward the goal but is locked past the deadline (e.g. MP2 until 2032)
    if (goal.measure !== 'cash') {
      const lockedOnes = holdings.filter((h) => !h.closed && h.matures && h.matures > goal.deadline);
      const locked = lockedOnes.reduce((sum, h) => sum + holdingValue(h, today), 0);
      if (locked >= 1) {
        status.lockedNote = lockedOnes.length === 1
          ? `${formatBalance(locked)} of this is in ${lockedOnes[0].name} until ${monthYear(lockedOnes[0].matures)}.`
          : `${formatBalance(locked)} of this is in holdings that mature after ${shortDate(goal.deadline)}.`;
      }
    }
  }
  return status;
}

// The goal's one-line summary, for the home card and the Goals list:
// "On track · mid-March", "Behind by ₱1,200", "At this pace: late June", "Reached Mar 14"…
function goalLine(goal, status = goalStatus(goal)) {
  if (status.reached) return `Reached ${shortDate(status.reached)}`;
  const toGo = `${formatBalance(status.remaining)} to go`;
  if (status.deadlinePassed) return `Deadline passed · ${toGo}`;
  if (status.perMonth === null) return `${toGo} · your pace shows after 2 weeks`;
  if (goal.deadline) {
    if (status.onTrack) return status.finish ? `On track · ${whenText(status.finish)}` : 'On track';
    return `Behind by ${formatBalance(status.behindBy)}`;
  }
  if (status.finish) return `At this pace: ${whenText(status.finish)}`;
  return status.perMonth > 0 ? `${toGo} · 10+ years at this pace` : `${toGo} · not at this pace`;
}

// "₱3,200 of ₱10,000"
function goalAmounts(status) {
  return `${formatBalance(Math.max(status.done, 0))} of ${formatBalance(status.of)}`;
}

// "7.12% a year", "6% a year · 20% tax"
function rateText(holding) {
  const rate = `${Number(holding.rate.toFixed(2))}% a year`;
  return holding.taxed && holding.rate > 0 ? `${rate} · 20% tax` : rate;
}

// "Sold something" -> "sold something" (for "Income: sold something")
function lowerFirst(text) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

// "2026-11-21" -> "2026-11". Because dates are YYYY-MM-DD, the month is just the first 7 characters.
function monthOf(expense) {
  return expense.date.slice(0, 7);
}

// "2026-11" -> "Nov 2026" (short names, so they fit in the dropdown on a phone)
function formatMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-PH', { month: 'short', year: 'numeric' });
}

// The month before, e.g. "2026-01" -> "2025-12". Built from parts (local time), like the dates above.
function previousMonth(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const date = new Date(year, month - 2, 1); // month - 1 is this month (0-based), so - 2 is last month
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

// "2026-10" -> "October". A month from another year than now gets the year too: "October 2025".
function monthName(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const sameYear = year === new Date().getFullYear();
  return new Date(year, month - 1, 1).toLocaleDateString('en-PH', {
    month: 'long', year: sameYear ? undefined : 'numeric',
  });
}

// "2026-10" -> "October 2026" (always with the year, for screen readers)
function monthNameWithYear(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-PH', { month: 'long', year: 'numeric' });
}

// The month you're in right now, e.g. "2026-11"
function currentMonth() {
  return todayString().slice(0, 7);
}

// The header over each day in the list: "Today", "Yesterday", a weekday for the rest of the
// last week ("Wednesday"), otherwise "Nov 12" (plus the year if it isn't this year).
// Built from the date's parts in local time, never new Date("YYYY-MM-DD") (that's UTC).
function dayLabel(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Math.round, because a day with a daylight-saving change isn't exactly 24 hours
  const daysAgo = Math.round((today - date) / 86400000);
  if (daysAgo === 0) return 'Today';
  if (daysAgo === 1) return 'Yesterday';
  if (daysAgo > 1 && daysAgo < 7) return date.toLocaleDateString('en-PH', { weekday: 'long' });
  return date.toLocaleDateString('en-PH', {
    month: 'short', day: 'numeric', year: year === now.getFullYear() ? undefined : 'numeric',
  });
}

// "1 entry" / "3 entries"
function countLabel(n) {
  return n === 1 ? '1 entry' : `${n} entries`;
}

// Does this entry pass the filters? ("all" lets everything through)
// A picked cone is an expense category, so it only lets expenses of that category through.
function matchesFilters(entry) {
  const monthOk = filters.month === 'all' || monthOf(entry) === filters.month;
  const typeOk = filters.type === 'all' || entry.type === filters.type;
  const categoryOk = filters.category === 'all' || (entry.type === 'expense' && entry.category === filters.category);
  return monthOk && typeOk && categoryOk;
}

// The months that have at least one expense, newest first, e.g. ["2026-11", "2026-10"]
function monthsWithExpenses() {
  // A Set keeps only unique values: ["2026-11", "2026-11", "2026-10"] -> {"2026-11", "2026-10"}
  return [...new Set(expenses.map(monthOf))].sort().reverse();
}

// Fills a month dropdown with each month (and "All months" first if includeAll), and selects `selected`.
function fillMonthSelect(select, months, selected, includeAll) {
  select.innerHTML = '';
  if (includeAll) select.add(new Option('All months', 'all'));
  for (const month of months) {
    select.add(new Option(formatMonth(month), month));
  }
  select.value = selected;
}

// Rebuilds both month pickers. Runs on every render, because adding/editing/deleting can
// create or remove a month.
function updateMonthOptions() {
  const months = monthsWithExpenses();

  // The Live badge: the months with expenses, plus the current month even when it's still
  // empty (a new month starts with nothing logged). No "All months": the screen shows one month.
  const badgeMonths = months.includes(currentMonth())
    ? months
    : [currentMonth(), ...months].sort().reverse();
  // "all" (saved by an older version) or a month that's now empty: go to the current month
  if (!badgeMonths.includes(filters.month)) {
    filters.month = currentMonth();
    saveFilters(filters);
  }
  fillMonthSelect(filterMonth, badgeMonths, filters.month, false);

  // The export picker keeps "All months": keep its choice if that month still has expenses
  const exportChoice = months.includes(exportMonth.value) ? exportMonth.value : 'all';
  fillMonthSelect(exportMonth, months, exportChoice, true);
}

// The pennant's label, "NOV ’26", for every month. Any month that isn't the current one turns
// the pennant grey, so it's clear you're looking back.
function renderLiveBadge() {
  const isLive = filters.month === currentMonth();
  liveLabel.textContent = `${formatMonthShort(filters.month).toUpperCase()} ’${filters.month.slice(2, 4)}`;
  liveBadge.classList.toggle('is-past', !isLive);
  // The footer's recap link names the month it opens
  recapBtn.textContent = isLive ? 'This month’s recap' : `${monthName(filters.month)} recap`;
  filterMonth.setAttribute('aria-label', `Month: ${monthNameWithYear(filters.month)}`);
}

// "2026-11" -> "Nov"
function formatMonthShort(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString('en-PH', { month: 'short' });
}

// Creates an element with a CSS class and text in one line.
// It uses textContent, so user text can never become HTML.
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// ===== 5. Render: draw the expenses array onto the page =====
function renderList() {
  list.innerHTML = ''; // clear the old list, then rebuild it from the array
  updateMonthOptions();
  renderLiveBadge();

  // This month's entries, newest first. We sort a COPY ([...expenses]) so the saved data isn't reordered.
  // Dates are "YYYY-MM-DD" text, which sorts correctly as plain text.
  // Same date? The id starts with the time it was created, so newer ids win.
  const monthEntries = [...expenses]
    .filter((e) => monthOf(e) === filters.month)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

  // The cones show this month's spending only (no income, no balance adjustments).
  // They're built first, because they decide whether the picked category still exists.
  renderSpeakerPanel(monthEntries.filter((e) => e.type === 'expense' && !isAdjustment(e)));
  renderLightbox();

  // The All | Expenses | Income switch shows the saved choice. (Each radio is ticked directly:
  // a <fieldset>'s .elements['list-type'] is only the FIRST radio, not the group a <form> gives.)
  for (const radio of listFilter.querySelectorAll('input[name="list-type"]')) {
    radio.checked = radio.value === filters.type;
  }

  // Keep only the entries that pass the filters. The saved data is untouched.
  const visible = monthEntries.filter(matchesFilters);

  // Group by day: one <li class="day"> per date, with a header and that day's rows.
  //   <li class="day">
  //     <h3 class="day-header"> Today ...... +₱1,200 earned  −₱230 spent </h3>
  //     <ul class="day-rows"> <li class="expense">...</li> ... </ul>
  //   </li>
  let dayRows = null;
  let lastDate = null;
  for (const entry of visible) {
    if (entry.date !== lastDate) {
      lastDate = entry.date;
      const sameDay = visible.filter((e) => e.date === entry.date);
      const moneyIn = sameDay.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
      const moneyOut = sameDay.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);

      // The day's totals: only what isn't zero (the filter already hides the other type)
      const totals = makeElement('span', 'day-totals', '');
      if (moneyIn > 0) totals.append(makeElement('span', 'day-in', `+${formatRowPeso(moneyIn)} earned`));
      if (moneyOut > 0) totals.append(makeElement('span', 'day-out', `−${formatRowPeso(moneyOut)} spent`));

      const day = makeElement('li', 'day', '');
      const header = makeElement('h3', 'day-header', '');
      header.append(makeElement('span', 'day-label', dayLabel(entry.date)), totals);
      dayRows = makeElement('ul', 'day-rows', '');
      day.append(header, dayRows);
      list.append(day);
    }
    dayRows.append(makeExpenseRow(entry));
  }

  // Nothing to show: say why
  const name = monthName(filters.month);
  if (expenses.length === 0) {
    emptyMessage.textContent = 'Nothing logged yet. Tap Add to start.';
  } else if (filters.type === 'income') {
    emptyMessage.textContent = `No income logged in ${name}.`;
  } else if (filters.type === 'expense') {
    emptyMessage.textContent = `No expenses in ${name} yet.`;
  } else {
    emptyMessage.textContent = `Nothing logged in ${name} yet.`;
  }
  emptyMessage.hidden = visible.length > 0;

  // "Showing Bills · Clear", only while a cone is picked
  const filtered = filters.category !== 'all';
  filterText.textContent = filtered ? `Showing ${filters.category} ·` : '';
  filterClear.hidden = !filtered;

  // Nothing to export yet? Grey out the button.
  exportBtn.disabled = expenses.length === 0;

  // Adding, deleting or importing can change whether a backup is overdue
  renderBackupStatus();
  // Any change can move a holding's value (a transfer, an import), so the Holdings sheet too
  renderHoldings();
  // ...and a goal's progress (mark the reached ones first, so the card moves on to the next)
  checkGoals();
  renderGoalCard();
  renderGoals();
}

// One row (an expense or income). The whole row is one button: tap it to edit (or delete) in the sheet.
//   <li class="expense">
//     <button class="expense-button" data-id="...">
//       <span class="expense-dot">        (expense: the category's color; income: a hollow gold ring)
//       <span class="expense-info"> title, and a second line </span>
//       <span class="expense-amount">     ("−₱185" or "+₱1,200")
//     </button>
//   </li>
function makeExpenseRow(entry) {
  if (entry.type === 'transfer') return makeTransferRow(entry);
  const income = entry.type === 'income';
  const adjustment = isAdjustment(entry);

  const item = makeElement('li', 'expense', '');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'expense-button';
  button.dataset.id = entry.id;

  const dot = makeElement('span', 'expense-dot', '');
  if (adjustment) dot.classList.add('is-adjustment');
  else if (income) dot.classList.add('is-income');
  else dot.style.background = categoryColor(entry.category);

  // Title: the note, or (without one) the category.
  // Second line: an expense's category (under a note); "Income: salary" for income; "Adjustment".
  // textContent (inside makeElement) shows the note exactly as typed,
  // so a note like "<b>hi</b>" can't turn into real HTML.
  let second = '';
  if (adjustment) second = ADJUSTMENT;
  else if (income) second = entry.note ? `Income: ${lowerFirst(entry.category)}` : 'Income';
  else if (entry.note) second = entry.category;
  const info = makeElement('span', 'expense-info', '');
  info.append(makeElement('span', 'expense-title', entry.note || entry.category));
  if (second) info.append(makeElement('span', 'expense-meta', second));

  const amountText = `${income ? '+' : '−'}${formatRowPeso(entry.amount)}`;
  const amount = makeElement('span', 'expense-amount', amountText);
  if (adjustment) amount.classList.add('is-adjustment');
  else if (income) amount.classList.add('is-income');

  // What a screen reader says: "Income, Salary, ₱1,200, sold old sneakers, today. Edit"
  const day = dayLabel(entry.date);
  const when = day === 'Today' || day === 'Yesterday' ? day.toLowerCase() : day;
  const parts = [typeName(entry), entry.category, formatRowPeso(entry.amount)];
  if (entry.note) parts.push(entry.note);
  parts.push(when);
  button.setAttribute('aria-label', `${parts.join(', ')}. Edit`);

  button.append(dot, info, amount);
  return finishRow(item, button);
}

// Behind every row: the red "Delete" that shows as you swipe the row to the left
function finishRow(item, button) {
  const swipeDelete = makeElement('span', 'swipe-delete', 'Delete');
  swipeDelete.setAttribute('aria-hidden', 'true'); // screen readers delete from the edit sheet
  item.append(swipeDelete, button);
  return item;
}

// A transfer row: a hollow navy ring, "Moved to Tonik savings" (or "Back from …"), and
// "⇄ ₱10,000" with no + or −, because it's your money either way
function makeTransferRow(entry) {
  const item = makeElement('li', 'expense', '');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'expense-button';
  button.dataset.id = entry.id;

  const dot = makeElement('span', 'expense-dot is-transfer', '');
  const what = entry.direction === 'out'
    ? `Back from ${holdingName(entry.holding)}`
    : `Moved to ${holdingName(entry.holding)}`;
  const info = makeElement('span', 'expense-info', '');
  info.append(makeElement('span', 'expense-title', entry.note || what));
  info.append(makeElement('span', 'expense-meta', entry.note ? what : TRANSFER));
  const amount = makeElement('span', 'expense-amount is-transfer', `⇄ ${formatRowPeso(entry.amount)}`);

  const day = dayLabel(entry.date);
  const when = day === 'Today' || day === 'Yesterday' ? day.toLowerCase() : day;
  const parts = ['Transfer', lowerFirst(what), formatRowPeso(entry.amount)];
  if (entry.note) parts.push(entry.note);
  parts.push(when);
  button.setAttribute('aria-label', `${parts.join(', ')}. Edit`);

  button.append(dot, info, amount);
  return finishRow(item, button);
}

// ===== 5a. The lightbox: the balance, and the chosen month's money in and out =====

// The month the lightbox showed last time (null = not drawn yet), to spot a month switch
let lightboxMonth = null;
// The count-up in progress (an id from requestAnimationFrame), so a new one can stop it
let countUpFrame = 0;

// The balance rolls from ₱0 to `target` in half a second, fast at first and easing into place.
// requestAnimationFrame runs the step once per screen refresh.
function countUp(target) {
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / 500, 1);
    const eased = 1 - (1 - progress) ** 3; // ease-out: quick start, gentle landing
    totalEl.textContent = progress < 1 ? formatBalance(Math.round(target * eased)) : formatBalance(target);
    if (progress < 1) countUpFrame = requestAnimationFrame(step);
  };
  totalEl.textContent = formatWholePeso(0);
  countUpFrame = requestAnimationFrame(step);
}

// The big number is the balance (all time; for an earlier month, at the end of that month).
// Under it: the month's money in and out, and with a budget, a bar and what's left of it.
// Adjustments are left out of "Earned / Spent" and the budget (they aren't real spending).
function renderLightbox() {
  const month = filters.month;
  const isCurrent = month === currentMonth();
  const name = monthName(month);
  const monthEntries = expenses.filter((e) => monthOf(e) === month && !isAdjustment(e));
  const earned = monthEntries.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
  const spent = monthEntries.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
  const balance = isCurrent ? balanceAt(null) : balanceAt(month);

  totalLabel.textContent = isCurrent ? 'Balance' : `Balance at end of ${name}`;
  earnedLabel.textContent = isCurrent ? 'Earned this month' : `Earned in ${name}`;
  spentLabel.textContent = isCurrent ? 'Spent this month' : `Spent in ${name}`;
  earnedEl.textContent = formatIn(earned);
  spentEl.textContent = formatOut(spent);

  // The final number first, so fitTotal() picks the font size for it (the count-up then
  // never changes the size mid-way)
  cancelAnimationFrame(countUpFrame);
  totalEl.textContent = formatBalance(balance);
  fitTotal();
  renderNetworth(balance);
  // Measured now, while the final number is showing (before any count-up)
  updatePokerChip(budget !== null && spent <= budget);
  // Switched to another month: the balance counts up to its new value. Not when the app
  // opens (you want the number straight away) and not with Reduce Motion on.
  const switched = lightboxMonth !== null && lightboxMonth !== month;
  lightboxMonth = month;
  if (switched && Math.abs(balance) >= 1 && !prefersReducedMotion()) countUp(balance);

  // Budget: always in pesos. Over budget stays calm: same dark ink, no red.
  budgetBox.hidden = budget === null;
  if (budget !== null) {
    const used = Math.min(spent / budget, 1); // the bar never goes past full
    budgetFill.style.width = `${used * 100}%`;
    // "₱7,151 left of ₱10,000" / "₱420 over of ₱10,000"
    budgetOf.textContent = ` of ${formatWholePeso(budget)}`;
    const left = Math.round(budget) - Math.round(spent);
    budgetLeft.textContent = left >= 0 ? `${formatWholePeso(left)} left` : `${formatWholePeso(-left)} over`;
  }

  renderMonkey({ month, isCurrent, name, monthEntries, earned, spent });
}

// ===== 5a. The monkey: a line about the month in its speech bubble =====
// moods = every line that fits right now, most important first. The bubble shows the first;
// tapping the monkey steps to the next one (and wraps). Redrawn after every save, delete,
// undo and month change, so it always starts again from the most important line.
let moods = [];
let moodIndex = 0;

function monkeyMoods({ month, isCurrent, name, monthEntries, earned, spent }) {
  const kept = Math.round(earned) - Math.round(spent);
  const over = budget !== null ? Math.round(spent) - Math.round(budget) : null;

  // An earlier month: only how it went
  if (!isCurrent) {
    let line;
    if (monthEntries.length === 0) line = `Back in ${name}. Nothing on the books.`;
    else if (over !== null && over > 0) line = `Back in ${name}. You went ${formatWholePeso(over)} over.`;
    else if (kept >= 0) line = `Back in ${name}. You kept ${formatWholePeso(kept)}.`;
    else line = `Back in ${name}. ${formatWholePeso(-kept)} more out than in.`;
    return [{ tag: 'LOOKING BACK', line }];
  }

  const list = [];
  const today = todayString();
  const todays = monthEntries.filter((e) => e.date === today);

  const paidToday = todays.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
  if (paidToday > 0) {
    list.push({ tag: 'PAYDAY', line: `+${formatWholePeso(paidToday)} just landed. Let’s gooo.` });
  }

  const bigOne = todays
    .filter((e) => e.type === 'expense' && e.amount >= 500)
    .sort((a, b) => b.amount - a.amount)[0];
  if (bigOne) {
    list.push({
      tag: 'BIG ONE',
      line: `${formatWholePeso(bigOne.amount)} on ${bigOne.category.toLowerCase()}?! Okay… respect.`,
    });
  }

  if (over !== null && over > 0) {
    list.push({ tag: 'OVER BUDGET', line: `Whoa. ${formatWholePeso(over)} over. Easy now, boss.` });
  } else if (over !== null) {
    list.push({ tag: 'UNDER BUDGET', line: `${formatWholePeso(-over)} left this month. We chillin’.` });
  } else if (monthEntries.length > 0) {
    list.push({
      tag: 'THE BOOKS',
      line: kept >= 0
        ? `${formatWholePeso(kept)} kept this month. Smooth.`
        : `${formatWholePeso(-kept)} more out than in. Easy now.`,
    });
  }

  if (monthEntries.length === 0) {
    list.push({ tag: 'FRESH MONTH', line: 'Nothing on the books yet. Log something.' });
  }
  return list;
}

function renderMonkey(state) {
  moods = monkeyMoods(state);
  moodIndex = 0;
  showMood();
}

function showMood() {
  const mood = moods[moodIndex];
  if (monkeyTag.textContent === mood.tag && monkeyLine.textContent === mood.line) return;
  const firstTime = monkeyLine.textContent === '';
  monkeyTag.textContent = mood.tag;
  monkeyLine.textContent = mood.line;
  // A quick cross-fade when the line changes (not on the very first line, not with Reduce Motion)
  if (!firstTime && !prefersReducedMotion()) {
    for (const part of [monkeyTag, monkeyLine]) {
      part.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' });
    }
  }
}

monkeyPatch.addEventListener('click', function () {
  if (moods.length > 1) {
    moodIndex = (moodIndex + 1) % moods.length;
    showMood();
  } else if (!prefersReducedMotion()) {
    // Only one thing to say: a little wiggle instead
    monkeyPatch.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)' },
        { transform: 'rotate(6deg)' },
        { transform: 'rotate(0deg)' },
      ],
      { duration: 400, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
    );
  }
});

// The poker chip ("UNDER BUDGET") shows when the month is under budget, but never over the
// balance: if the balance had to shrink, or is too wide to leave room beside it, the chip
// stays hidden (the budget line says the same thing in words). It pops in the first time it
// appears in a session.
let pokerChipPopped = false;

// Does the poker chip fit beside a ticket's big number? Not if the number had to shrink, and
// only with at least 14px between the number's end and where the chip starts (the chip is 66px
// wide, 12px inside the ticket's 2px border). Used by the home ticket and the recap's.
function chipFits(numberEl) {
  const box = numberEl.parentElement;
  if (box.classList.contains('is-medium') || box.classList.contains('is-small')) return false;
  const ticket = numberEl.closest('.lightbox').getBoundingClientRect();
  const chipLeft = ticket.right - 2 - 12 - 66;
  return numberEl.getBoundingClientRect().right + 14 <= chipLeft; // 14px: the chip is tilted and serif digits overhang a little
}

function updatePokerChip(underBudget) {
  const show = underBudget && chipFits(totalEl);
  pokerChip.hidden = !show;
  if (show && !pokerChipPopped) {
    pokerChipPopped = true;
    if (!prefersReducedMotion()) {
      pokerChip.animate(
        [
          { transform: 'rotate(12deg) scale(.6)', opacity: 0 },
          { transform: 'rotate(12deg) scale(1.08)', opacity: 1, offset: 0.7 },
          { transform: 'rotate(12deg) scale(1)', opacity: 1 },
        ],
        { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      );
    }
  }
}

// A huge total (₱1,250,000) must still fit on the lightbox: if it's wider than the box,
// step the font down 64 -> 52 -> 40px. Measured after the text is set.
function fitTotal() {
  const box = totalEl.parentElement;
  for (const size of ['', 'is-medium', 'is-small']) {
    box.classList.remove('is-medium', 'is-small');
    if (size) box.classList.add(size);
    if (box.scrollWidth <= box.clientWidth) return;
  }
}

// ===== 5b. The speaker panel: the month's biggest categories as "speaker cones" =====

// A row's dot takes the colour of the record slot its category is in this month, so the
// dots always match the record and its legend. renderSpeakerPanel() fills this map before the
// rows are drawn. A category that isn't on the record (or sits in "Rest") gets the 4th colour.
const slotColours = new Map();
function categoryColor(category) {
  return slotColours.get(category) ?? 'var(--rank-4)';
}

// The categories in their usual order (the order of the chips)
function categoryOrder() {
  return CATEGORIES;
}

// Adds up amounts into groups. Example: sumBy(expenses, (e) => e.category)
//   -> Map { "Food" => 850, "Bills" => 1250 }
// A Map is like an object made for "key -> value" lookups.
function sumBy(items, getKey) {
  const totals = new Map();
  for (const item of items) {
    const key = getKey(item);
    totals.set(key, (totals.get(key) || 0) + item.amount);
  }
  return totals;
}

// Whole percents that always add up to exactly 100 ("largest remainder"):
// round everything down, then give the leftover points to the biggest fractions.
// [44.4, 32.3, 23.3] -> [44, 32, 24]
function percentsSummingTo100(amounts) {
  const total = amounts.reduce((sum, a) => sum + a, 0);
  const exact = amounts.map((a) => (a / total) * 100);
  const result = exact.map(Math.floor);
  let leftover = 100 - result.reduce((sum, p) => sum + p, 0);
  const byRemainder = exact
    .map((value, index) => ({ index, remainder: value - Math.floor(value) }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of byRemainder) {
    if (leftover === 0) break;
    result[index]++;
    leftover--;
  }
  return result;
}

// "Now spinning" (expenses only): up to 4 slots. With 4 or fewer categories, one each; with more,
// the top 3 + "Rest". The record's label is a pie of them, and the legend lists them; a legend row
// is a button that shows only that category in the list ("Rest" isn't a button).
// Slots are coloured by rank (1st brass, 2nd burgundy, 3rd teal, 4th slate), not by category.
const RANK_COLOURS = ['var(--rank-1)', 'var(--rank-2)', 'var(--rank-3)', 'var(--rank-4)'];
let recordSpun = false; // the record turns once, the first time it's drawn in a session

// The label's pie: one slice per slot, with a thin paper gap after each. While a category is
// picked, the other slices fade (mixed 35% with paper).
function recordGradient(slots, percents) {
  const stops = [];
  let start = 0;
  slots.forEach((slot, i) => {
    const end = start + percents[i];
    const faded = filters.category !== 'all' && slot.category !== filters.category;
    const colour = faded ? `color-mix(in srgb, ${RANK_COLOURS[i]} 35%, var(--paper))` : RANK_COLOURS[i];
    // (one category = one whole slice: no gap, or it would look like a clock hand)
    const sliceEnd = slots.length === 1 ? end : Math.max(start, end - 0.8);
    stops.push(`${colour} ${start}% ${sliceEnd}%`, `var(--paper) ${sliceEnd}% ${end}%`);
    start = end;
  });
  return `conic-gradient(${stops.join(', ')})`;
}

function renderSpeakerPanel(monthExpenses) {
  cones.innerHTML = '';
  speakerPanel.hidden = monthExpenses.length === 0;

  const totals = sumBy(monthExpenses, (e) => e.category);
  // Biggest first; equal amounts keep the form's order, so the cones don't jump around
  const order = categoryOrder();
  const sorted = [...totals.keys()].sort(
    (a, b) => totals.get(b) - totals.get(a) || order.indexOf(a) - order.indexOf(b)
  );

  let slots = sorted.map((category) => ({ category, amount: totals.get(category) }));
  if (slots.length > 4) {
    const rest = slots.slice(3).reduce((sum, s) => sum + s.amount, 0);
    slots = [...slots.slice(0, 3), { category: null, amount: rest }];
  }

  // The picked category has no cone in this month (e.g. you switched months): show everything
  if (filters.category !== 'all' && !slots.some((s) => s.category === filters.category)) {
    filters.category = 'all';
    saveFilters(filters);
  }

  const percents = slots.length ? percentsSummingTo100(slots.map((s) => s.amount)) : [];
  if (slots.length) {
    recordLabel.style.background = recordGradient(slots, percents);
    // The first time: the record turns once (the label is what you see turn)
    if (!recordSpun && !speakerPanel.hidden) {
      recordSpun = true;
      if (!prefersReducedMotion()) {
        recordLabel.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
          { duration: 1200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
      }
    }
  }
  slotColours.clear();
  slots.forEach((slot, i) => {
    if (slot.category) slotColours.set(slot.category, RANK_COLOURS[i]);
    const percent = percents[i];
    const name = slot.category ?? 'Rest';
    // A real but tiny share would round to "0%", which looks like nothing was spent
    const percentText = percent === 0 ? '<1%' : `${percent}%`;
    const percentSpoken = percent === 0 ? 'less than 1 percent' : `${percent} percent`;

    const cone = document.createElement(slot.category ? 'button' : 'div');
    cone.className = 'spin-row';
    if (slot.category) {
      const picked = filters.category === slot.category;
      cone.type = 'button';
      cone.dataset.category = slot.category;
      cone.setAttribute('aria-pressed', String(picked));
      cone.setAttribute('aria-label', picked
        ? `${name}, ${percentSpoken}. Showing only ${name}`
        : `${name}, ${percentSpoken}. Show only ${name}`);
    } else {
      cone.setAttribute('role', 'img');
      cone.setAttribute('aria-label', `Rest, ${percentSpoken}`);
    }

    // A legend row: the slot's colour, the name, the percent. (The aria-label above says it all.)
    const dot = makeElement('span', 'spin-dot', '');
    dot.style.background = RANK_COLOURS[i];
    const label = makeElement('span', 'spin-name', name);
    const pct = makeElement('span', 'spin-pct', percentText);
    for (const part of [dot, label, pct]) part.setAttribute('aria-hidden', 'true');

    cone.append(dot, label, pct);
    cones.append(cone);
  });
}

// ===== 5c. Backup: export to a CSV file =====
// CSV = "comma-separated values": a plain text table, one row per line, cells split by commas.
// Excel and Google Sheets open it as a spreadsheet. Our file looks like:
//   date,type,category,amount,note,id
//   2026-10-01,opening,,2500.00,,
//   2026-10-15,expense,Food,850.00,davids teahouse,1795202170826-wxrf
//   2026-10-16,income,Salary,16200.00,,1795202170900-abcd
// The id column lets the import step (next) recognise entries it already has.
// The "opening" row (full backups only) carries the opening balance, so a backup restores it too.
// Holdings (full backups only) are rows too, with type "holding", and transfers name theirs:
//   date,type,category,amount,note,id,holding,direction,rate,taxed,actual,actual_date,actual_time,closed
//   2027-01-05,holding,Bank,0.00,Tonik savings,1798…-ab12,,,6,yes,10148.00,2027-03-01,1803…,no
//   2027-01-05,transfer,Transfer,10000.00,,1798…-cd34,1798…-ab12,in,,,,,,
// For a holding, date = when it was added and amount = what was already in it then.
// actual_time = when the actual value was typed (milliseconds since 1970).
// matures = a holding's maturity date (empty = none).
// A goal row: date = when it was set, category = what counts (networth, invested, cash),
// amount = the target or the amount to add, note = its name, plus goal_kind (add or reach),
// goal_start (the number it counts from), deadline and reached.

const CSV_COLUMNS = ['date', 'type', 'category', 'amount', 'note', 'id',
  'holding', 'direction', 'rate', 'taxed', 'actual', 'actual_date', 'actual_time', 'closed',
  'matures', 'goal_kind', 'goal_start', 'deadline', 'reached'];

// Makes one value safe to put in a CSV cell.
function csvCell(value) {
  let text = String(value);

  // Spreadsheet safety: a cell starting with = + - or @ is treated as a FORMULA by Excel,
  // so a note like "=HYPERLINK(...)" could run when the file is opened ("CSV injection").
  // A leading ' tells the spreadsheet "this is just text". Import will remove it again.
  if (/^[=+\-@]/.test(text)) {
    text = "'" + text;
  }

  // A comma, quote or line break inside the text would break the columns,
  // so wrap the cell in quotes and double any quotes inside: He said "hi" -> "He said ""hi"""
  if (/[",\r\n]/.test(text)) {
    text = '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

// withOpening: add the opening-balance row and the holdings first (for a full backup)
function expensesToCsv(list, withOpening) {
  // Oldest first: spreadsheets usually read top-to-bottom in time order
  const rows = [...list].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const empty = (n) => Array(n).fill('');

  const lines = [CSV_COLUMNS.join(',')]; // the header row
  // The amount is a plain number with 2 decimals (no ₱, no commas) so spreadsheets can add it up.
  // It skips csvCell: it's a number we wrote ourselves, and csvCell would put a ' before a minus.
  if (withOpening && opening) {
    lines.push([csvCell(opening.date), 'opening', '', opening.amount.toFixed(2), '', '', ...empty(13)].join(','));
  }
  if (withOpening) {
    for (const h of holdings) {
      lines.push([csvCell(h.created), 'holding', csvCell(h.kind), h.existing.toFixed(2), csvCell(h.name),
        csvCell(h.id), '', '', String(h.rate), h.taxed ? 'yes' : 'no',
        h.actual ? h.actual.value.toFixed(2) : '', h.actual ? csvCell(h.actual.date) : '',
        h.actual?.time ? String(h.actual.time) : '', h.closed ? 'yes' : 'no',
        h.matures ? csvCell(h.matures) : '', ...empty(4)].join(','));
    }
    for (const g of goals) {
      lines.push([csvCell(g.created), 'goal', g.measure, g.amount.toFixed(2), csvCell(g.name), csvCell(g.id),
        ...empty(8), '', g.kind, g.start.toFixed(2), g.deadline ?? '', g.reached ?? ''].join(','));
    }
  }
  for (const e of rows) {
    const transfer = e.type === 'transfer';
    lines.push([csvCell(e.date), csvCell(e.type), csvCell(e.category), e.amount.toFixed(2),
      csvCell(e.note), csvCell(e.id), transfer ? csvCell(e.holding) : '', transfer ? e.direction : '',
      ...empty(11)].join(','));
  }
  // \r\n line endings are what Excel expects
  return lines.join('\r\n') + '\r\n';
}

// Hands a text file to the browser as a download, without any server:
// 1. wrap the text in a Blob (a file that only exists in memory),
// 2. give it a temporary URL, 3. "click" an invisible link to it, 4. clean up.
function downloadTextFile(fileName, text, mimeType) {
  // ﻿ (a "byte order mark") at the start tells Excel the file is UTF-8,
  // so characters like ñ or ₱ in notes don't turn into gibberish.
  const blob = new Blob(['﻿' + text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName; // the "download" attribute = save it instead of opening it
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000); // free the memory a moment later
}

function exportCsv() {
  const month = exportMonth.value; // "all" or e.g. "2026-11"
  const toExport = month === 'all' ? expenses : expenses.filter((e) => monthOf(e) === month);
  if (toExport.length === 0) return;

  // File name says what's inside: a full backup is dated today, a single month is named after the month
  const fileName = month === 'all' ? `expenses-${todayString()}.csv` : `expenses-${month}.csv`;
  downloadTextFile(fileName, expensesToCsv(toExport, month === 'all'), 'text/csv;charset=utf-8');

  const which = month === 'all' ? 'all months' : formatMonth(month);
  backupStatus.textContent = `Exported ${countLabel(toExport.length)} (${which}) to ${fileName}.`;

  // Only a full export counts as a backup (one month alone wouldn't bring everything back)
  if (month === 'all') {
    saveLastBackup(Date.now());
    renderBackupStatus();
  }
}

// ===== 5e. Backup reminder =====
// A backup is "overdue" when there are expenses the last full export doesn't have, and it's
// been 14 days or more: since that export, or (never backed up) since the first expense.
// An expense's id starts with the time it was created (see makeId), which tells us which
// expenses are newer than the backup.
const BACKUP_REMINDER_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

function createdTime(expense) {
  const time = parseInt(expense.id, 10);
  return Number.isFinite(time) && time > 0 ? time : null; // ids from some imports aren't times
}

// "today", "yesterday", "5 days ago"
function daysAgoText(time) {
  const days = Math.floor((Date.now() - time) / DAY_MS);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days} days ago`;
}

function backupState() {
  const last = loadLastBackup();
  // Expenses the last backup doesn't have (all of them if there's never been one)
  const unsaved = expenses.filter((e) => {
    const time = createdTime(e);
    return last === null || (time !== null && time > last);
  }).length;
  // Since when: the last backup, or else the oldest expense
  const times = expenses.map(createdTime).filter((t) => t !== null);
  const since = last ?? (times.length ? Math.min(...times) : Date.now());
  const overdue = unsaved > 0 && Date.now() - since >= BACKUP_REMINDER_DAYS * DAY_MS;
  return { last, unsaved, overdue };
}

// Draws both places that talk about backups: the reminder above "Backup & settings"
// (only when overdue) and the "Last backup" line in the settings sheet (always)
function renderBackupStatus() {
  const { last, unsaved, overdue } = backupState();

  backupReminder.hidden = !overdue;
  if (overdue) {
    const newOnes = unsaved === 1 ? '1 new entry' : `${unsaved} new entries`;
    backupReminder.textContent = last === null
      ? `Not backed up yet · ${countLabel(expenses.length)}`
      : `Last backup ${daysAgoText(last)} · ${newOnes}`;
  }

  if (last === null) {
    backupLastLine('Not backed up yet', overdue);
  } else {
    const date = new Date(last).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
    backupLastLine(`Last backup: ${date} (${daysAgoText(last)})`, overdue);
  }
}

function backupLastLine(text, overdue) {
  backupLast.textContent = text;
  backupLast.classList.toggle('overdue', overdue);
}

// ===== 5d. Backup: import from a CSV file =====
// The file could come from anywhere (an old backup, a sheet you edited by hand),
// so every row is CHECKED before anything is saved. Nothing changes until you choose
// "Add new expenses" or "Replace all" in the preview.

const MAX_IMPORT_BYTES = 1_000_000; // 1 MB is many thousands of expenses; anything bigger is probably the wrong file

// What was read from the chosen file, waiting for your decision. null = nothing pending.
let pendingImport = null;

// Splits CSV text into rows of cells, following the same quoting rules the export uses:
// a cell in "quotes" may contain commas and line breaks, and "" inside quotes means one ".
// We go through the text one character at a time, remembering whether we're inside quotes.
function parseCsv(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1); // drop the byte order mark

  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } // "" -> "
      else if (ch === '"') inQuotes = false;                       // closing quote
      else cell += ch;                                             // anything else, even , or a line break
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell); cell = '';                                   // end of a cell
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;                // treat \r\n as one line break
      row.push(cell); rows.push(row); row = []; cell = '';         // end of a row
    } else {
      cell += ch;
    }
  }
  if (cell !== '' || row.length > 0) { row.push(cell); rows.push(row); } // last row without a final line break
  return rows;
}

// Accepts "2026-10-15" (our export) and "10/15/2026" (how Excel often re-saves dates: month/day/year).
// Returns "YYYY-MM-DD", or null if it isn't a real date (e.g. 2026-02-30).
function parseImportDate(value) {
  const text = value.trim();
  let year, month, day, match;
  if ((match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) {
    [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else if ((match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))) {
    [month, day, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  } else {
    return null;
  }
  // new Date() quietly "fixes" impossible dates (Feb 30 -> Mar 2), so check it didn't change
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// The opening-balance row's amount: like below, but 0 and below zero are fine ("-350.00")
function parseImportSignedAmount(value) {
  const text = value.trim().replace(/^'/, '');
  const negative = /^[-−]/.test(text);
  const cleaned = text.replace(/^[-−]/, '').replace(/^\s*PHP/i, '').replace(/[₱,\s]/g, '');
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const amount = Math.round(Number(cleaned) * 100) / 100;
  return negative ? -amount : amount;
}

// Accepts "1200.50", "1,200.50", "₱1,200.50" or "PHP 1200". Returns a number > 0, or null.
function parseImportAmount(value) {
  const cleaned = value.replace(/^\s*PHP/i, '').replace(/[₱,\s]/g, '');
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const amount = Math.round(Number(cleaned) * 100) / 100;
  return amount > 0 ? amount : null;
}

// Reads the chosen file and checks every row. Never saves anything itself.
async function readImportFile(file) {
  if (file.size > MAX_IMPORT_BYTES) {
    return { fileName: file.name, items: [], problems: ['This file is too big (over 1 MB). Is it the right file?'] };
  }

  const text = await file.text();
  const rows = parseCsv(text).filter((cells) => cells.some((c) => c.trim() !== '')); // skip blank lines
  if (rows.length === 0) {
    return { fileName: file.name, items: [], problems: ['The file is empty.'] };
  }

  // Find columns by their NAME in the first row, so a sheet with columns moved around still works
  const header = rows[0].map((name) => name.trim().toLowerCase());
  const col = {};
  for (const name of CSV_COLUMNS) col[name] = header.indexOf(name); // -1 = column not there
  const missing = ['date', 'category', 'amount'].filter((name) => col[name] === -1);
  if (missing.length > 0) {
    return {
      fileName: file.name,
      items: [],
      problems: [`Missing column(s): ${missing.join(', ')}. The first row must name the columns: date, type, category, amount, note.`],
    };
  }

  const items = [];
  const problems = [];
  const seenIds = new Set();
  let otherCount = 0;
  let fileOpening = null; // the "opening" row, if the file has one
  const fileHoldings = []; // the "holding" rows
  const fileGoals = []; // the "goal" rows
  const yes = (text) => ['yes', 'true', '1'].includes(text.trim().toLowerCase());

  rows.slice(1).forEach((cells, index) => {
    const rowNumber = index + 2; // +2 because the header is row 1, like in a spreadsheet
    const cell = (name) => (col[name] === -1 ? '' : cells[col[name]] ?? '');

    const date = parseImportDate(cell('date'));
    if (!date) { problems.push(`Row ${rowNumber}: "${cell('date')}" is not a valid date.`); return; }

    // The type: no column, or an empty cell, means expense (older backups). Any upper/lower case.
    const typeText = cell('type').trim().toLowerCase();
    if (typeText === 'opening') {
      const value = parseImportSignedAmount(cell('amount'));
      if (value === null) { problems.push(`Row ${rowNumber}: "${cell('amount')}" is not a valid opening balance.`); return; }
      fileOpening = { amount: value, date };
      return;
    }
    if (typeText === 'holding') {
      let name = cell('note');
      if (/^'[=+\-@]/.test(name)) name = name.slice(1);
      const actualValue = cell('actual').trim() === '' ? null : parseImportSignedAmount(cell('actual'));
      const actualDate = parseImportDate(cell('actual_date'));
      const holding = cleanHolding({
        id: cell('id').trim(),
        name,
        kind: HOLDING_KINDS.find((k) => k.toLowerCase() === cell('category').trim().toLowerCase()),
        rate: parseRate(cell('rate')),
        taxed: yes(cell('taxed')),
        created: date,
        existing: parseImportSignedAmount(cell('amount')) ?? 0,
        actual: actualValue !== null && actualDate
          ? { value: actualValue, date: actualDate, time: Number(cell('actual_time').trim()) || undefined }
          : null,
        closed: yes(cell('closed')),
        matures: parseImportDate(cell('matures')),
      });
      if (!holding || seenIds.has(holding.id)) { problems.push(`Row ${rowNumber}: not a valid holding, skipped.`); return; }
      seenIds.add(holding.id);
      fileHoldings.push(holding);
      return;
    }
    if (typeText === 'goal') {
      let name = cell('note');
      if (/^'[=+-@]/.test(name)) name = name.slice(1);
      const reached = parseImportDate(cell('reached'));
      const goal = cleanGoal({
        id: cell('id').trim(),
        name,
        kind: cell('goal_kind').trim().toLowerCase(),
        amount: parseImportAmount(cell('amount')),
        measure: cell('category').trim().toLowerCase(),
        start: parseImportSignedAmount(cell('goal_start')) ?? 0,
        created: date,
        deadline: parseImportDate(cell('deadline')),
        reached,
        celebrated: Boolean(reached), // no disco ball again for a goal reached before the backup
      });
      if (!goal || seenIds.has(goal.id)) { problems.push(`Row ${rowNumber}: not a valid goal, skipped.`); return; }
      seenIds.add(goal.id);
      fileGoals.push(goal);
      return;
    }
    const type = typeText === '' ? 'expense' : typeText;
    if (type !== 'expense' && type !== 'income' && type !== 'transfer') {
      problems.push(`Row ${rowNumber}: "${cell('type')}" should be expense, income or transfer.`);
      return;
    }

    const amount = parseImportAmount(cell('amount'));
    if (amount === null) { problems.push(`Row ${rowNumber}: "${cell('amount')}" is not a valid amount.`); return; }

    // A transfer names its holding (checked below, once every holding row has been read)
    let transferFields = {};
    if (type === 'transfer') {
      const direction = cell('direction').trim().toLowerCase();
      if (direction !== 'in' && direction !== 'out') {
        problems.push(`Row ${rowNumber}: a transfer's direction should be in or out.`);
        return;
      }
      transferFields = { holding: cell('holding').trim(), direction, rowNumber };
    }

    // Match the category of that type, ignoring upper/lower case; unknown ones go under "Other".
    // Old backups say "Entertainment": use its new name first, so it isn't filed under Other.
    let wanted = cell('category').trim().toLowerCase();
    for (const [oldName, newName] of Object.entries(RENAMED_CATEGORIES)) {
      if (wanted === oldName.toLowerCase()) wanted = newName.toLowerCase();
    }
    let category = type === 'transfer'
      ? TRANSFER
      : [...categoriesFor(type), ADJUSTMENT].find((c) => c.toLowerCase() === wanted);
    if (!category) { category = 'Other'; otherCount++; }

    // Undo the export's formula protection ('=... -> =...), tidy up, and respect the 200-character limit
    let note = cell('note');
    if (/^'[=+\-@]/.test(note)) note = note.slice(1);
    note = note.trim().slice(0, noteInput.maxLength);

    // Keep the id from the file if it looks like one of ours, otherwise make a new one
    let id = cell('id').trim();
    if (!/^[\w-]{1,40}$/.test(id)) id = makeId();
    if (seenIds.has(id)) { problems.push(`Row ${rowNumber}: same id as an earlier row, skipped.`); return; }
    seenIds.add(id);

    items.push({ id, type, amount, category, date, note, ...transferFields });
  });

  // A transfer must belong to a holding in the file or already in the app
  const known = new Set([...fileHoldings, ...holdings].map((h) => h.id));
  const checked = items.filter((e) => {
    if (e.type !== 'transfer') return true;
    if (known.has(e.holding)) return true;
    problems.push(`Row ${e.rowNumber}: a transfer for a holding that isn't in the file, skipped.`);
    return false;
  }).map(({ rowNumber, ...entry }) => entry); // rowNumber was only needed for that message

  return { fileName: file.name, items: checked, problems, otherCount, opening: fileOpening, holdings: fileHoldings, goals: fileGoals };
}

// Shows what was found in the file and the choices
function showImportPreview(result) {
  pendingImport = result;
  importPreview.hidden = false;
  backupStatus.textContent = '';

  const existingIds = new Set(expenses.map((e) => e.id));
  const newCount = result.items.filter((e) => !existingIds.has(e.id)).length;
  const alreadyCount = result.items.length - newCount;
  const fileHoldings = result.holdings ?? [];
  const newHoldings = fileHoldings.filter((h) => !findHolding(h.id)).length;
  const fileGoals = result.goals ?? [];
  const newGoals = fileGoals.filter((g) => !goals.some((mine) => mine.id === g.id)).length;
  const nothing = result.items.length === 0 && fileHoldings.length === 0 && fileGoals.length === 0;

  if (nothing && !result.opening) {
    importSummary.textContent = `Couldn't import anything from ${result.fileName}.`;
  } else {
    let summary = `${result.fileName}: found ${countLabel(result.items.length)} ` +
      `(${newCount} new, ${alreadyCount} already in the app).`;
    if (fileHoldings.length) {
      summary += ` It has ${fileHoldings.length === 1 ? '1 holding' : `${fileHoldings.length} holdings`}` +
        ` (${newHoldings} new).`;
    }
    if (fileGoals.length) {
      summary += ` It has ${fileGoals.length === 1 ? '1 goal' : `${fileGoals.length} goals`} (${newGoals} new).`;
    }
    if (result.otherCount > 0) summary += ` ${result.otherCount} with an unknown category will be filed under Other.`;
    if (result.opening) summary += ' It also has an opening balance, which "Replace all" restores.';
    if (expenses.length > 0) summary += ` "Replace all" deletes your current ${countLabel(expenses.length)} first.`;
    importSummary.textContent = summary;
  }

  // List the problems (at most 5, so a badly broken file doesn't fill the screen)
  importProblems.innerHTML = '';
  for (const problem of result.problems.slice(0, 5)) {
    importProblems.append(makeElement('li', '', problem));
  }
  if (result.problems.length > 5) {
    importProblems.append(makeElement('li', '', `…and ${result.problems.length - 5} more rows skipped.`));
  }

  // Only offer the choices that make sense
  const newTotal = newCount + newHoldings + newGoals;
  importMergeBtn.hidden = nothing;
  importMergeBtn.disabled = newTotal === 0;
  importMergeBtn.textContent = newTotal === 0 ? 'Nothing new to add' : `Add ${newTotal} new`;
  importReplaceBtn.hidden = nothing && !result.opening;
  importReplaceBtn.textContent = 'Replace all';
  importReplaceBtn.className = 'btn btn-danger';
  replaceArmed = false;
  importCancelBtn.textContent = result.items.length === 0 ? 'Close' : 'Cancel';
}

// "Replace all" deletes your current expenses, so (like Delete) it needs a second click
let replaceArmed = false;

function onReplaceClick() {
  if (!replaceArmed && expenses.length > 0) {
    replaceArmed = true;
    importReplaceBtn.textContent = `Yes, replace my ${countLabel(expenses.length)}`;
    importReplaceBtn.className = 'btn btn-danger-solid';
    return;
  }
  applyImport('replace');
}

function closeImportPreview() {
  pendingImport = null;
  importPreview.hidden = true;
  importFile.value = ''; // so picking the same file again still triggers "change"
}

// mode: "merge" = keep everything you have and add the entries that are new;
//       "replace" = throw away what you have and use exactly what's in the file.
function applyImport(mode) {
  if (!pendingImport) return;
  const { items } = pendingImport;
  const fileHoldings = pendingImport.holdings ?? [];
  const fileGoals = pendingImport.goals ?? [];
  let message;

  if (mode === 'merge') {
    const existingIds = new Set(expenses.map((e) => e.id));
    const newOnes = items.filter((e) => !existingIds.has(e.id));
    const newHoldings = fileHoldings.filter((h) => !findHolding(h.id));
    expenses = expenses.concat(newOnes);
    holdings = holdings.concat(newHoldings);
    message = `Added ${countLabel(newOnes.length)} from the file.`;
    if (newHoldings.length) message += ` Added ${newHoldings.length === 1 ? '1 holding' : `${newHoldings.length} holdings`}.`;
    const newGoals = fileGoals.filter((g) => !goals.some((mine) => mine.id === g.id));
    goals = goals.concat(newGoals);
    if (newGoals.length) message += ` Added ${newGoals.length === 1 ? '1 goal' : `${newGoals.length} goals`}.`;
  } else {
    // A full backup (or any file with holdings) brings its holdings; otherwise yours stay
    if (fileHoldings.length || pendingImport.opening) holdings = fileHoldings;
    // ...and its goals (an older backup without any leaves yours alone)
    if (fileGoals.length) goals = fileGoals;
    // Transfers whose holding is gone now can't be shown, so they're left out
    const ids = new Set(holdings.map((h) => h.id));
    expenses = items.filter((e) => e.type !== 'transfer' || ids.has(e.holding));
    message = `Replaced your entries with the ${countLabel(expenses.length)} from the file.`;
    // A full backup brings its opening balance back too
    if (pendingImport.opening) {
      opening = pendingImport.opening;
      saveOpening(opening);
    }
  }

  saveHoldings(holdings);
  saveGoals(goals);
  saveExpenses(expenses); // same pattern as always: change, save, redraw
  renderList();
  closeImportPreview();
  backupStatus.textContent = message;
}

// ===== 6. Actions =====
function addExpense(expense) {
  expenses.push(expense);
  saveExpenses(expenses); // save every time the data changes
  renderList();
}

function updateExpense(id, changes) {
  // map() makes a NEW array: the matching expense is replaced by an updated
  // copy ({...old, ...changes} = old fields, overwritten by the changed ones)
  expenses = expenses.map((e) => (e.id === id ? { ...e, ...changes } : e));
  saveExpenses(expenses); // same pattern: change, save, redraw
  renderList();
}

// The expense deleted most recently, so the toast's Undo can bring it back. null = nothing to undo.
let lastDeleted = null;

function deleteExpense(id) {
  lastDeleted = expenses.find((e) => e.id === id) || null;
  // filter() makes a NEW array that keeps every expense EXCEPT this one
  expenses = expenses.filter((e) => e.id !== id);
  saveExpenses(expenses);
  renderList();
}

function undoDelete() {
  if (!lastDeleted) return;
  // Only put it back if it isn't there already (e.g. Undo tapped twice)
  if (!expenses.some((e) => e.id === lastDeleted.id)) {
    expenses.push(lastDeleted);
    // Show the month it belongs to, so you can see it came back
    filters.month = monthOf(lastDeleted);
    saveFilters(filters);
    saveExpenses(expenses);
    renderList();
  }
  const restored = typeName(lastDeleted);
  lastDeleted = null;
  showToast(`${restored} restored`);
}

// ===== 6b. The add / edit sheet =====

// Today and yesterday as "YYYY-MM-DD", in your time zone (like todayString)
function yesterdayString() {
  const d = new Date();
  d.setDate(d.getDate() - 1); // setDate handles month and year changes (Mar 1 -> Feb 28)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// The type the sheet is set to ('expense', 'income' or 'transfer'), and each type's last picked chip
// (for a transfer: the holding's id)
let sheetType = 'expense';
const lastPicked = { expense: 'Food', income: 'Allowance', transfer: null };
// Editing an "Adjustment" entry: there's no chip for it, so it keeps that category unless you pick one
let editingAdjustment = false;
// Editing a transfer of a closed holding: that holding still gets a chip, so the edit can keep it
let editingHoldingId = null;

// The holdings a transfer can pick: the open ones (and the one being edited, even if it's closed)
function transferChoices() {
  return holdings.filter((h) => !h.closed || h.id === editingHoldingId);
}

// The values of the chips for a type: category names, or holding ids for a transfer
function chipValuesFor(type) {
  return type === 'transfer' ? transferChoices().map((h) => h.id) : categoriesFor(type);
}

// Ticks the radio with this name and value in the add / edit form. (form.elements.x.value = …
// doesn't work when there's only ONE radio with that name, which can happen with one holding.)
function checkRadio(name, value) {
  const radio = form.querySelector(`input[name="${name}"][value="${CSS.escape(value)}"]`);
  if (radio) radio.checked = true;
}

// The value of the ticked radio with this name, or '' if none is ticked
function checkedValue(name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value ?? '';
}

// Builds the category chips for a type (again every time the type changes):
//   <input type="radio" name="category" id="cat-expense-food" value="Food" class="visually-hidden">
//   <label for="cat-expense-food" class="chip">Food</label>
// For a transfer there's one chip per holding (its value is the holding's id, its label the name).
function buildCategoryChips(type) {
  categoryChips.innerHTML = '';
  const chips = type === 'transfer'
    ? transferChoices().map((h) => ({ value: h.id, text: h.name }))
    : categoriesFor(type).map((c) => ({ value: c, text: c }));
  for (const { value, text } of chips) {
    const id = `cat-${type}-${value.toLowerCase().replace(/[^\w-]+/g, '-')}`;
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'category';
    radio.id = id;
    radio.value = value;
    radio.className = 'visually-hidden';
    // The text in its own span, so a long holding name can end in "…" instead of spilling out
    const label = makeElement('label', 'chip', '');
    label.append(makeElement('span', 'chip-text', text));
    label.htmlFor = id;
    categoryChips.append(radio, label);
  }
}

// Sets the sheet to Expense, Income or Move: the chips, the ₱ / +₱ in front of the amount, the
// title, the buttons. The amount, date and note stay as they are.
function setSheetType(type, category) {
  sheetType = type;
  checkRadio('type', type);
  form.dataset.type = type; // the CSS colours the band, chips and amount by type
  buildCategoryChips(type);
  const values = chipValuesFor(type);
  const pick = category ?? lastPicked[type] ?? values[0];
  if (pick && values.includes(pick)) checkRadio('category', pick);
  else if (type === 'transfer' && values.length) checkRadio('category', values[0]);
  amountPrefix.textContent = type === 'income' ? '+₱' : '₱';
  directionGroup.hidden = type !== 'transfer';
  categoryLegend.textContent = type === 'transfer' ? 'Holding' : 'Category';
  updateSheetTexts();
  updateMoveWarning();
  fitAmount();
}

const SHEET_TEXTS = {
  expense: {
    title: 'New expense', edit: 'Edit expense', submit: 'Add to the books',
    peek: 'How much we talking?', delete: 'Delete expense', question: 'Delete this expense?',
  },
  income: {
    title: 'New income', edit: 'Edit income', submit: 'Add income to the books',
    peek: 'Money in? Love that.', delete: 'Delete income', question: 'Delete this income?',
  },
  transfer: {
    title: 'Move money', edit: 'Edit transfer', submit: 'Move it',
    peek: 'Still yours. Just moving.', delete: 'Delete transfer', question: 'Delete this transfer?',
  },
};

function updateSheetTexts() {
  const texts = SHEET_TEXTS[sheetType];
  if (editingId) {
    sheetTitle.textContent = texts.edit;
    submitBtn.textContent = 'Save changes';
    peekBubble.textContent = 'Fixing the books.';
  } else {
    sheetTitle.textContent = texts.title;
    submitBtn.textContent = texts.submit;
    peekBubble.textContent = texts.peek;
  }
  deleteBtn.textContent = texts.delete;
  deleteQuestion.textContent = texts.question;
}

// Move only: a heads-up (not an error) when the amount is more than the cash you have, or more
// than the holding's estimated value. The entry being edited is left out, so it doesn't count twice.
function updateMoveWarning() {
  let text = '';
  const amount = parseAmount(amountInput.value);
  if (sheetType === 'transfer' && amount !== null) {
    const original = editingId ? expenses.find((e) => e.id === editingId) : null;
    if (checkedValue('direction') === 'out') {
      const holding = findHolding(checkedValue('category'));
      if (holding) {
        let value = holdingValue(holding, todayString());
        if (original?.type === 'transfer' && original.holding === holding.id) {
          value += original.direction === 'out' ? original.amount : -original.amount;
        }
        const parts = [];
        if (amount > value + 0.005) parts.push(`That's more than its estimated value (${formatBalance(value)}).`);
        // Taking money out before the maturity date (by the transfer's own date)
        if (isLocked(holding, dateInput.value || todayString())) {
          parts.push(`It matures ${monthYear(holding.matures)}. Taking money out early may cost you part of the interest.`);
        }
        text = parts.join(' ');
      }
    } else {
      const cash = balanceAt(null) - (original ? signedAmount(original) : 0);
      if (amount > cash + 0.005) text = `That's more than your cash (${formatBalance(cash)}). You can still save it.`;
    }
  }
  moveWarning.textContent = text;
  moveWarning.hidden = !text;
}

// Ticks the When chip that matches a date: Today, Yesterday, or Pick a date (and shows the picker)
function setWhen(dateString) {
  dateInput.value = dateString;
  let which = 'pick';
  if (dateString === todayString()) which = 'today';
  else if (dateString === yesterdayString()) which = 'yesterday';
  form.elements.when.value = which;
  dateInput.hidden = which !== 'pick';
  updateMoveWarning(); // "matures …" depends on the transfer's date
}

// "45 / 200" under the note: only shown from 180 characters on, red from 190.
// noteInput.maxLength reads the maxlength="200" from the HTML, so the number lives in one place.
function updateNoteCount() {
  const used = noteInput.value.length;
  const max = noteInput.maxLength;
  noteCount.textContent = `${used} / ${max}`;
  noteCount.hidden = used < max - 20;
  noteCount.classList.toggle('near-limit', used >= max - 10);
}

// Accepts "185", "49.50", "1,250" or ".5": a number above 0 with at most 2 decimals.
// Returns the amount, or null if it isn't one.
function parseAmount(text) {
  const cleaned = text.replace(/[₱,\s]/g, '');
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(cleaned)) return null;
  const amount = Math.round(Number(cleaned) * 100) / 100;
  return amount >= 0.01 ? amount : null;
}

function showAmountError(show) {
  amountError.hidden = !show;
  amountField.classList.toggle('invalid', show);
  amountInput.setAttribute('aria-invalid', String(show));
}

// Delete -> "Delete this expense? [Yes, delete] [Cancel]" (and back)
function showDeleteConfirm(show) {
  deleteBtn.hidden = show;
  deleteConfirm.hidden = !show;
  // Focus the safe choice, so pressing Enter by accident deletes nothing
  (show ? deleteNo : deleteBtn).focus();
}

// The button that opened the sheet, so focus can go back to it when the sheet closes
let sheetOpener = null;

// Opens the sheet. With an id: edit that entry. Without: a new one (an expense, or income
// when the list is showing Income). preset starts a new transfer from the Holdings sheet:
// { holding, direction, amount, opener } (opener = the button to give focus back to).
function openSheet(id, preset = null) {
  const expense = id ? expenses.find((e) => e.id === id) : null;
  editingId = expense ? expense.id : null;
  editingAdjustment = Boolean(expense && isAdjustment(expense));
  editingHoldingId = expense?.type === 'transfer' ? expense.holding : null;
  sheetOpener = expense ? { rowId: expense.id } : { button: preset?.opener ?? addBtn };

  form.reset();
  showAmountError(false);
  deleteConfirm.hidden = true;
  deleteBtn.hidden = false;
  deleteArea.hidden = !expense;

  // "Move" is only offered once there's a holding to move money to (or when editing a transfer)
  const canMove = activeHoldings().length > 0 || editingHoldingId !== null;
  transferTypeLabel.hidden = !canMove;
  transferTypeRadio.disabled = !canMove;

  if (expense) {
    amountInput.value = String(expense.amount);
    if (expense.type === 'transfer') {
      setSheetType('transfer', expense.holding);
      checkRadio('direction', expense.direction === 'out' ? 'out' : 'in');
    } else {
      // An adjustment has no chip (none is ticked); any other category that isn't a chip -> Other
      const known = categoriesFor(expense.type).includes(expense.category);
      setSheetType(expense.type, known ? expense.category : (editingAdjustment ? null : 'Other'));
      if (editingAdjustment) {
        for (const radio of categoryChips.querySelectorAll('input')) radio.checked = false;
      }
    }
    setWhen(expense.date);
    noteInput.value = expense.note;
  } else if (preset) {
    if (preset.amount) amountInput.value = String(preset.amount);
    checkRadio('direction', preset.direction === 'out' ? 'out' : 'in');
    setSheetType('transfer', preset.holding);
    setWhen(todayString());
  } else {
    setSheetType(filters.type === 'income' ? 'income' : 'expense');
    setWhen(todayString());
  }
  updateMoveWarning();
  updateNoteCount();

  showSheet(sheet);
  fitAmount(); // measured now that the sheet is on screen (a long amount when editing)
  sheet.querySelector('.sheet-scroll').scrollTop = 0;
  // A new expense starts with the number keyboard up. (Editing doesn't: you may only
  // want to change the category, and the keyboard would cover the sheet.)
  // Editing focuses the sheet itself: screen readers start at its title, and no focus ring
  // appears on the × (which is what the browser would pick on its own).
  if (expense) sheet.focus();
  else amountInput.focus();
}

function closeSheet() {
  dismissSheet(sheet); // slides down, then closes; the "close" listener below tidies up
}

// ===== 6c. Toast: a short message above the Add button =====
let toastTimer = null;

// showToast('Expense deleted', { undo: true }), or showToast('Expense saved', { vinyl: true })
// for the "saved" toast with the little record that spins once
function showToast(message, { undo = false, vinyl = false } = {}) {
  toastText.textContent = message;
  toastUndo.hidden = !undo;
  toastVinyl.hidden = !vinyl;
  toast.classList.toggle('has-vinyl', vinyl);
  toast.classList.add('show');
  if (vinyl && !prefersReducedMotion()) {
    toastVinyl.animate(
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
      { duration: 900, easing: 'cubic-bezier(.3, .6, .4, 1)' }
    );
  }
  clearTimeout(toastTimer);
  // 2.6s for "saved"; 3s to read a message; 5s when there's an Undo to reach for
  toastTimer = setTimeout(hideToast, undo ? 5000 : vinyl ? 2600 : 3000);
}

function hideToast() {
  toast.classList.remove('show');
  toastUndo.hidden = true;
}

// ===== 6d. Sheets: slide in, slide out, and drag down to close =====
// Both sheets (add / edit, and Backup & settings) work the same way:
// - they slide up when they open and slide down when they close;
// - you can drag one down to close it: by its top (the handle and title) any time, or by its
//   content when that's scrolled to the top. While your finger is down the sheet follows it
//   exactly, and the dimmed page behind fades with it. When you let go, a long enough drag
//   or a quick flick closes it; otherwise it slides back;
// - a sheet that's sliding can be caught with your finger mid-way.
// The animations use the Web Animations API (element.animate): smooth like CSS, controlled from JS.

// The iOS sheet curve: very steep at the start, then a gentle settle
const SHEET_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const SHEET_DIM = 0.55; // how dark the page behind gets (0 = not at all, 1 = fully ink)

function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function sheetPanel(dialog) {
  return dialog.querySelector('.sheet-panel');
}

// The darkness behind the sheet. amount: 1 = fully dimmed, 0 = not dimmed.
function dimColor(amount) {
  return `rgba(12, 31, 69, ${(SHEET_DIM * Math.min(Math.max(amount, 0), 1)).toFixed(3)})`; // --scrim
}

// Where the panel is right now, in px below its resting place (works mid-animation too)
function currentSheetY(dialog) {
  const transform = getComputedStyle(sheetPanel(dialog)).transform;
  return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m42;
}

// Puts the panel at y px below its resting place, with the dim to match (no animation)
function setSheetY(dialog, y) {
  const panel = sheetPanel(dialog);
  panel.style.transform = `translateY(${y}px)`;
  dialog.style.backgroundColor = dimColor(1 - y / panel.offsetHeight);
}

// Stops any slide in progress and holds the sheet exactly where it is. Returns that y.
function holdSheet(dialog) {
  const y = currentSheetY(dialog);
  for (const animation of [...sheetPanel(dialog).getAnimations(), ...dialog.getAnimations()]) {
    animation.cancel();
  }
  delete dialog.dataset.closing; // caught while closing: it isn't closing any more
  setSheetY(dialog, y);
  return y;
}

// Slides the sheet from wherever it is to y, then calls onDone (if it wasn't interrupted)
function slideSheet(dialog, y, duration, onDone) {
  const panel = sheetPanel(dialog);
  const fromY = currentSheetY(dialog);
  const fromColor = getComputedStyle(dialog).backgroundColor;
  holdSheet(dialog);
  setSheetY(dialog, y); // the end state; the animation below plays the way there
  if (prefersReducedMotion() || duration <= 0) {
    onDone?.();
    return;
  }
  const options = { duration, easing: SHEET_EASE };
  const slide = panel.animate(
    [{ transform: `translateY(${fromY}px)` }, { transform: `translateY(${y}px)` }], options
  );
  dialog.animate([{ backgroundColor: fromColor }, { backgroundColor: dialog.style.backgroundColor }], options);
  // onfinish doesn't run if the slide is cancelled (caught by a finger, or reopened)
  if (onDone) slide.onfinish = onDone;
}

// Opens a sheet: it slides up from below the screen
function showSheet(dialog) {
  if (!dialog.open) {
    dialog.showModal();
    setSheetY(dialog, sheetPanel(dialog).offsetHeight); // start just below the screen
  }
  slideSheet(dialog, 0, 280);
}

// Closes a sheet: it slides down, and THEN the dialog really closes. duration is shorter after
// a fast flick, so the sheet leaves at the speed your finger threw it.
function dismissSheet(dialog, duration = 200) {
  if (!dialog.open || dialog.dataset.closing) return;
  dialog.dataset.closing = 'true';
  slideSheet(dialog, sheetPanel(dialog).offsetHeight, duration, () => dialog.close());
}

// Dragging up past the top: the sheet moves less and less the further you pull (a rubber band),
// instead of stopping dead
function rubberBand(distance) {
  return 12 * Math.log1p(distance / 12);
}

function setupSheet(dialog) {
  const panel = sheetPanel(dialog);
  const scroller = dialog.querySelector('.sheet-scroll');
  let drag = null; // the touch in progress, or null

  // Esc: slide away instead of vanishing
  dialog.addEventListener('cancel', function (event) {
    event.preventDefault();
    dismissSheet(dialog);
  });

  // A tap on the dimmed area (the see-through part of the dialog) closes it
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dismissSheet(dialog);
  });

  // However it closed, clear the leftover position so it opens fresh next time
  dialog.addEventListener('close', function () {
    delete dialog.dataset.closing;
    panel.style.transform = '';
    dialog.style.backgroundColor = '';
  });

  // Touch events (not pointer events): they let us stop the content from scrolling
  // with preventDefault() once we decide the finger is dragging the sheet instead.
  panel.addEventListener('touchstart', function (event) {
    if (event.touches.length !== 1) {
      // A second finger: ignore it, keep following the first one (no jumping)
      if (drag && drag.mode !== 'dragging') drag = null;
      return;
    }
    const touch = event.touches[0];
    drag = {
      mode: 'deciding',              // 'deciding' -> 'dragging' or 'ignored'
      startX: touch.clientX,
      startY: touch.clientY,
      onContent: scroller.contains(event.target),
      contentAtTop: scroller.scrollTop <= 0,
      fromY: 0,
      samples: [{ y: touch.clientY, time: event.timeStamp }],
    };
    // A sheet caught mid-slide: hold it right where the finger landed
    if (panel.getAnimations().length) {
      drag.mode = 'dragging';
      drag.fromY = holdSheet(dialog);
    }
  }, { passive: true });

  panel.addEventListener('touchmove', function (event) {
    if (!drag || drag.mode === 'ignored') return;
    const touch = event.touches[0];
    const dy = touch.clientY - drag.startY;
    const dx = touch.clientX - drag.startX;

    if (drag.mode === 'deciding') {
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return; // too small to tell yet
      const downwards = Math.abs(dy) > Math.abs(dx) && dy > 0;
      // On the top part: any vertical drag moves the sheet. On the content: only a drag down
      // while it's scrolled to the top (otherwise the content scrolls, as normal).
      const vertical = Math.abs(dy) > Math.abs(dx);
      const takeIt = drag.onContent ? downwards && drag.contentAtTop && scroller.scrollTop <= 0 : vertical;
      if (!takeIt) {
        drag.mode = 'ignored';
        return;
      }
      drag.mode = 'dragging';
      drag.fromY = holdSheet(dialog);
      drag.startY = touch.clientY; // follow the finger from here, 1:1
    }

    // Dragging: the sheet IS the finger. preventDefault stops the content scrolling along.
    event.preventDefault();
    let y = drag.fromY + (touch.clientY - drag.startY);
    if (y < 0) y = -rubberBand(-y);
    setSheetY(dialog, y);

    // Remember the last 100ms of movement, to know how fast the finger was going at the end
    drag.samples.push({ y: touch.clientY, time: event.timeStamp });
    while (drag.samples.length > 2 && event.timeStamp - drag.samples[0].time > 100) drag.samples.shift();
  }, { passive: false });

  function release() {
    if (!drag || drag.mode !== 'dragging') {
      drag = null;
      return;
    }
    const first = drag.samples[0];
    const last = drag.samples[drag.samples.length - 1];
    const velocity = (last.y - first.y) / Math.max(last.time - first.time, 1); // px per ms, + = down
    drag = null;

    const y = currentSheetY(dialog);
    const height = panel.offsetHeight;
    // Close on distance (a third of the way down) OR on a quick flick down
    if (y > height / 3 || (velocity > 0.3 && y > 0)) {
      // Leave at the finger's speed: a fast flick closes faster
      const duration = Math.min(Math.max((height - y) / Math.max(velocity, 0.8), 120), 260);
      dismissSheet(dialog, duration);
    } else {
      slideSheet(dialog, 0, 240); // not far enough: slide back up, quickly
    }
  }

  panel.addEventListener('touchend', release);
  panel.addEventListener('touchcancel', release);
}

// ===== 6e. Swipe a row to the left to delete it =====
// The row follows your finger sideways, uncovering a red "Delete" behind it. Let go past 40%
// of the row (or flick it left) and it slides away and is deleted, with the same Undo toast
// as deleting from the sheet. Otherwise it slides back. Up-and-down still scrolls the page:
// the swipe only starts when the finger clearly moves sideways, to the left.

// Where a row is right now, in px left (-) or right (+) of its place (works mid-animation)
function currentRowX(button) {
  const transform = getComputedStyle(button).transform;
  return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41;
}

// Stops a row's slide in progress and holds it where it is. Returns that x.
function holdRow(button) {
  const x = currentRowX(button);
  button.getAnimations().forEach((animation) => animation.cancel());
  button.style.transform = `translateX(${x}px)`;
  return x;
}

// Slides a row from where it is to x, then calls onDone (unless a finger catches it first)
function slideRow(button, x, duration, onDone) {
  const fromX = holdRow(button);
  button.style.transform = `translateX(${x}px)`;
  if (prefersReducedMotion()) {
    onDone?.();
    return;
  }
  const slide = button.animate(
    [{ transform: `translateX(${fromX}px)` }, { transform: `translateX(${x}px)` }],
    { duration, easing: SHEET_EASE }
  );
  if (onDone) slide.onfinish = onDone;
}

function setupSwipeToDelete() {
  let swipe = null;         // the touch in progress, or null
  let ignoreClicksUntil = 0; // a swipe must not also count as a tap (which opens the editor)

  list.addEventListener('touchstart', function (event) {
    const button = event.target.closest('.expense-button');
    if (!button || event.touches.length !== 1) {
      if (swipe && swipe.mode !== 'dragging') swipe = null; // a second finger: ignore it
      return;
    }
    const touch = event.touches[0];
    swipe = {
      button,
      mode: 'deciding', // 'deciding' -> 'dragging' or 'ignored'
      startX: touch.clientX,
      startY: touch.clientY,
      fromX: 0,
      samples: [{ x: touch.clientX, time: event.timeStamp }],
    };
    // A row caught while sliding back: hold it under the finger
    if (button.getAnimations().length) {
      swipe.mode = 'dragging';
      swipe.fromX = holdRow(button);
    }
  }, { passive: true });

  list.addEventListener('touchmove', function (event) {
    if (!swipe || swipe.mode === 'ignored') return;
    const touch = event.touches[0];
    const dx = touch.clientX - swipe.startX;
    const dy = touch.clientY - swipe.startY;

    if (swipe.mode === 'deciding') {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; // too small to tell yet
      // Mostly up/down = scrolling, and to the right = nothing to do: leave it to the browser
      if (Math.abs(dx) <= Math.abs(dy) || dx > 0) {
        swipe.mode = 'ignored';
        return;
      }
      swipe.mode = 'dragging';
      swipe.startX = touch.clientX; // follow the finger from here, 1:1
      swipe.button.parentElement.classList.add('swiping'); // shows the red "Delete" behind it
    }

    event.preventDefault(); // the page mustn't scroll while a row is being swiped
    let x = swipe.fromX + (touch.clientX - swipe.startX);
    if (x > 0) x = rubberBand(x); // past its place to the right: resist
    swipe.button.style.transform = `translateX(${x}px)`;

    swipe.samples.push({ x: touch.clientX, time: event.timeStamp });
    while (swipe.samples.length > 2 && event.timeStamp - swipe.samples[0].time > 100) swipe.samples.shift();
  }, { passive: false });

  function release() {
    if (!swipe || swipe.mode !== 'dragging') {
      swipe = null;
      return;
    }
    const { button, samples } = swipe;
    swipe = null;
    ignoreClicksUntil = performance.now() + 400;

    const first = samples[0];
    const last = samples[samples.length - 1];
    const velocity = (last.x - first.x) / Math.max(last.time - first.time, 1); // px per ms, - = left
    const x = currentRowX(button);
    const width = button.offsetWidth;

    if (-x > width * 0.4 || (velocity < -0.4 && x < -20)) {
      // Delete: slide the rest of the way out at the finger's speed, then remove it
      const duration = Math.min(Math.max((width + x) / Math.max(-velocity, 0.8), 120), 240);
      const id = button.dataset.id;
      slideRow(button, -width, duration, function () {
        deleteExpense(id);
        showToast(`${typeName(lastDeleted)} deleted`, { undo: true });
      });
    } else {
      // not far enough: back into place, then hide the red layer again
      slideRow(button, 0, 200, () => button.parentElement.classList.remove('swiping'));
    }
  }

  list.addEventListener('touchend', release);
  list.addEventListener('touchcancel', release);

  // Right after a swipe the browser may still send a "click": don't open the editor for it.
  // (capture: true = this runs before the list's own click listener)
  list.addEventListener('click', function (event) {
    if (performance.now() < ignoreClicksUntil) {
      event.stopPropagation();
      event.preventDefault();
    }
  }, true);
}

// ===== 6f. Mottos: a different one each day =====
// Add your own to this list. One shows per day (the same one all day); tapping it shows the
// next one for as long as the app stays open.
const MOTTOS = [
  'focus on improving, not proving',
  'change is scary, staying is scarier',
  'tell people you love them',
];

// Day of the year in local time: Jan 1 = 1, Dec 31 = 365 (or 366)
function dayOfYear() {
  const now = new Date();
  return Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(now.getFullYear(), 0, 0)) / DAY_MS);
}

let mottoIndex = dayOfYear() % MOTTOS.length;

function todaysMotto() {
  return MOTTOS[dayOfYear() % MOTTOS.length];
}

function showMotto() {
  mottoBtn.textContent = MOTTOS[mottoIndex];
}

mottoBtn.addEventListener('click', function () {
  mottoIndex = (mottoIndex + 1) % MOTTOS.length;
  showMotto();
  // A quick fade-in, so the change is noticed (none with Reduce Motion)
  if (!prefersReducedMotion()) {
    mottoBtn.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' });
  }
});

// ===== 6g. Monthly recap =====
// The first time the app opens in a new month, if last month has entries: how it went.
// Remembered in localStorage "recapSeen" (the month it was shown in), so it shows once.
const RECAP_KEY = 'recapSeen';
let recapOpener = null; // the footer link, when the recap was opened from it

function loadRecapSeen() {
  try {
    return localStorage.getItem(RECAP_KEY);
  } catch (error) {
    return null;
  }
}

function saveRecapSeen(month) {
  try {
    localStorage.setItem(RECAP_KEY, month);
  } catch (error) {
    // can't remember it: the recap may show again next time, which is harmless
  }
}

function maybeShowRecap() {
  const now = currentMonth();
  if (loadRecapSeen() === now) return;
  saveRecapSeen(now); // once per month, whatever happens next
  const last = previousMonth(now);
  if (expenses.some((e) => monthOf(e) === last)) showRecap(last);
}

// Fills in and opens the recap for a month ("2026-10"): the month before, once at the start of
// a new month, or the month you're in from the footer link ("so far" instead of "done").
function showRecap(month, fromLink = false) {
  const isCurrent = month === currentMonth();
  recapOpener = fromLink ? recapBtn : null; // where focus goes back to when it closes
  // Like the lightbox: real money in and out, without balance adjustments
  const entries = expenses.filter((e) => monthOf(e) === month && !isAdjustment(e));
  const earned = entries.filter((e) => e.type === 'income').reduce((sum, e) => sum + e.amount, 0);
  const spent = entries.filter((e) => e.type === 'expense').reduce((sum, e) => sum + e.amount, 0);
  const kept = earned - spent;
  // What's left of the budget (below zero = over). Whole pesos, like the home ticket.
  const left = budget !== null ? Math.round(budget) - Math.round(spent) : null;

  recapTitle.textContent = isCurrent ? `${monthName(month)} so far.` : `${monthName(month)}, done.`;
  if (left !== null && left >= 0) {
    recapSubtitle.textContent = isCurrent ? 'Under budget so far.' : 'You stayed under budget.';
  } else if (left !== null) {
    recapSubtitle.textContent = `${formatWholePeso(-left)} over budget.`;
  } else {
    recapSubtitle.textContent = isCurrent ? "Here's how it's going." : "Here's how it went.";
  }
  recapBand.textContent = isCurrent ? '★ SO FAR ★' : '★ MONTH CLOSED ★';
  recapTicket.setAttribute('aria-label', monthNameWithYear(month));

  // The big number. With a budget: what's left of it (or how far over), so it matches the
  // "under budget" line above even in a month with no income logged. Without a budget: money
  // in minus money out.
  if (left !== null) {
    recapKeptLabel.textContent = left >= 0 ? 'Left of budget' : 'Over budget';
    recapKept.textContent = formatWholePeso(Math.abs(left));
  } else {
    recapKeptLabel.textContent = 'Kept';
    recapKept.textContent = formatBalance(kept);
  }
  recapBudget.hidden = budget === null;
  if (budget !== null) {
    recapBudgetFill.style.width = `${Math.min(spent / budget, 1) * 100}%`;
    // "Spent ₱2,700 of ₱10,000"
    recapSpentOf.textContent = `Spent ${formatWholePeso(spent)}`;
    recapBudgetOf.textContent = ` of ${formatWholePeso(budget)}`;
  }
  recapSums.textContent = `Earned ${formatWholePeso(earned)} · Spent ${formatWholePeso(spent)}`;
  recapMotto.textContent = todaysMotto();
  // "Start December" only when it opens by itself at the start of a month; opened from the
  // footer link, it just takes you back
  recapStart.textContent = isCurrent || fromLink ? 'Back to the books' : `Start ${monthName(currentMonth())}`;

  // The disco ball only when the month went well: under budget, or (no budget) money kept
  const good = budget !== null ? spent <= budget : kept > 0;
  recapGoalLine(month);
  openRecap(good, budget !== null && spent <= budget);
}

// Opens the recap ticket (a month's, or a goal reached) and plays the ball and the flecks
// when `good`. `chip`: show the poker chip if there's room.
function openRecap(good, chip) {
  disco.hidden = !good;
  recap.classList.toggle('has-ball', good);
  flecks.innerHTML = '';

  recap.showModal();
  recap.focus(); // start at the recap itself (screen readers read its title), no ring on the button

  // Shrink a very big "Kept" to fit, like the balance
  const box = recapKept.parentElement;
  for (const size of ['', 'is-medium', 'is-small']) {
    box.classList.remove('is-medium', 'is-small');
    if (size) box.classList.add(size);
    if (box.scrollWidth <= box.clientWidth) break;
  }
  // The poker chip on the recap's ticket: under budget, and room beside "Kept"
  recapChip.hidden = !(chip && chipFits(recapKept));

  if (prefersReducedMotion()) return; // the ball just hangs there; no drop, no flecks, no rise

  // The text and the lightbox rise in, half a second after it opens
  recapContent.animate(
    [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 500, delay: 500, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }
  );
  if (!good) return;

  // The ball drops in from above and settles with a small bounce
  disco.animate(
    [
      { transform: 'translateY(-220px)' },
      { transform: 'translateY(8px)', offset: 0.7 },
      { transform: 'translateY(-3px)', offset: 0.86 },
      { transform: 'translateY(0)' },
    ],
    { duration: 900, easing: 'cubic-bezier(.3, .7, .3, 1)', fill: 'backwards' }
  );
  throwFlecks();
}

// "+₱2,400 toward Emergency fund" on a month's recap: how much the first goal's number moved
// that month (the first one not reached yet, or else the first one)
function recapGoalLine(month) {
  const goal = goals.find((g) => !g.reached) ?? goals[0];
  recapGoal.hidden = !goal;
  if (!goal) return;
  const today = todayString();
  const end = endOfMonth(month) < today ? endOfMonth(month) : today;
  const change = measureAt(goal.measure, end) - measureAt(goal.measure, addDays(`${month}-01`, -1));
  recapGoal.textContent = change >= 0
    ? `${formatGain(change)} toward ${goal.name}`
    : `${formatGain(change)} on ${goal.name} this month`;
}

// A goal reached: the recap ticket with the goal on it, and the disco ball
function showGoalReached(goal) {
  recapOpener = null;
  const { of } = goalProgress(goal);
  recapTitle.textContent = 'Goal reached.';
  recapSubtitle.textContent = goal.name;
  recapBand.textContent = '★ GOAL REACHED ★';
  recapTicket.setAttribute('aria-label', `Goal reached: ${goal.name}`);
  recapKeptLabel.textContent = goal.kind === 'add' ? 'Added' : GOAL_MEASURES[goal.measure];
  recapKept.textContent = formatWholePeso(of);
  recapBudget.hidden = true;
  recapSums.textContent = `Set ${shortDate(goal.created)} · reached ${shortDate(goal.reached)}`;
  recapGoal.hidden = true;
  recapMotto.textContent = todaysMotto();
  recapStart.textContent = 'Back to the books';
  openRecap(true, false);
}

// 14 specks of light fly out from the ball once and fade: random sizes, colours and directions
function throwFlecks() {
  const colours = ['#fac92f', '#f3e9d2', '#ffffff', '#b8861b'];
  for (let i = 0; i < 14; i++) {
    const fleck = makeElement('span', 'fleck', '');
    const size = 4 + Math.round(Math.random() * 3); // 4–7px
    const colour = colours[i % colours.length];
    fleck.style.width = `${size}px`;
    fleck.style.height = `${size}px`;
    fleck.style.background = colour;
    fleck.style.boxShadow = `0 0 10px ${colour}`;
    flecks.append(fleck);

    // Spread around the ball (mostly sideways and down), 100–300px away
    const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
    const distance = 100 + Math.random() * 200;
    const x = Math.cos(angle) * distance;
    const y = Math.abs(Math.sin(angle)) * distance * 0.9 + 20;
    fleck.animate(
      [
        { opacity: 0, transform: 'translate(-50%, 0) scale(.6)' },
        { opacity: 1, transform: `translate(calc(-50% + ${x * 0.15}px), ${y * 0.15}px) scale(1)`, offset: 0.15 },
        { opacity: 0, transform: `translate(calc(-50% + ${x}px), ${y}px) scale(.8)` },
      ],
      { duration: 2600, delay: 600 + Math.random() * 500, easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'both' }
    );
  }
}

recapStart.addEventListener('click', () => recap.close());
recap.addEventListener('close', function () {
  flecks.innerHTML = '';
  // Back to where you came from: the footer link if you opened it, otherwise the Add button
  (recapOpener ?? addBtn).focus({ preventScroll: true });
  celebrateLater(); // a goal reached while the month's recap was up
});

// The recap link in the footer: the recap for the month the screen shows (pick another month
// with the pennant to see its recap again, e.g. how much of the budget was left)
recapBtn.addEventListener('click', function () {
  showRecap(filters.month, true);
});

// ===== 6h. Holdings =====
// The Holdings sheet lists each holding with its estimated value; tapping one opens the holding
// sheet on top of it (edit, enter the actual value, withdraw all, close or delete). "Move money"
// opens the add sheet on Move. Everything is redrawn by renderList(), like the rest of the page.

// The net worth line on the ticket: cash + every holding, on the day the screen is on.
// Only once you have a holding, so nothing changes until you use the feature.
function renderNetworth(balance) {
  networthBtn.hidden = holdings.length === 0;
  if (!holdings.length) return;
  const invested = investedAt(screenDate());
  const worth = formatBalance(balance + invested);
  networthBtn.textContent = '';
  networthBtn.append(
    makeElement('span', 'networth-label', 'Net worth '),
    makeElement('strong', 'networth-value', worth),
    makeElement('span', 'networth-label', ` · ${formatBalance(invested)} invested`)
  );
  networthBtn.setAttribute('aria-label',
    `Net worth ${worth}, ${formatBalance(invested)} invested. Open holdings`);
}

// Fills the Holdings sheet: the summary on top, then one row per open holding
function renderHoldings() {
  const today = todayString();
  const open = activeHoldings();
  const cash = balanceAt(null);
  const invested = investedAt(today);
  const putIn = open.reduce((sum, h) => sum + holdingPutIn(h, today), 0);

  holdingsSummary.textContent = '';
  holdingsSummary.hidden = open.length === 0;
  if (open.length) {
    const top = makeElement('div', 'holdings-total', '');
    top.append(
      makeElement('span', 'holdings-total-label', 'Invested, est.'),
      makeElement('strong', 'holdings-total-value', formatBalance(invested))
    );
    const lines = makeElement('p', 'holdings-lines', '');
    lines.append(
      makeElement('span', '', `Put in ${formatBalance(putIn)} · Gain ${formatGain(invested - putIn)}`),
      makeElement('span', '', `Cash ${formatBalance(cash)} · Net worth ${formatBalance(cash + invested)}`)
    );
    // Only when something is locked: how much you could take out today, and how much you can't yet
    const locked = open.filter((h) => isLocked(h, today)).reduce((sum, h) => sum + holdingValue(h, today), 0);
    if (locked >= 1) {
      lines.append(makeElement('span', '',
        `Available ${formatBalance(invested - locked)} · Locked ${formatBalance(locked)}`));
    }
    holdingsSummary.append(top, lines);
  }

  holdingsList.innerHTML = '';
  for (const holding of open) {
    const value = holdingValue(holding, today);
    const gain = value - holdingPutIn(holding, today);

    const item = makeElement('li', '', '');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'holding-row';
    button.dataset.holding = holding.id;

    const info = makeElement('span', 'expense-info', '');
    info.append(
      makeElement('span', 'expense-title', holding.name),
      makeElement('span', 'expense-meta', `${holding.kind} · ${rateText(holding)}`),
      makeElement('span', 'expense-meta', [heldText(holding), maturesText(holding)].filter(Boolean).join(' · '))
    );
    const amounts = makeElement('span', 'holding-amounts', '');
    const valueLine = makeElement('span', 'holding-value-text', formatBalance(value));
    valueLine.append(makeElement('small', 'est', ' est.'));
    amounts.append(valueLine, makeElement('span', 'expense-meta', `${formatGain(gain)} gain`));
    button.append(info, amounts);
    button.setAttribute('aria-label',
      `${holding.name}, ${holding.kind}, ${rateText(holding)}, ${lowerFirst(heldText(holding))}` +
      `${holding.matures ? `, ${lowerFirst(maturesText(holding))}` : ''}. ` +
      `Estimated ${formatBalance(value)}, ${formatGain(gain)} gain. Edit`);
    item.append(button);
    holdingsList.append(item);
  }

  holdingsEmpty.hidden = open.length > 0;
  holdingsMoveBtn.disabled = open.length === 0;
}

function openHoldings() {
  renderHoldings();
  showSheet(holdingsSheet);
  holdingsSheet.focus();
  holdingsSheet.querySelector('.sheet-scroll').scrollTop = 0;
}

// Where focus goes when the Holdings sheet closes: the link or the net worth line that opened it
let holdingsOpener = null;

holdingsBtn.addEventListener('click', function () {
  holdingsOpener = holdingsBtn;
  openHoldings();
});
networthBtn.addEventListener('click', function () {
  holdingsOpener = networthBtn;
  openHoldings();
});
holdingsClose.addEventListener('click', () => dismissSheet(holdingsSheet));
holdingsSheet.addEventListener('close', () => (holdingsOpener ?? holdingsBtn).focus({ preventScroll: true }));

holdingsMoveBtn.addEventListener('click', function () {
  openSheet(null, { opener: holdingsMoveBtn });
});

holdingsAddBtn.addEventListener('click', () => openHolding(null, holdingsAddBtn));

holdingsList.addEventListener('click', function (event) {
  const row = event.target.closest('button[data-holding]');
  if (row) openHolding(row.dataset.holding, row);
});

// ----- The holding sheet: add or edit one holding -----

// The holding being edited, or null when adding a new one
let editingHolding = null;
// Focus goes back here when the sheet closes
let holdingOpener = null;

// Kind chips, built once: Bank, MP2, Bonds (RTB), Fund, Other
for (const kind of HOLDING_KINDS) {
  const id = `kind-${kind.toLowerCase().replace(/[^\w]+/g, '-')}`;
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'kind';
  radio.id = id;
  radio.value = kind;
  radio.className = 'visually-hidden';
  const label = makeElement('label', 'chip', kind);
  label.htmlFor = id;
  holdingKindChips.append(radio, label);
}

function pickKind(kind) {
  const radio = holdingForm.querySelector(`input[name="kind"][value="${CSS.escape(kind)}"]`);
  if (radio) radio.checked = true;
}

// Accepts "6", "7.12" or "0": a rate from 0 to 100 with up to 2 decimals (a "%" is fine too).
// Empty counts as 0. Returns the number, or null.
function parseRate(text) {
  const cleaned = text.replace(/[%\s]/g, '');
  if (cleaned === '') return 0;
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(cleaned)) return null;
  const rate = Number(cleaned);
  return rate <= 100 ? rate : null;
}

// Fills in the line about the estimate, and which remove button (if any) to offer.
// No transfers yet: it can be deleted. Emptied (worth under ₱1): it can be closed.
// Otherwise: withdraw first.
function renderHoldingDetails(holding) {
  const today = todayString();
  const value = holdingValue(holding, today);
  const putIn = holdingPutIn(holding, today);
  holdingValueLine.textContent = '';
  holdingValueLine.append(
    makeElement('strong', '', `${formatBalance(value)} est.`),
    makeElement('span', '', ` · put in ${formatBalance(putIn)} · ${formatGain(value - putIn)} gain`),
    makeElement('span', 'holding-held', [heldText(holding), maturesText(holding)].filter(Boolean).join(' · '))
  );
  holdingActual.placeholder = String(Math.round(value));
  holdingWithdrawBtn.hidden = value < 1;

  const hasTransfers = expenses.some((e) => e.type === 'transfer' && e.holding === holding.id);
  const canDelete = !hasTransfers;
  const canClose = hasTransfers && Math.abs(value) < 1;
  holdingRemoveBtn.hidden = !(canDelete || canClose);
  holdingRemoveBtn.textContent = canDelete ? 'Delete holding' : 'Close holding';
  holdingRemoveQuestion.textContent = canDelete
    ? 'Delete this holding?'
    : 'Close it? Its transfers stay in your list.';
  holdingRemoveYes.textContent = canDelete ? 'Yes, delete' : 'Yes, close';
  holdingRemoveHint.hidden = canDelete || canClose;
  holdingRemoveConfirm.hidden = true;
}

function openHolding(id, opener) {
  editingHolding = id ? findHolding(id) : null;
  holdingOpener = opener;
  holdingForm.reset();
  for (const [field, input, error] of [
    [null, holdingNameInput, holdingNameError],
    [holdingRateField, holdingRate, holdingRateError],
    [holdingExistingField, holdingExisting, holdingExistingError],
    [holdingActualField, holdingActual, holdingActualError],
  ]) {
    error.hidden = true;
    field?.classList.remove('invalid');
    input.removeAttribute('aria-invalid');
  }
  holdingActualStatus.textContent = '';

  const h = editingHolding;
  holdingTitle.textContent = h ? 'Edit holding' : 'New holding';
  holdingSubmit.textContent = h ? 'Save changes' : 'Add holding';
  holdingExistingSection.hidden = Boolean(h);
  holdingValueSection.hidden = !h;
  holdingRemoveArea.hidden = !h;
  holdingMaturesHint.textContent = MATURES_HINT;
  if (h) {
    holdingNameInput.value = h.name;
    pickKind(h.kind);
    holdingRate.value = h.rate ? String(h.rate) : '';
    holdingTaxed.checked = h.taxed;
    holdingMatures.value = h.matures ?? '';
    renderHoldingDetails(h);
  } else {
    pickKind('Bank');
    holdingTaxed.checked = TAXED_BY_DEFAULT.includes('Bank');
    holdingMatures.value = '';
  }

  showSheet(holdingSheet);
  holdingSheet.querySelector('.sheet-scroll').scrollTop = 0;
  if (h) holdingSheet.focus();
  else holdingNameInput.focus();
}

const MATURES_HINT = 'Leave it empty if you can take the money out any time.';
// MP2 runs for 5 years from your first savings
const MP2_YEARS = 5;

// Picking a kind: a new holding gets the tax chip that's usual for it. Picking MP2 with no
// maturity date yet suggests one, 5 years from the first money in (or today). You can change both.
holdingKindChips.addEventListener('change', function (event) {
  const kind = event.target.value;
  if (!editingHolding) holdingTaxed.checked = TAXED_BY_DEFAULT.includes(kind);
  if (kind === 'MP2' && !holdingMatures.value) {
    const since = (editingHolding && heldSince(editingHolding)) || todayString();
    holdingMatures.value = addYears(since, MP2_YEARS);
    holdingMaturesHint.textContent = 'Suggested: 5 years from your first savings in it. Change it if yours is different.';
  }
});

holdingMatures.addEventListener('input', () => { holdingMaturesHint.textContent = MATURES_HINT; });

function showHoldingError(field, input, error, show) {
  error.hidden = !show;
  field?.classList.toggle('invalid', show);
  input.setAttribute('aria-invalid', String(show));
}

holdingForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = holdingNameInput.value.trim();
  const rate = parseRate(holdingRate.value);
  const existingText = holdingExisting.value.trim();
  const existing = existingText === '' ? 0 : parseAmount(existingText);

  showHoldingError(null, holdingNameInput, holdingNameError, !name);
  showHoldingError(holdingRateField, holdingRate, holdingRateError, rate === null);
  const existingBad = !editingHolding && existing === null;
  showHoldingError(holdingExistingField, holdingExisting, holdingExistingError, existingBad);
  if (!name) { holdingNameInput.focus(); return; }
  if (rate === null) { holdingRate.focus(); return; }
  if (existingBad) { holdingExisting.focus(); return; }

  const kind = holdingForm.querySelector('input[name="kind"]:checked')?.value || 'Other';
  const changes = { name, kind, rate, taxed: holdingTaxed.checked, matures: holdingMatures.value || null };
  if (editingHolding) {
    holdings = holdings.map((h) => (h.id === editingHolding.id ? { ...h, ...changes } : h));
  } else {
    holdings = holdings.concat({
      id: makeId(), ...changes, created: todayString(), existing, actual: null, closed: false,
    });
  }
  saveHoldings(holdings);
  renderList();
  const wasEditing = Boolean(editingHolding);
  dismissSheet(holdingSheet);
  showToast(wasEditing ? 'Changes saved' : 'Holding added', { vinyl: true });
});

// "Update": the real value from your bank's app becomes the new starting point for the estimate.
// It doesn't touch your cash: the money was already in the holding.
function updateHoldingActual() {
  const value = parseBalance(holdingActual.value);
  if (value === null || value < 0) {
    showHoldingError(holdingActualField, holdingActual, holdingActualError, true);
    holdingActual.focus();
    return;
  }
  showHoldingError(holdingActualField, holdingActual, holdingActualError, false);
  // time: when you typed it, so a transfer made later the same day still counts on top of it
  const actual = { value, date: todayString(), time: Date.now() };
  holdings = holdings.map((h) => (h.id === editingHolding.id ? { ...h, actual } : h));
  editingHolding = findHolding(editingHolding.id);
  saveHoldings(holdings);
  renderList();
  renderHoldingDetails(editingHolding);
  holdingActual.value = '';
  holdingActualStatus.textContent = `Updated to ${formatBalance(value)}.`;
}

holdingActualSave.addEventListener('click', updateHoldingActual);
holdingActual.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault(); // don't also submit the form
    updateHoldingActual();
  }
});

// "Withdraw all to cash": the add sheet on Move, filled in with everything it's worth
holdingWithdrawBtn.addEventListener('click', function () {
  const holding = editingHolding;
  const value = holdingValue(holding, todayString());
  dismissSheet(holdingSheet);
  openSheet(null, { holding: holding.id, direction: 'out', amount: value, opener: holdingsMoveBtn });
});

holdingRemoveBtn.addEventListener('click', function () {
  holdingRemoveBtn.hidden = true;
  holdingRemoveConfirm.hidden = false;
  holdingRemoveNo.focus(); // the safe choice, like Delete
});
holdingRemoveNo.addEventListener('click', function () {
  holdingRemoveConfirm.hidden = true;
  holdingRemoveBtn.hidden = false;
  holdingRemoveBtn.focus();
});
holdingRemoveYes.addEventListener('click', function () {
  const id = editingHolding.id;
  const hasTransfers = expenses.some((e) => e.type === 'transfer' && e.holding === id);
  // With transfers it's only closed (kept, so those rows still show its name); without, it's deleted
  holdings = hasTransfers
    ? holdings.map((h) => (h.id === id ? { ...h, closed: true } : h))
    : holdings.filter((h) => h.id !== id);
  saveHoldings(holdings);
  holdingOpener = holdingsAddBtn; // its row is gone
  renderList();
  dismissSheet(holdingSheet);
  showToast(hasTransfers ? 'Holding closed' : 'Holding deleted');
});

holdingClose.addEventListener('click', () => dismissSheet(holdingSheet));
holdingSheet.addEventListener('close', function () {
  editingHolding = null;
  const opener = holdingOpener;
  holdingOpener = null;
  // Back to the row that opened it (found again: the list was redrawn), else "+ Add holding"
  const id = opener?.dataset?.holding;
  const row = id ? holdingsList.querySelector(`button[data-holding="${CSS.escape(id)}"]`) : null;
  // (Not when the add sheet just opened on top, from "Withdraw all": its amount keeps the focus)
  if (holdingsSheet.open && !sheet.open) {
    (row || (opener?.isConnected ? opener : holdingsAddBtn)).focus({ preventScroll: true });
  }
});

// ===== 6i. Goals =====
// The home card shows your first goal that isn't reached yet; the Goals sheet lists them all;
// the goal sheet adds or edits one (on top of Goals), with the details when editing.

// A thin bar with the goal's progress (the same look as the budget bar)
function goalBar(percent) {
  const track = makeElement('span', 'budget-track goal-track', '');
  track.setAttribute('aria-hidden', 'true');
  const fill = makeElement('span', 'budget-fill', '');
  fill.style.width = `${Math.round(percent * 100)}%`;
  track.append(fill);
  return track;
}

// The home card: name and percent, the bar, one line. Hidden when every goal is reached (or none).
function renderGoalCard() {
  const goal = goals.find((g) => !g.reached);
  goalCard.hidden = !goal;
  if (!goal) return;
  const status = goalStatus(goal);
  const percent = `${Math.floor(status.percent * 100)}%`;
  goalCard.textContent = '';
  const top = makeElement('span', 'goal-card-top', '');
  top.append(makeElement('span', 'goal-card-name', goal.name), makeElement('span', 'goal-card-pct', percent));
  goalCard.append(top, goalBar(status.percent), makeElement('span', 'goal-card-line', goalLine(goal, status)));
  goalCard.setAttribute('aria-label',
    `Goal: ${goal.name}, ${percent}, ${goalAmounts(status)}. ${goalLine(goal, status)}. Open goals`);
}

function renderGoals() {
  goalsList.innerHTML = '';
  for (const goal of goals) {
    const status = goalStatus(goal);
    const item = makeElement('li', '', '');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'goal-row';
    button.dataset.goal = goal.id;
    const top = makeElement('span', 'goal-card-top', '');
    top.append(
      makeElement('span', 'goal-card-name', goal.name),
      makeElement('span', 'goal-card-pct', `${Math.floor(status.percent * 100)}%`)
    );
    const meta = makeElement('span', 'expense-meta',
      `${goalAmounts(status)} · ${GOAL_MEASURES[goal.measure].toLowerCase()}`);
    button.append(top, goalBar(status.percent), meta, makeElement('span', 'goal-card-line', goalLine(goal, status)));
    if (goal.reached) button.classList.add('is-reached');
    button.setAttribute('aria-label',
      `${goal.name}, ${goalAmounts(status)}, ${goalLine(goal, status)}. Edit`);
    item.append(button);
    goalsList.append(item);
  }
  goalsEmpty.hidden = goals.length > 0;
}

// The details at the top of the goal sheet when editing it
function renderGoalDetails(goal) {
  const status = goalStatus(goal);
  goalDetails.textContent = '';
  const top = makeElement('p', 'goal-details-top', '');
  top.append(
    makeElement('strong', '', formatBalance(Math.max(status.done, 0))),
    makeElement('span', '', ` of ${formatBalance(status.of)} · ${Math.floor(status.percent * 100)}%`)
  );
  goalDetails.append(top, goalBar(status.percent));

  const lines = [];
  if (status.reached) {
    lines.push(`Reached ${shortDate(status.reached)}. Nice.`);
  } else {
    if (status.pace) {
      const since = status.pace.short ? `since ${shortDate(status.pace.from)}` : 'last 3 months';
      lines.push(`Your pace: ${formatGain(status.perMonth)} a month (${since}).`);
    } else {
      lines.push('Your pace shows once the app has 2 weeks of your money to go on.');
    }
    if (goal.deadline && !status.deadlinePassed) {
      lines.push(`Needs ${formatBalance(status.needPerMonth)} a month to make it by ${shortDate(goal.deadline)}.`);
      if (status.perMonth !== null) {
        lines.push(status.onTrack ? 'On track.' : `Behind by ${formatBalance(status.behindBy)} at this pace.`);
      }
    } else if (status.deadlinePassed) {
      lines.push(`The deadline (${shortDate(goal.deadline)}) has passed. Change it, or keep going without one.`);
    }
    if (status.perMonth !== null) {
      lines.push(status.finish ? `At this pace: ${whenText(status.finish)}.`
        : status.perMonth > 0 ? 'At this pace: more than 10 years.' : 'Not at this pace.');
    }
    if (status.lockedNote) lines.push(status.lockedNote);
  }
  for (const line of lines) goalDetails.append(makeElement('p', 'goal-details-line', line));
}

// Marks goals reached the first time they get there, then shows the disco ball for one
// (once each, and only when nothing else is open).
function checkGoals() {
  const today = todayString();
  let changed = false;
  goals = goals.map((g) => {
    if (g.reached) return g;
    const { done, of } = goalProgress(g);
    if (done < of) return g;
    changed = true;
    return { ...g, reached: today };
  });
  if (changed) saveGoals(goals);
  celebrateLater();
}

// The disco ball for a reached goal that hasn't had one, once nothing else is open
function celebrateLater() {
  const due = goals.find((g) => g.reached && !g.celebrated);
  if (due) setTimeout(() => celebrateGoal(due.id), 450); // after a sheet has slid away
}

function celebrateGoal(id) {
  const goal = goals.find((g) => g.id === id);
  if (!goal || goal.celebrated) return;
  if (document.querySelector('dialog[open]')) return; // try again after the next change
  goals = goals.map((g) => (g.id === id ? { ...g, celebrated: true } : g));
  saveGoals(goals);
  showGoalReached(goal);
}

function openGoals() {
  renderGoals();
  showSheet(goalsSheet);
  goalsSheet.focus();
  goalsSheet.querySelector('.sheet-scroll').scrollTop = 0;
}

let goalsOpener = null;
goalsBtn.addEventListener('click', function () {
  goalsOpener = goalsBtn;
  openGoals();
});
goalCard.addEventListener('click', function () {
  goalsOpener = goalCard;
  openGoals();
});
goalsClose.addEventListener('click', () => dismissSheet(goalsSheet));
goalsSheet.addEventListener('close', function () {
  celebrateLater();
  (goalsOpener?.isConnected && !goalsOpener.hidden ? goalsOpener : goalsBtn).focus({ preventScroll: true });
});
goalsAddBtn.addEventListener('click', () => openGoal(null, goalsAddBtn));
goalsList.addEventListener('click', function (event) {
  const row = event.target.closest('button[data-goal]');
  if (row) openGoal(row.dataset.goal, row);
});

// ----- The goal sheet -----
let editingGoal = null;
let goalOpener = null;

function goalRadio(name) {
  return goalForm.querySelector(`input[name="${name}"]:checked`)?.value;
}

function setGoalRadio(name, value) {
  const radio = goalForm.querySelector(`input[name="${name}"][value="${value}"]`);
  if (radio) radio.checked = true;
}

// The amount's label and hint follow the kind and what counts:
// "Amount to add" + "Your net worth today: ₱43,835. The goal is ₱53,835."
function updateGoalAmountHint() {
  const kind = goalRadio('goal-kind');
  const measure = goalRadio('goal-measure');
  goalAmountLabel.textContent = kind === 'add' ? 'Amount to add' : 'Target amount';
  const what = GOAL_MEASURES[measure] === 'Net worth' ? 'net worth' : measure === 'cash' ? 'cash' : 'invested money';
  // An existing "add" goal counts from its own start; a new one from today
  const now = measureAt(measure, todayString());
  const start = editingGoal && editingGoal.kind === 'add' && kind === 'add' && editingGoal.measure === measure
    ? editingGoal.start
    : now;
  const amount = parseAmount(goalAmountInput.value);
  let hint = editingGoal && kind === 'add' && start !== now
    ? `Your ${what} when you set it: ${formatBalance(start)}. Today: ${formatBalance(now)}.`
    : `Your ${what} today: ${formatBalance(now)}.`;
  if (amount !== null && kind === 'add') hint += ` The goal is ${formatBalance(start + amount)}.`;
  if (amount !== null && kind === 'reach' && amount <= now) hint += " You're already there.";
  goalAmountHint.textContent = hint;
}

function openGoal(id, opener) {
  editingGoal = id ? goals.find((g) => g.id === id) : null;
  goalOpener = opener;
  goalForm.reset();
  showHoldingError(null, goalNameInput, goalNameError, false);
  showHoldingError(goalAmountField, goalAmountInput, goalAmountError, false);
  goalRemoveConfirm.hidden = true;
  goalRemoveBtn.hidden = false;

  const g = editingGoal;
  goalTitle.textContent = g ? 'Edit goal' : 'New goal';
  goalSubmit.textContent = g ? 'Save changes' : 'Set goal';
  goalRemoveArea.hidden = !g;
  goalDetails.hidden = !g;
  if (g) {
    goalNameInput.value = g.name;
    setGoalRadio('goal-kind', g.kind);
    setGoalRadio('goal-measure', g.measure);
    goalAmountInput.value = String(g.amount);
    goalDeadlineInput.value = g.deadline ?? '';
    renderGoalDetails(g);
  }
  updateGoalAmountHint();

  showSheet(goalSheet);
  goalSheet.querySelector('.sheet-scroll').scrollTop = 0;
  if (g) goalSheet.focus();
  else goalNameInput.focus();
}

goalForm.addEventListener('change', function (event) {
  if (event.target.name === 'goal-kind' || event.target.name === 'goal-measure') updateGoalAmountHint();
});
goalAmountInput.addEventListener('input', function () {
  if (!goalAmountError.hidden && parseAmount(goalAmountInput.value) !== null) {
    showHoldingError(goalAmountField, goalAmountInput, goalAmountError, false);
  }
  updateGoalAmountHint();
});

goalForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = goalNameInput.value.trim();
  const amount = parseAmount(goalAmountInput.value);
  showHoldingError(null, goalNameInput, goalNameError, !name);
  showHoldingError(goalAmountField, goalAmountInput, goalAmountError, amount === null);
  if (!name) { goalNameInput.focus(); return; }
  if (amount === null) { goalAmountInput.focus(); return; }

  const today = todayString();
  const kind = goalRadio('goal-kind') === 'reach' ? 'reach' : 'add';
  const measure = goalRadio('goal-measure') || 'networth';
  const deadline = goalDeadlineInput.value || null;
  let goal;
  if (editingGoal) {
    // Switching what counts (or switching to "add") restarts the count from today's number
    const keepStart = editingGoal.kind === 'add' && kind === 'add' && editingGoal.measure === measure;
    goal = {
      ...editingGoal, name, kind, amount, measure, deadline,
      start: keepStart ? editingGoal.start : measureAt(measure, today),
    };
    // A new target that isn't reached any more counts as not reached (and can be celebrated again)
    const { done, of } = goalProgress(goal);
    if (done < of) goal = { ...goal, reached: null, celebrated: false };
    goals = goals.map((g) => (g.id === goal.id ? goal : g));
  } else {
    goal = {
      id: makeId(), name, kind, amount, measure, deadline,
      start: measureAt(measure, today), created: today, reached: null, celebrated: false,
    };
    // Already there ("reach ₱20,000" when you have ₱43,835): reached, but no disco ball for that
    const { done, of } = goalProgress(goal);
    if (done >= of) goal = { ...goal, reached: today, celebrated: true };
    goals = goals.concat(goal);
  }
  saveGoals(goals);
  const wasEditing = Boolean(editingGoal);
  renderList();
  dismissSheet(goalSheet);
  showToast(wasEditing ? 'Changes saved' : goal.reached ? "Goal set. You're already there" : 'Goal set', { vinyl: true });
});

goalRemoveBtn.addEventListener('click', function () {
  goalRemoveBtn.hidden = true;
  goalRemoveConfirm.hidden = false;
  goalRemoveNo.focus();
});
goalRemoveNo.addEventListener('click', function () {
  goalRemoveConfirm.hidden = true;
  goalRemoveBtn.hidden = false;
  goalRemoveBtn.focus();
});
goalRemoveYes.addEventListener('click', function () {
  goals = goals.filter((g) => g.id !== editingGoal.id);
  saveGoals(goals);
  goalOpener = goalsAddBtn; // its row is gone
  renderList();
  dismissSheet(goalSheet);
  showToast('Goal deleted');
});

goalClose.addEventListener('click', () => dismissSheet(goalSheet));
goalSheet.addEventListener('close', function () {
  editingGoal = null;
  const id = goalOpener?.dataset?.goal;
  const row = id ? goalsList.querySelector(`button[data-goal="${CSS.escape(id)}"]`) : null;
  if (goalsSheet.open) (row || goalsAddBtn).focus({ preventScroll: true });
  goalOpener = null;
});

// ===== 7. Events: react to what the user does =====
form.addEventListener('submit', function (event) {
  // By default a form reloads the page when submitted. We stop that.
  event.preventDefault();

  const amount = parseAmount(amountInput.value);
  if (amount === null) {
    showAmountError(true);
    amountInput.focus();
    return;
  }
  if (!dateInput.value) {
    // "Pick a date" with the date cleared: open the date field again
    setWhen(todayString());
  }

  const picked = checkedValue('category');
  const transfer = sheetType === 'transfer';
  if (transfer && !findHolding(picked)) {
    showToast('Pick a holding first');
    return;
  }

  const values = {
    type: sheetType,
    amount,
    // No chip ticked: only possible for an adjustment, which keeps its category
    category: transfer ? TRANSFER : picked || (editingAdjustment ? ADJUSTMENT : 'Other'),
    date: dateInput.value,
    note: noteInput.value.trim(),
    // Only a transfer has these. undefined drops them (JSON leaves undefined out) when an edit
    // turns a transfer into an expense or income.
    holding: transfer ? picked : undefined,
    direction: transfer ? (checkedValue('direction') === 'out' ? 'out' : 'in') : undefined,
  };

  // The screen shows one month. If this entry is in another month, or the list is filtered to
  // the other type or another category, switch so the entry you just saved is always visible.
  if (values.date.slice(0, 7) !== filters.month) filters.month = values.date.slice(0, 7);
  if (filters.type !== 'all' && filters.type !== values.type) filters.type = 'all';
  if (filters.category !== 'all' && (values.type !== 'expense' || filters.category !== values.category)) {
    filters.category = 'all';
  }
  saveFilters(filters);

  // Same sheet, two jobs: update if we're editing, otherwise add
  const wasEditing = Boolean(editingId);
  if (editingId) {
    updateExpense(editingId, values);
  } else {
    const id = makeId();
    addExpense({ id, ...values });
    sheetOpener = { button: addBtn };
  }

  closeSheet();
  showToast(wasEditing ? 'Changes saved' : `${typeName(values)} saved`, { vinyl: true });
});

// Typing in the amount clears the error as soon as it's fixed
amountInput.addEventListener('input', function () {
  if (!amountError.hidden && parseAmount(amountInput.value) !== null) showAmountError(false);
  fitAmount();
  updateMoveWarning();
});

// A long amount (1250000.50) must stay readable in the field: step the font down
// 56 -> 44 -> 34px when the number is wider than the field. Same idea as fitTotal().
function fitAmount() {
  for (const size of ['', 'is-medium', 'is-small']) {
    amountField.classList.remove('is-medium', 'is-small');
    if (size) amountField.classList.add(size);
    if (amountInput.scrollWidth <= amountInput.clientWidth) return;
  }
}

// The Expense | Income switch, and remembering each type's last picked chip
form.addEventListener('change', function (event) {
  if (event.target.name === 'type') {
    setSheetType(event.target.value);
  } else if (event.target.name === 'category') {
    lastPicked[sheetType] = event.target.value;
    updateMoveWarning();
  } else if (event.target.name === 'direction') {
    updateMoveWarning();
  }
});

// The When chips: Today / Yesterday fill in the date; Pick a date shows the date field
form.addEventListener('change', function (event) {
  if (event.target.name !== 'when') return;
  if (event.target.value === 'today') setWhen(todayString());
  else if (event.target.value === 'yesterday') setWhen(yesterdayString());
  else {
    dateInput.hidden = false;
    dateInput.focus();
  }
});

// Picking a date that happens to be today or yesterday ticks that chip instead
dateInput.addEventListener('change', function () {
  if (dateInput.value) setWhen(dateInput.value);
});

// "input" fires on every keystroke, paste, or delete in the note box
noteInput.addEventListener('input', updateNoteCount);

sheetClose.addEventListener('click', closeSheet);

// However the sheet closed (×, Esc, backdrop, Save), tidy up and give focus back
sheet.addEventListener('close', function () {
  editingId = null;
  const opener = sheetOpener;
  sheetOpener = null;
  if (opener?.rowId) {
    // The list was redrawn, so find the row again (it may be gone, or in another month)
    const row = list.querySelector(`button[data-id="${CSS.escape(opener.rowId)}"]`);
    (row || addBtn).focus({ preventScroll: true });
  } else {
    addBtn.focus({ preventScroll: true });
  }
});

deleteBtn.addEventListener('click', () => showDeleteConfirm(true));
deleteNo.addEventListener('click', () => showDeleteConfirm(false));
deleteYes.addEventListener('click', function () {
  const id = editingId;
  sheetOpener = { button: addBtn }; // the row is gone, so focus goes to Add
  deleteExpense(id);
  closeSheet();
  showToast(`${typeName(lastDeleted)} deleted`, { undo: true });
});

toastUndo.addEventListener('click', function () {
  clearTimeout(toastTimer);
  undoDelete();
});

// ONE click listener on the whole list handles every row (this is called "event delegation").
// It still works for rows that are added later, because the list itself never gets replaced.
list.addEventListener('click', function (event) {
  // closest() finds the row button that was tapped (or null if you tapped between rows)
  const row = event.target.closest('button[data-id]');
  if (row) openSheet(row.dataset.id);
});

// Picking a month in the Live badge: remember the choice, save it, redraw.
// "change" fires when you pick a different option in the phone's month picker.
filterMonth.addEventListener('change', function () {
  filters.month = filterMonth.value;
  saveFilters(filters);
  renderList();
});

// Tapping a cone shows only that category; tapping the same cone again shows everything.
// One listener on the panel handles every cone (event delegation, like the list).
cones.addEventListener('click', function (event) {
  const cone = event.target.closest('button[data-category]');
  if (!cone) return;
  const category = cone.dataset.category;
  const hadFocus = document.activeElement === cone;
  filters.category = filters.category === category ? 'all' : category;
  // A cone is an expense category, so picking one switches the list to Expenses
  if (filters.category !== 'all') filters.type = 'expense';
  saveFilters(filters);
  renderList();
  // The panel was rebuilt, so if the cone had keyboard focus, put it back on the same cone
  if (hadFocus) cones.querySelector(`button[data-category="${CSS.escape(category)}"]`)?.focus();
});

// "Clear" next to "Showing Bills": back to every category
filterClear.addEventListener('click', function () {
  filters.category = 'all';
  saveFilters(filters);
  renderList();
});

// The All | Expenses | Income switch above the list. It also clears a picked cone,
// so the list shows exactly what the switch says.
listFilter.addEventListener('change', function (event) {
  filters.type = event.target.value;
  filters.category = 'all';
  saveFilters(filters);
  renderList();
});

// The floating Add button opens the sheet for a new entry
addBtn.addEventListener('click', () => openSheet(null));

// ===== 7b. Backup & settings sheet =====
// "Backup & settings" (under the motto) opens it, with the budget filled in
settingsBtn.addEventListener('click', function () {
  // Plain digits in the field (10000, 2500.5), so it's easy to edit
  budgetInput.value = budget === null ? '' : String(budget);
  showBudgetError(false);
  // The current balance as a hint in the Actual balance field
  actualBalanceInput.value = '';
  actualBalanceInput.placeholder = String(Math.round(balanceAt(null)));
  showFieldError(balanceField, actualBalanceInput, balanceError, false);
  balanceStatus.textContent = '';
  showSheet(settingsSheet);
  settingsSheet.focus(); // start at the sheet, not with a focus ring on the ×
  settingsSheet.querySelector('.sheet-scroll').scrollTop = 0;
});

settingsClose.addEventListener('click', () => dismissSheet(settingsSheet));

// Closed (×, Esc, backdrop): focus goes back to the link that opened it
settingsSheet.addEventListener('close', () => settingsBtn.focus({ preventScroll: true }));

function showBudgetError(show, message = 'Enter an amount, like 10000, or leave it empty') {
  budgetError.textContent = message;
  budgetError.hidden = !show;
  budgetField.classList.toggle('invalid', show);
  budgetInput.setAttribute('aria-invalid', String(show));
}

// The budget saves as you type, so closing the sheet any way never loses it.
// Empty = no budget. Something that isn't an amount shows the message and isn't saved.
budgetInput.addEventListener('input', function () {
  const text = budgetInput.value.trim();
  const value = text === '' ? null : parseAmount(text);
  if (text !== '' && value === null) {
    showBudgetError(true);
    return;
  }
  showBudgetError(false);
  if (!saveBudget(value)) {
    showBudgetError(true, "Can't save on this browser");
    return;
  }
  budget = value;
  renderLightbox(); // the lightbox behind the sheet updates straight away
});

// Accepts "12500", "12,500.50", "0" or "-350": like parseAmount, but 0 and below zero are allowed
// (for a balance). Returns the number, or null.
function parseBalance(text) {
  const trimmed = text.trim();
  const negative = /^[-−]/.test(trimmed);
  const cleaned = trimmed.replace(/^[-−]/, '').replace(/[₱,\s]/g, '');
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(cleaned)) return null;
  const amount = Math.round(Number(cleaned) * 100) / 100;
  return negative ? -amount : amount;
}

function showFieldError(field, input, error, show) {
  error.hidden = !show;
  field.classList.toggle('invalid', show);
  input.setAttribute('aria-invalid', String(show));
}

// "Update": log the difference between what you really have and the app's balance
// as an Adjustment entry (income if you have more, expense if less), dated today
function updateActualBalance() {
  const actual = parseBalance(actualBalanceInput.value);
  if (actual === null) {
    showFieldError(balanceField, actualBalanceInput, balanceError, true);
    actualBalanceInput.focus();
    return;
  }
  showFieldError(balanceField, actualBalanceInput, balanceError, false);
  const difference = Math.round((actual - balanceAt(null)) * 100) / 100;
  if (difference === 0) {
    balanceStatus.textContent = 'That already matches your balance.';
    return;
  }
  addExpense({
    id: makeId(),
    type: difference > 0 ? 'income' : 'expense',
    amount: Math.abs(difference),
    category: ADJUSTMENT,
    date: todayString(),
    note: 'Balance adjusted',
  });
  actualBalanceInput.value = '';
  actualBalanceInput.placeholder = String(Math.round(balanceAt(null)));
  balanceStatus.textContent = `Balance updated to ${formatBalance(actual)}.`;
}

balanceSaveBtn.addEventListener('click', updateActualBalance);
// The keyboard's "done" key does the same
actualBalanceInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') updateActualBalance();
});
actualBalanceInput.addEventListener('input', function () {
  if (!balanceError.hidden && parseBalance(actualBalanceInput.value) !== null) {
    showFieldError(balanceField, actualBalanceInput, balanceError, false);
  }
});

// ===== 7c. "How much money do you have right now?" =====
// Asked once (first launch, or the first time after income was added to the app), so the
// balance starts right. Existing entries stay; the opening amount is worked out backwards so the
// balance equals what you typed. Skip, or closing the sheet any other way, starts from ₱0.
let openingAnswered = false;

function askOpeningBalance() {
  openingText.textContent = expenses.length > 0
    ? 'Your past entries stay as they are.'
    : 'Your balance starts from this. You can change it any time in Backup & settings.';
  openingAmount.value = '';
  showFieldError(openingField, openingAmount, openingError, false);
  openingAnswered = false;
  showSheet(openingSheet);
  openingSheet.focus();
}

// typed: what you have now. raw: true = use it as the opening amount as is (Skip: ₱0)
function setOpening(typed, raw) {
  const net = expenses.reduce((sum, e) => sum + signedAmount(e), 0);
  const amount = raw ? typed : typed - net; // so that opening + all entries = typed
  opening = { amount: Math.round(amount * 100) / 100, date: todayString() };
  saveOpening(opening);
  openingAnswered = true;
  renderLightbox();
}

openingForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const typed = parseBalance(openingAmount.value);
  if (typed === null) {
    showFieldError(openingField, openingAmount, openingError, true);
    openingAmount.focus();
    return;
  }
  setOpening(typed, false);
  dismissSheet(openingSheet);
});

openingSkip.addEventListener('click', function () {
  setOpening(0, true);
  dismissSheet(openingSheet);
});

// Closed without Save or Skip (Esc, a tap outside, dragged down): counts as Skip
openingSheet.addEventListener('close', function () {
  if (!openingAnswered) setOpening(0, true);
  addBtn.focus({ preventScroll: true });
});

exportBtn.addEventListener('click', exportCsv);

// The Import button opens the hidden file picker
importBtn.addEventListener('click', () => importFile.click());

// "change" fires once a file has been picked. "async" lets us "await" reading the file.
importFile.addEventListener('change', async function () {
  const file = importFile.files[0];
  if (!file) return;
  try {
    showImportPreview(await readImportFile(file));
  } catch (error) {
    console.warn('Import failed:', error);
    showImportPreview({ fileName: file.name, items: [], problems: ['This file could not be read.'] });
  }
});

importMergeBtn.addEventListener('click', () => applyImport('merge'));
importReplaceBtn.addEventListener('click', onReplaceClick);
importCancelBtn.addEventListener('click', closeImportPreview);

// ===== 8. Start-up =====

// Register the service worker (sw.js), which saves the app's files so it opens offline.
// Older browsers without service workers simply skip this; the app still works online.
// It fails when you open index.html by double-clicking (file://), which is fine: it needs a web address.

const offlineStatus = document.getElementById('offline-status');

// Shows at the bottom of the page whether offline use is ready, so you can check on a phone
// (where there are no developer tools). "Ready" means BOTH: the service worker is in charge
// of this page, AND a saved copy of the page is in its cache.
async function showOfflineStatus() {
  let ready = false;
  try {
    ready = Boolean(navigator.serviceWorker.controller) && Boolean(await caches.match('./'));
  } catch (error) {
    ready = false; // caches can be unavailable (e.g. some private modes)
  }
  offlineStatus.classList.toggle('ready', ready);
  if (ready && !navigator.onLine) {
    offlineStatus.textContent = '✓ Offline: using the saved app';
  } else if (ready) {
    offlineStatus.textContent = '✓ Ready to use offline';
  } else {
    offlineStatus.textContent = 'Getting ready for offline use… keep the app open with internet for a few seconds.';
  }
}

if ('serviceWorker' in navigator) {
  showOfflineStatus();
  navigator.serviceWorker.register('sw.js')
    .then(() => navigator.serviceWorker.ready) // waits until it's installed (files saved) and active
    .then(showOfflineStatus)
    .catch((error) => {
      console.warn('Offline support not available here:', error.message);
      offlineStatus.textContent = 'Offline use is not available when the app is opened this way.';
    });
  // The worker takes charge of the page a moment after the first visit: check again then
  navigator.serviceWorker.addEventListener('controllerchange', showOfflineStatus);
  // Update the message when the internet goes away or comes back
  window.addEventListener('online', showOfflineStatus);
  window.addEventListener('offline', showOfflineStatus);
} else {
  offlineStatus.textContent = 'This browser can\'t save the app for offline use.';
}

setupSheet(sheet);
setupSheet(settingsSheet);
setupSheet(openingSheet);
setupSheet(holdingsSheet);
setupSheet(holdingSheet);
setupSheet(goalsSheet);
setupSheet(goalSheet);
setupSwipeToDelete();
askToKeepStorage();
renderList();
showMotto();
// No opening balance yet: ask for it once. Otherwise, a new month may have a recap to show.
if (opening === null) askOpeningBalance();
else maybeShowRecap();

// The web fonts are a bit wider than the phone's own, so measure the balance again once they've
// loaded (and when the phone is turned): it may need a smaller size, or no room for the poker chip.
document.fonts?.ready.then(renderLightbox);
window.addEventListener('resize', renderLightbox);
