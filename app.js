(() => {
  // Translations
  const TRANSLATIONS = {
    fr: {
      title: "IRENOVATION SERVICES",
      subtitle: "Mustapha Ben Taleb",
      project: "Projet :",
      newProjectPlaceholder: "Nom du nouveau projet",
      materialData: "Données du matériau",
      type: "Type :",
      chooseType: "Choisir un type",
      quantity: "Quantité :",
      unit: "unité",
      unitPrice: "Prix unitaire :",
      add: "Ajouter",
      data: "Données",
      exportExcel: "Exporter Excel",
      exportExcelColored: "Excel Couleurs",
      importExcel: "Importer Excel",
      pdf: "PDF",
      stats: "Stats",
      clearAll: "Tout vider",
      date: "Date",
      projectCol: "Projet",
      typeCol: "Type",
      quantityCol: "Quantité",
      price: "Prix",
      total: "Total",
      actions: "Actions",
      totalGeneral: "Total Général",
      noData: "Aucune donnée pour ce projet. Ajoutez une ligne pour commencer.",
      delete: "Supprimer",
      costDistribution: "Répartition des Coûts",
      confirmDeletion: "Confirmer la suppression",
      confirmMessage: "Êtes-vous sûr de vouloir effacer toutes les données pour ce projet ?",
      cancel: "Annuler",
      enterProjectName: "Veuillez entrer un nom pour le nouveau projet",
      chooseTypeAlert: "Choisissez un type",
      materialTypes: {
        iron: "Fer (kg)",
        cement: "Ciment (sac)",
        sand: "Sable (m³)",
        concrete: "Béton (m³)",
        gravel: "Gravier (m³)"
      },
      defaultProjects: ["Projet A", "Projet B", "Projet C", "Nouveau..."],
      newProject: "Nouveau...",
      reportTitle: "RAPPORT DE QUANTITÉS",
      generatedOn: "Généré le:",
      materialType: "Type de Matériau",
      unitPrice2: "Prix Unitaire (DH)",
      totalDH: "Total (DH)",
      totalGeneral2: "TOTAL GÉNÉRAL:",
      summaryByType: "RÉSUMÉ PAR TYPE DE MATÉRIAU:",
      totalQuantity: "Quantité Totale",
      totalCost: "Coût Total (DH)",
      importSuccess: "Importé avec succès",
      importError: "Erreur lors de l'importation:",
      noValidData: "Aucune donnée valide trouvée dans le fichier Excel.",
      replaceConfirm: "Voulez-vous remplacer toutes les données existantes ?\n\nOui = Remplacer tout\nNon = Fusionner avec les données existantes",
      reportQuantities: "Rapport Quantités",
      pdfFilterTitle: "Sélection du contenu PDF",
      pdfFilterHint: "Choisissez les éléments à inclure (types):",
      pdfSelectAll: "Tout sélectionner",
      pdfDeselectAll: "Tout désélectionner",
      pdfGenerate: "Générer PDF",
      excelProjectsTitle: "Sélection des projets à exporter",
      excelProjectsHint: "Choisissez les projets à inclure:",
      excelGenerate: "Exporter",
      manageProjects: "Gérer les projets",
      newProject2: "Nouveau Projet",
      renameProject: "Renommer le projet",
      deleteProject: "Supprimer le projet",
      enterNewName: "Entrez le nouveau nom du projet:",
      confirmDeleteProject: "Êtes-vous sûr de vouloir supprimer ce projet et toutes ses données?",
      projectRenamed: "Projet renommé avec succès",
      projectDeleted: "Projet supprimé avec succès",
      projectNameEmpty: "Le nom du projet ne peut pas être vide",
      manageTypes: "Gérer les types",
      newType: "Nouveau Type",
      addType: "Ajouter Type",
      renameType: "Renommer Type",
      deleteType: "Supprimer Type",
      enterTypeName: "Entrez le nom du type:",
      enterNewTypeName: "Entrez le nouveau nom du type:",
      confirmDeleteType: "Êtes-vous sûr de vouloir supprimer ce type?",
      typeNameEmpty: "Le nom du type ne peut pas être vide",
      selectTypeFirst: "Sélectionnez d'abord un type",
      typeExists: "Un type avec ce nom existe déjà",
      confirmDeleteRow: "Êtes-vous sûr de vouloir supprimer cette ligne?",
      deleteRow: "Supprimer la ligne"
    },
    en: {
      title: "IRENOVATION SERVICES",
      subtitle: "Mustapha Ben Taleb",
      project: "Project:",
      newProjectPlaceholder: "New project name",
      materialData: "Material Data",
      type: "Type:",
      chooseType: "Choose a type",
      quantity: "Quantity:",
      unit: "unit",
      unitPrice: "Unit price:",
      add: "Add",
      data: "Data",
      exportExcel: "Export Excel",
      exportExcelColored: "Excel (Colored)",
      importExcel: "Import Excel",
      pdf: "PDF",
      stats: "Stats",
      clearAll: "Clear All",
      date: "Date",
      projectCol: "Project",
      typeCol: "Type",
      quantityCol: "Quantity",
      price: "Price",
      total: "Total",
      actions: "Actions",
      totalGeneral: "Grand Total",
      noData: "No data for this project. Add a line to start.",
      delete: "Delete",
      costDistribution: "Cost Distribution",
      confirmDeletion: "Confirm Deletion",
      confirmMessage: "Are you sure you want to delete all data for this project?",
      cancel: "Cancel",
      enterProjectName: "Please enter a name for the new project",
      chooseTypeAlert: "Choose a type",
      materialTypes: {
        iron: "Iron (kg)",
        cement: "Cement (bag)",
        sand: "Sand (m³)",
        concrete: "Concrete (m³)",
        gravel: "Gravel (m³)"
      },
      defaultProjects: ["Project A", "Project B", "Project C", "New..."],
      newProject: "New...",
      reportTitle: "QUANTITY REPORT",
      generatedOn: "Generated on:",
      materialType: "Material Type",
      unitPrice2: "Unit Price (DH)",
      totalDH: "Total (DH)",
      totalGeneral2: "GRAND TOTAL:",
      summaryByType: "SUMMARY BY MATERIAL TYPE:",
      totalQuantity: "Total Quantity",
      totalCost: "Total Cost (DH)",
      importSuccess: "Successfully imported",
      importError: "Import error:",
      noValidData: "No valid data found in Excel file.",
      replaceConfirm: "Do you want to replace all existing data?\n\nYes = Replace all\nNo = Merge with existing data",
      reportQuantities: "Quantities Report",
      pdfFilterTitle: "Choose PDF contents",
      pdfFilterHint: "Pick which items to include (types):",
      pdfSelectAll: "Select all",
      pdfDeselectAll: "Deselect all",
      pdfGenerate: "Generate PDF",
      excelProjectsTitle: "Select projects to export",
      excelProjectsHint: "Choose projects to include:",
      excelGenerate: "Export",
      manageProjects: "Manage Projects",
      newProject2: "New Project",
      renameProject: "Rename Project",
      deleteProject: "Delete Project",
      enterNewName: "Enter new project name:",
      confirmDeleteProject: "Are you sure you want to delete this project and all its data?",
      projectRenamed: "Project renamed successfully",
      projectDeleted: "Project deleted successfully",
      projectNameEmpty: "Project name cannot be empty",
      manageTypes: "Manage Types",
      newType: "New Type",
      addType: "Add Type",
      renameType: "Rename Type",
      deleteType: "Delete Type",
      enterTypeName: "Enter type name:",
      enterNewTypeName: "Enter new type name:",
      confirmDeleteType: "Are you sure you want to delete this type?",
      typeNameEmpty: "Type name cannot be empty",
      selectTypeFirst: "Select a type first",
      typeExists: "A type with this name already exists",
      confirmDeleteRow: "Are you sure you want to delete this row?",
      deleteRow: "Delete Row"
    }
  };

  let currentLang = localStorage.getItem('btp_lang') || 'fr';
  const t = (key) => TRANSLATIONS[currentLang][key] || key;

  const MATERIAL_TYPES = [
    "Fer (kg)",
    "Ciment (sac)",
    "Sable (m³)",
    "Béton (m³)",
    "Gravier (m³)",
  ];
  const DEFAULT_PROJECTS = ["Projet A", "Projet B", "Projet C", "Nouveau..."];
  const UNIT_MAP = {
    "Fer (kg)": "kg",
    "Ciment (sac)": "sac",
    "Sable (m³)": "m³",
    "Béton (m³)": "m³",
    "Gravier (m³)": "m³",
    "Iron (kg)": "kg",
    "Cement (bag)": "bag",
    "Sand (m³)": "m³",
    "Concrete (m³)": "m³",
    "Gravel (m³)": "m³",
  };
  const STORAGE_KEY = "btp_entries_v1"; // { project: [ {date, project, type, quantity, price, total} ] }
  const LAST_PROJECT_KEY = 'btp_current_project';
  const EXPORT_CACHE_PREFIX = 'btp_export_xls_';
  const EXPORT_NAME_PREFIX = 'btp_export_name_';
  const CUSTOM_TYPES_KEY = 'btp_custom_types';
  const HIDDEN_TYPES_KEY = 'btp_hidden_types';
  let exportCacheTimer;

  // Custom types management
  function getCustomTypes() {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_TYPES_KEY) || '[]');
    } catch {
      return [];
    }
  }
  function saveCustomTypes(types) {
    localStorage.setItem(CUSTOM_TYPES_KEY, JSON.stringify(types));
  }
  function getHiddenTypes() {
    try {
      return JSON.parse(localStorage.getItem(HIDDEN_TYPES_KEY) || '[]');
    } catch {
      return [];
    }
  }
  function saveHiddenTypes(types) {
    localStorage.setItem(HIDDEN_TYPES_KEY, JSON.stringify(types));
  }
  function getAllTypes() {
    const defaultTypes = Object.values(TRANSLATIONS[currentLang].materialTypes || {});
    const customTypes = getCustomTypes();
    const hiddenTypes = getHiddenTypes();
    const allTypes = [...defaultTypes, ...customTypes];
    // Filter out hidden types
    return allTypes.filter(type => !hiddenTypes.includes(type));
  }
  // Elements
  const projectSelect = document.getElementById("projectSelect");
  const customProject = document.getElementById("customProject");
  const typeSelect = document.getElementById("typeSelect");
  const qteInput = document.getElementById("qteInput");
  const qteUnitEl = document.getElementById("qteUnit");
  const priceInput = document.getElementById("priceInput");
  const addForm = document.getElementById("addForm");
  const tableBody = document.querySelector("#dataTable tbody");
  const totalAlert = document.getElementById("totalAlert");
  const excelExportBtn = document.getElementById("excelExportBtn");
  const excelImportBtn = document.getElementById("excelImportBtn");
  const excelExportColorBtn = document.getElementById("excelExportColorBtn");
  const excelFileInput = document.getElementById("excelFileInput");
  const pdfBtn = document.getElementById("pdfBtn");
  const clearBtn = document.getElementById("clearBtn");
  const statsModalEl = document.getElementById("statsModal");
  const statsCanvas = document.getElementById("statsCanvas");
  // PDF filter modal elements
  const pdfFilterModalEl = document.getElementById("pdfFilterModal");
  const pdfTypePills = document.getElementById("pdfTypePills");
  const pdfSelectAllBtn = document.getElementById("pdfSelectAllBtn");
  const pdfDeselectAllBtn = document.getElementById("pdfDeselectAllBtn");
  const pdfGenerateBtn = document.getElementById("pdfGenerateBtn");
  // Excel projects modal elements
  const excelProjectsModalEl = document.getElementById("excelProjectsModal");
  const excelProjectsList = document.getElementById("excelProjectsList");
  const excelProjectsSelectAllBtn = document.getElementById("excelProjectsSelectAllBtn");
  const excelProjectsDeselectAllBtn = document.getElementById("excelProjectsDeselectAllBtn");
  const excelProjectsGenerateBtn = document.getElementById("excelProjectsGenerateBtn");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const langToggle = document.getElementById("langToggle");
  const langText = document.getElementById("langText");

  let currentProject = DEFAULT_PROJECTS[0];
  let chart; // Chart.js instance

  // Utils storage
  function readAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }
  function writeAll(obj) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  }
  function getEntries(project) {
    const all = readAll();
    return Array.isArray(all[project]) ? all[project] : [];
  }
  function setEntries(project, entries) {
    const all = readAll();
    all[project] = entries;
    writeAll(all);
  }

  // Formatting helpers
  function formatNumber(n) {
    const locale = currentLang === 'fr' ? 'fr-FR' : 'en-US';
    return Number(n).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function formatCurrency(n) {
    return `${formatNumber(n)} DH`;
  }

  function todayYMD() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function updateUnit() {
    const unit = UNIT_MAP[typeSelect.value] || t('unit');
    if (qteUnitEl) qteUnitEl.textContent = unit;
  }

  // Build colored Excel HTML for a single project
  function buildColoredXlsHtml(entries, projectName) {
    const locale = currentLang === 'fr' ? 'fr-FR' : 'en-US';
    const formatNum = (n) => Number(n).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const colColors = ['#E3F2FD','#F3E5F5','#FFF9C4','#C8E6C9','#FFECB3','#FFCCBC','#B2DFDB'];
    const headerBg = '#1976D2';
    const headerColor = '#ffffff';
    const totalBg = '#FFD54F';
    const dateRow = new Date().toLocaleDateString(locale);
    const colgroup = `<colgroup><col style="width:120px"><col style="width:200px"><col style="width:260px"><col style="width:120px"><col style="width:160px"><col style="width:160px"></colgroup>`;
    const total = entries.reduce((s, e) => s + Number(e.total || 0), 0);
    const rowsHtml = entries.map((e) => {
      const cells = [
        `<td style=\"background:${colColors[0]};padding:8px 12px;\">${esc(e.date)}</td>`,
        `<td style=\"background:${colColors[1]};padding:8px 12px;\">${esc(e.project)}</td>`,
        `<td style=\"background:${colColors[2]};padding:8px 12px;\">${esc(e.type)}</td>`,
        `<td style=\"background:${colColors[3]};padding:8px 12px;text-align:right;\">${formatNum(e.quantity)}</td>`,
        `<td style=\"background:${colColors[5]};padding:8px 12px;text-align:right;\">${formatNum(e.price)} DH</td>`,
        `<td style=\"background:${colColors[6]};padding:8px 12px;text-align:right;\"><b>${formatNum(e.total)} DH</b></td>`
      ];
      return `<tr>${cells.join('')}</tr>`;
    }).join('');
    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset=\"utf-8\">
<meta http-equiv=\"Content-Type\" content=\"application/vnd.ms-excel; charset=utf-8\" />
<title>${esc(t('reportTitle'))} - ${esc(currentProject)}</title>
</head>
<body>
<table border=\"1\" cellspacing=\"0\" cellpadding=\"0\" style=\"border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;width:1200px;table-layout:fixed;\">
  <tr>
    <th colspan="6" style="background:${headerBg};color:${headerColor};font-weight:bold;font-size:14px;padding:8px;text-align:center;">${esc(t('reportTitle'))} - ${esc(projectName)}</th>
  </tr>
  <tr>
    <td colspan="6" style="background:#E3F2FD;padding:6px 8px;font-style:italic;">${esc(t('generatedOn'))} ${esc(dateRow)}</td>
  </tr>
  <tr>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('date'))}</th>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('projectCol'))}</th>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('materialType'))}</th>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('quantityCol'))}</th>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('unitPrice2'))}</th>
    <th style="background:${headerBg};color:${headerColor};padding:6px 8px;">${esc(t('totalDH'))}</th>
  </tr>
  ${rowsHtml}
  <tr>
    <td colspan="5" style="background:${totalBg};padding:6px 8px;text-align:right;font-weight:bold;">${esc(t('totalGeneral2'))}</td>
    <td style="background:${totalBg};padding:6px 8px;text-align:right;font-weight:bold;">${formatNum(total)} DH</td>
  </tr>
</table>
</body>
</html>`;
    const safeName = `${projectName}`.replace(/[^\w\-]+/g,'_');
    const filename = `${safeName}_${new Date().toISOString().slice(0,10)}.xls`;
    return { html, filename };
  }

  function saveExportToCache(projectName, html, filename) {
    try {
      localStorage.setItem(EXPORT_CACHE_PREFIX + projectName, html);
      localStorage.setItem(EXPORT_NAME_PREFIX + projectName, filename);
    } catch {}
  }

  // Build one colored .xls (HTML) containing ALL projects arranged horizontally
  function buildAllProjectsColoredXlsHtml(projectFilter) {
    const allData = readAll();
    const locale = currentLang === 'fr' ? 'fr-FR' : 'en-US';
    const formatNum = (n) => Number(n).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const esc = (s) => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const colColors = ['#E3F2FD','#F3E5F5','#FFF9C4','#C8E6C9','#FFECB3','#FFCCBC','#B2DFDB'];
    const headerBg = '#1976D2';
    const headerColor = '#ffffff';
    const totalBg = '#FFD54F';
    const dateRow = new Date().toLocaleDateString(locale);
    // Unique colors per project (cycled)
    const projectPalette = ['#1976D2','#8E24AA','#2E7D32','#F57C00','#00796B','#C2185B','#6D4C41','#0097A7','#455A64','#7B1FA2'];

    let projectNames = Object.keys(allData).filter(p => Array.isArray(allData[p]) && allData[p].length);
    if (Array.isArray(projectFilter) && projectFilter.length) {
      const set = new Set(projectFilter);
      projectNames = projectNames.filter(p => set.has(p));
    }
    if (!projectNames.length) return { html: '', filename: '' };

    const datasets = projectNames.map(p => allData[p]);
    const totals = datasets.map(arr => arr.reduce((s, e) => s + Number(e.total || 0), 0));
    const maxRows = Math.max(...datasets.map(a => a.length));

    // Build dynamic colgroup repeated per project
    const singleCols = ['120px','200px','260px','120px','160px','160px'];
    const totalCols = projectNames.length * singleCols.length;
    const colgroup = '<colgroup>' + projectNames.map(() => singleCols.map(w => `<col style="width:${w}">`).join('')).join('') + '</colgroup>';

    let rows = [];
    // Global title spanning all columns
    rows.push(`<tr><th colspan="${totalCols}" style="background:${headerBg};color:${headerColor};font-weight:bold;font-size:20px;padding:12px;text-align:center;">${esc(t('reportTitle'))} - ${esc(t('data'))}</th></tr>`);
    rows.push(`<tr><td colspan="${totalCols}" style="background:#E3F2FD;padding:6px 8px;font-style:italic;">${esc(t('generatedOn'))} ${esc(dateRow)}</td></tr>`);

    // Per-project headers (one row, horizontally) with unique colors
    rows.push('<tr>' + projectNames.map((name, idx) => {
      const hb = projectPalette[idx % projectPalette.length];
      return `<th colspan="6" style="background:${hb};color:${headerColor};font-weight:bold;font-size:16px;padding:8px 10px;text-align:center;border:2px solid ${hb};">${esc(String(name || '').toUpperCase())}</th>`;
    }).join('') + '</tr>');
    // Column headers for each project (match project color)
    const headerCells = [
      t('date'), t('projectCol'), t('materialType'), t('quantityCol'), t('unitPrice2'), t('totalDH')
    ];
    rows.push('<tr>' + projectNames.map((_, idx) => {
      const hb = projectPalette[idx % projectPalette.length];
      return headerCells.map(h => `<th style="background:${hb};color:${headerColor};padding:8px 12px;">${esc(h)}</th>`).join('');
    }).join('') + '</tr>');

    // Data rows, aligned horizontally across projects
    for (let i = 0; i < maxRows; i++) {
      rows.push('<tr>' + datasets.map(arr => {
        const e = arr[i];
        if (e) {
          return [
            `<td style="background:${colColors[0]};padding:6px 8px;">${esc(e.date)}</td>`,
            `<td style="background:${colColors[1]};padding:6px 8px;">${esc(e.project)}</td>`,
            `<td style="background:${colColors[2]};padding:6px 8px;">${esc(e.type)}</td>`,
            `<td style="background:${colColors[3]};padding:6px 8px;text-align:right;">${formatNum(e.quantity)}</td>`,
            `<td style="background:${colColors[5]};padding:6px 8px;text-align:right;">${formatNum(e.price)} DH</td>`,
            `<td style="background:${colColors[6]};padding:6px 8px;text-align:right;"><b>${formatNum(e.total)} DH</b></td>`
          ].join('');
        }
        return '<td style="padding:6px 8px;"></td>'.repeat(6);
      }).join('') + '</tr>');
    }

    // Big total banner under each project (after data rows), colored per project
    rows.push('<tr>' + projectNames.map((_, i) => {
      const hb = projectPalette[i % projectPalette.length];
      return `<td colspan="6" style="background:${hb};color:${headerColor};font-weight:bold;font-size:16px;padding:8px 10px;text-align:center;">${formatNum(totals[i])} DH</td>`;
    }).join('') + '</tr>');

    const widthPx = projectNames.length * 1200; // approximate width per project block
    const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Type" content="application/vnd.ms-excel; charset=utf-8" />
<title>${esc(t('reportTitle'))} - Multi</title>
</head>
<body>
<table border="1" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;font-size:14px;width:${widthPx}px;table-layout:fixed;">
${colgroup}
${rows.join('\n')}
</table>
</body>
</html>`;
    const filename = `Rapport_Multi_Projets_${new Date().toISOString().slice(0,10)}.xls`;
    return { html, filename };
  }

  function scheduleCacheExport() {
    clearTimeout(exportCacheTimer);
    exportCacheTimer = setTimeout(async () => {
      const entries = getEntries(currentProject);
      if (!entries.length) {
        try {
          localStorage.removeItem(EXPORT_CACHE_PREFIX + currentProject);
          localStorage.removeItem(EXPORT_NAME_PREFIX + currentProject);
        } catch {}
        return;
      }
      const { html, filename } = buildColoredXlsHtml(entries, currentProject);
      saveExportToCache(currentProject, html, filename);
    }, 300);
  }

  // Populate selects
  function initMaterialTypes() {
    const types = getAllTypes();
    const currentValue = typeSelect.value;
    typeSelect.innerHTML = `<option value="">${t('chooseType')}</option>` +
      types.map(x => `<option value="${x}">${x}</option>`).join("");
    // Try to restore previous selection if it still exists
    if (currentValue && types.includes(currentValue)) {
      typeSelect.value = currentValue;
    } else {
      typeSelect.value = "";
    }
    updateUnit();
  }
  function initProjectsSelect() {
    const savedProjects = Object.keys(readAll());
    const defaults = TRANSLATIONS[currentLang].defaultProjects || [];
    // Filter out "Nouveau..." and "New..." from the defaults
    const filteredDefaults = defaults.filter(p => p !== "Nouveau..." && p !== "New...");
    const options = Array.from(new Set([...filteredDefaults, ...savedProjects, currentProject].filter(Boolean)));
    projectSelect.innerHTML = options.map(p => `<option value="${p}">${p}</option>`).join("");
    // Remove the __NEW__ option since we now have a dedicated button
    // projectSelect.insertAdjacentHTML('beforeend', `<option value="__NEW__">${t('newProject')}</option>`);
    if (!options.includes(currentProject)) currentProject = options[0] || '';
    projectSelect.value = currentProject;
    try { localStorage.setItem(LAST_PROJECT_KEY, currentProject); } catch {}
  }

  // Render table and total
  function render() {
    const entries = getEntries(currentProject);

    if (!entries.length) {
      tableBody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">${t('noData')}</td></tr>`;
    } else {
      tableBody.innerHTML = entries.map((e, idx) => `
        <tr>
          <td>${e.date}</td>
          <td class="d-none d-md-table-cell">${e.project}</td>
          <td>${e.type}</td>
          <td class="text-end">${formatNumber(e.quantity)}</td>
          <td class="text-end d-none d-sm-table-cell">${formatCurrency(e.price)}</td>
          <td class="text-end"><strong>${formatCurrency(e.total)}</strong></td>
          <td class="text-center">
            <button class="btn btn-sm btn-outline-danger" data-action="delete" data-index="${idx}" title="${t('delete')}"><i class="bi bi-trash"></i></button>
          </td>
        </tr>
      `).join("");
    }

    const total = entries.reduce((s, e) => s + Number(e.total || 0), 0);
    totalAlert.innerHTML = `<strong>💰 ${t('totalGeneral')} : ${formatCurrency(total)}</strong>`;
    scheduleCacheExport();
  }

  // Add entry
  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let project = projectSelect.value;
    if (project === "__NEW__") {
      const name = (customProject.value || "").trim();
      if (!name) return alert(t('enterProjectName'));
      project = name;
      currentProject = project;
      initProjectsSelect();
      projectSelect.value = currentProject;
      try { localStorage.setItem(LAST_PROJECT_KEY, currentProject); } catch {}
      customProject.value = "";
      customProject.style.display = "none";
    }

    const type = typeSelect.value;
    const qte = parseFloat(String(qteInput.value).replace(',', '.')) || 0;
    const price = parseFloat(String(priceInput.value).replace(',', '.')) || 0;
    if (!type) return alert(t('chooseTypeAlert'));

    const total = qte * price;
    const entry = {
      date: todayYMD(),
      project: currentProject,
      type,
      quantity: qte,
      price: price,
      total: total,
    };

    const entries = getEntries(currentProject);
    entries.push(entry);
    setEntries(currentProject, entries);

    qteInput.value = "";
    priceInput.value = "";
    typeSelect.value = "";

    render();
  });

  // Delete row with confirmation
  const deleteRowModalEl = document.getElementById("deleteRowModal");
  const deleteRowConfirmBtn = document.getElementById("deleteRowConfirmBtn");
  const deleteRowModal = deleteRowModalEl ? new bootstrap.Modal(deleteRowModalEl) : null;
  let rowIndexToDelete = -1;

  tableBody.addEventListener("click", (e) => {
    const btn = e.target.closest('button[data-action="delete"]');
    if (!btn) return;
    rowIndexToDelete = Number(btn.getAttribute('data-index'));
    if (deleteRowModal) deleteRowModal.show();
  });

  if (deleteRowConfirmBtn) {
    deleteRowConfirmBtn.addEventListener("click", () => {
      if (rowIndexToDelete >= 0) {
        const entries = getEntries(currentProject);
        entries.splice(rowIndexToDelete, 1);
        setEntries(currentProject, entries);
        render();
        rowIndexToDelete = -1;
      }
      if (deleteRowModal) deleteRowModal.hide();
    });
  }

  // Clear all via modal confirmation
  const confirmClearModalEl = document.getElementById("confirmClearModal");
  const confirmClearBtn = document.getElementById("confirmClearBtn");
  const clearModal = confirmClearModalEl ? new bootstrap.Modal(confirmClearModalEl) : null;
  clearBtn.addEventListener("click", () => { if (clearModal) clearModal.show(); });
  if (confirmClearBtn) {
    confirmClearBtn.addEventListener("click", () => {
      setEntries(currentProject, []);
      if (clearModal) clearModal.hide();
      render();
    });
  }

  // Project selection
  projectSelect.addEventListener("change", () => {
    if (projectSelect.value === "__NEW__") {
      customProject.style.display = "block";
      customProject.focus();
      return;
    }
    currentProject = projectSelect.value;
    customProject.style.display = "none";
    try { localStorage.setItem(LAST_PROJECT_KEY, currentProject); } catch {}
    render();
  });

  // New Project Button
  const newProjectBtn = document.getElementById("newProjectBtn");
  if (newProjectBtn) {
    newProjectBtn.addEventListener("click", () => {
      projectSelect.value = "__NEW__";
      customProject.style.display = "block";
      customProject.focus();
    });
  }

  // Rename Project
  const renameProjectModalEl = document.getElementById("renameProjectModal");
  const renameProjectBtn = document.getElementById("renameProjectBtn");
  const renameProjectInput = document.getElementById("renameProjectInput");
  const renameProjectConfirmBtn = document.getElementById("renameProjectConfirmBtn");
  const renameProjectModal = renameProjectModalEl ? new bootstrap.Modal(renameProjectModalEl) : null;

  if (renameProjectBtn) {
    renameProjectBtn.addEventListener("click", () => {
      if (currentProject === "__NEW__" || !currentProject) {
        alert(t('enterProjectName'));
        return;
      }
      // Prevent renaming if it's "Nouveau..." / "New..."
      const newProjectOptions = ["Nouveau...", "New..."];
      if (newProjectOptions.includes(currentProject)) {
        alert(currentLang === 'fr' ? 'Impossible de renommer cette option.' : 'Cannot rename this option.');
        return;
      }
      if (renameProjectInput) renameProjectInput.value = currentProject;
      if (renameProjectModal) renameProjectModal.show();
    });
  }

  if (renameProjectConfirmBtn) {
    renameProjectConfirmBtn.addEventListener("click", () => {
      const newName = (renameProjectInput.value || "").trim();
      if (!newName) {
        alert(t('projectNameEmpty'));
        return;
      }
      if (newName === currentProject) {
        if (renameProjectModal) renameProjectModal.hide();
        return;
      }
      
      // Check if new name already exists
      const all = readAll();
      if (all[newName]) {
        alert(currentLang === 'fr' ? 'Un projet avec ce nom existe déjà.' : 'A project with this name already exists.');
        return;
      }

      // Rename project: move data from old name to new name
      const entries = getEntries(currentProject);
      // Update project name in all entries
      entries.forEach(e => e.project = newName);
      
      // Save with new name
      all[newName] = entries;
      // Delete old name
      delete all[currentProject];
      writeAll(all);

      // Update cache entries if they exist
      try {
        const cachedHtml = localStorage.getItem(EXPORT_CACHE_PREFIX + currentProject);
        const cachedName = localStorage.getItem(EXPORT_NAME_PREFIX + currentProject);
        if (cachedHtml) localStorage.setItem(EXPORT_CACHE_PREFIX + newName, cachedHtml);
        if (cachedName) localStorage.setItem(EXPORT_NAME_PREFIX + newName, cachedName);
        localStorage.removeItem(EXPORT_CACHE_PREFIX + currentProject);
        localStorage.removeItem(EXPORT_NAME_PREFIX + currentProject);
      } catch {}

      // Update current project and UI
      currentProject = newName;
      try { localStorage.setItem(LAST_PROJECT_KEY, currentProject); } catch {}
      initProjectsSelect();
      render();

      if (renameProjectModal) renameProjectModal.hide();
      // alert(t('projectRenamed'));
    });
  }

  // Add Type
  const addTypeModalEl = document.getElementById("addTypeModal");
  const addTypeBtn = document.getElementById("addTypeBtn");
  const addTypeInput = document.getElementById("addTypeInput");
  const addTypeConfirmBtn = document.getElementById("addTypeConfirmBtn");
  const addTypeModal = addTypeModalEl ? new bootstrap.Modal(addTypeModalEl) : null;

  if (addTypeBtn) {
    addTypeBtn.addEventListener("click", () => {
      if (addTypeInput) addTypeInput.value = "";
      if (addTypeModal) addTypeModal.show();
    });
  }

  if (addTypeConfirmBtn) {
    addTypeConfirmBtn.addEventListener("click", () => {
      const newType = (addTypeInput.value || "").trim();
      if (!newType) {
        alert(t('typeNameEmpty'));
        return;
      }

      const allTypes = getAllTypes();
      if (allTypes.includes(newType)) {
        alert(t('typeExists'));
        return;
      }

      const customTypes = getCustomTypes();
      customTypes.push(newType);
      saveCustomTypes(customTypes);

      initMaterialTypes();
      typeSelect.value = newType;
      updateUnit();

      if (addTypeModal) addTypeModal.hide();
    });
  }

  // Rename Type
  const renameTypeModalEl = document.getElementById("renameTypeModal");
  const renameTypeBtn = document.getElementById("renameTypeBtn");
  const renameTypeInput = document.getElementById("renameTypeInput");
  const renameTypeConfirmBtn = document.getElementById("renameTypeConfirmBtn");
  const renameTypeModal = renameTypeModalEl ? new bootstrap.Modal(renameTypeModalEl) : null;
  let typeToRename = "";

  if (renameTypeBtn) {
    renameTypeBtn.addEventListener("click", () => {
      const selectedType = typeSelect.value;
      if (!selectedType) {
        alert(t('selectTypeFirst'));
        return;
      }

      typeToRename = selectedType;
      if (renameTypeInput) renameTypeInput.value = selectedType;
      if (renameTypeModal) renameTypeModal.show();
    });
  }

  if (renameTypeConfirmBtn) {
    renameTypeConfirmBtn.addEventListener("click", () => {
      const newName = (renameTypeInput.value || "").trim();
      if (!newName) {
        alert(t('typeNameEmpty'));
        return;
      }
      if (newName === typeToRename) {
        if (renameTypeModal) renameTypeModal.hide();
        return;
      }

      const allTypes = getAllTypes();
      if (allTypes.includes(newName)) {
        alert(t('typeExists'));
        return;
      }

      // Update custom types list
      const customTypes = getCustomTypes();
      const index = customTypes.indexOf(typeToRename);
      if (index > -1) {
        customTypes[index] = newName;
        saveCustomTypes(customTypes);
      } else {
        // If it's a default type being renamed, add it to custom types with new name
        customTypes.push(newName);
        saveCustomTypes(customTypes);
      }

      // Update all entries that use this type
      const allData = readAll();
      let updated = false;
      Object.keys(allData).forEach(proj => {
        if (Array.isArray(allData[proj])) {
          allData[proj].forEach(entry => {
            if (entry.type === typeToRename) {
              entry.type = newName;
              updated = true;
            }
          });
        }
      });
      if (updated) writeAll(allData);

      initMaterialTypes();
      typeSelect.value = newName;
      updateUnit();
      render();

      if (renameTypeModal) renameTypeModal.hide();
    });
  }

  // Delete Type
  const deleteTypeModalEl = document.getElementById("deleteTypeModal");
  const deleteTypeBtn = document.getElementById("deleteTypeBtn");
  const deleteTypeConfirmBtn = document.getElementById("deleteTypeConfirmBtn");
  const deleteTypeModal = deleteTypeModalEl ? new bootstrap.Modal(deleteTypeModalEl) : null;
  let typeToDelete = "";

  if (deleteTypeBtn) {
    deleteTypeBtn.addEventListener("click", () => {
      const selectedType = typeSelect.value;
      if (!selectedType) {
        alert(t('selectTypeFirst'));
        return;
      }

      typeToDelete = selectedType;
      if (deleteTypeModal) deleteTypeModal.show();
    });
  }

  if (deleteTypeConfirmBtn) {
    deleteTypeConfirmBtn.addEventListener("click", () => {
      const customTypes = getCustomTypes();
      const index = customTypes.indexOf(typeToDelete);
      if (index > -1) {
        // Remove from custom types
        customTypes.splice(index, 1);
        saveCustomTypes(customTypes);
      } else {
        // It's a default type, add it to hidden list
        const hiddenTypes = getHiddenTypes();
        if (!hiddenTypes.includes(typeToDelete)) {
          hiddenTypes.push(typeToDelete);
          saveHiddenTypes(hiddenTypes);
        }
      }

      initMaterialTypes();
      render();

      if (deleteTypeModal) deleteTypeModal.hide();
    });
  }

  // Delete Project
  const deleteProjectModalEl = document.getElementById("deleteProjectModal");
  const deleteProjectBtn = document.getElementById("deleteProjectBtn");
  const deleteProjectConfirmBtn = document.getElementById("deleteProjectConfirmBtn");
  const deleteProjectModal = deleteProjectModalEl ? new bootstrap.Modal(deleteProjectModalEl) : null;

  if (deleteProjectBtn) {
    deleteProjectBtn.addEventListener("click", () => {
      if (currentProject === "__NEW__" || !currentProject) {
        alert(t('enterProjectName'));
        return;
      }
      // Prevent deleting if it's "Nouveau..." / "New..."
      const newProjectOptions = ["Nouveau...", "New..."];
      if (newProjectOptions.includes(currentProject)) {
        alert(currentLang === 'fr' ? 'Impossible de supprimer cette option.' : 'Cannot delete this option.');
        return;
      }
      if (deleteProjectModal) deleteProjectModal.show();
    });
  }

  if (deleteProjectConfirmBtn) {
    deleteProjectConfirmBtn.addEventListener("click", () => {
      const all = readAll();
      delete all[currentProject];
      writeAll(all);

      // Remove cache entries
      try {
        localStorage.removeItem(EXPORT_CACHE_PREFIX + currentProject);
        localStorage.removeItem(EXPORT_NAME_PREFIX + currentProject);
      } catch {}

      // Switch to first available project or default
      const remaining = Object.keys(all);
      if (remaining.length > 0) {
        currentProject = remaining[0];
      } else {
        const defaults = TRANSLATIONS[currentLang].defaultProjects || [];
        currentProject = defaults[0] || 'Projet A';
      }

      try { localStorage.setItem(LAST_PROJECT_KEY, currentProject); } catch {}
      initProjectsSelect();
      render();

      if (deleteProjectModal) deleteProjectModal.hide();
      // alert(t('projectDeleted'));
    });
  }

  // Excel Export (with colors) - open project selection modal, then export selected projects horizontally
  const excelProjectsModal = excelProjectsModalEl ? new bootstrap.Modal(excelProjectsModalEl) : null;

  function renderExcelProjectsList() {
    const all = readAll();
    const names = Object.keys(all).filter(p => Array.isArray(all[p]) && all[p].length);
    if (!names.length) { excelProjectsList.innerHTML = `<span class="text-muted">${t('noData')}</span>`; return; }
    const html = names.map((name, idx) => {
      const id = `excelProj_${idx}`;
      const escHtml = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      const checked = 'checked';
      return `<div class="form-check"><input class="form-check-input" type="checkbox" id="${id}" data-name="${escHtml(name)}" ${checked}><label class="form-check-label" for="${id}">${escHtml(name)}</label></div>`;
    }).join('');
    excelProjectsList.innerHTML = html;
  }

  excelExportBtn.addEventListener("click", () => {
    const all = readAll();
    const hasAny = Object.values(all).some(arr => Array.isArray(arr) && arr.length > 0);
    if (!hasAny) { alert(currentLang === 'fr' ? 'Aucune donnée à exporter.' : 'No data to export.'); return; }
    // Export ALL projects by default (no dialog)
    const { html, filename } = buildAllProjectsColoredXlsHtml();
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  // The selection modal remains available for future use but is not shown by default.
  if (excelProjectsSelectAllBtn) excelProjectsSelectAllBtn.addEventListener('click', () => {
    if (!excelProjectsList) return;
    excelProjectsList.querySelectorAll('input[type=\"checkbox\"]').forEach(i => i.checked = true);
  });
  if (excelProjectsDeselectAllBtn) excelProjectsDeselectAllBtn.addEventListener('click', () => {
    if (!excelProjectsList) return;
    excelProjectsList.querySelectorAll('input[type=\"checkbox\"]').forEach(i => i.checked = false);
  });
  if (excelProjectsGenerateBtn) excelProjectsGenerateBtn.addEventListener('click', () => {
    const selected = Array.from(excelProjectsList.querySelectorAll('input[type=\"checkbox\"]:checked')).map(i => i.getAttribute('data-name'));
    const { html, filename } = buildAllProjectsColoredXlsHtml(selected);
    const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (excelProjectsModal) excelProjectsModal.hide();
  });

  // PDF flow: open filter modal with type pills, then generate
  const pdfFilterModal = pdfFilterModalEl ? new bootstrap.Modal(pdfFilterModalEl) : null;

  function renderPdfTypePills() {
    const entries = getEntries(currentProject);
    const uniqueTypes = Array.from(new Set(entries.map(e => e.type))).filter(Boolean).sort();
    if (!uniqueTypes.length) {
      pdfTypePills.innerHTML = `<span class="text-muted">${t('noData')}</span>`;
      return;
    }
    const html = uniqueTypes.map((type, idx) => {
      const id = `pdfType_${idx}`;
      const esc = (s) => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      return `
        <div class="form-check form-check-inline">
          <input class="form-check-input" type="checkbox" id="${id}" data-type="${esc(type)}" checked>
          <label class="form-check-label" for="${id}">${esc(type)}</label>
        </div>`;
    }).join('');
    pdfTypePills.innerHTML = html;
  }

  function generatePdfForSelectedTypes() {
    const entries = getEntries(currentProject);
    const selected = Array.from(pdfTypePills.querySelectorAll('input[type="checkbox"]:checked'))
      .map(i => i.getAttribute('data-type'));
    if (!selected.length) { alert(currentLang === 'fr' ? 'Sélectionnez au moins un type.' : 'Select at least one type.'); return; }
    const filtered = entries.filter(e => selected.includes(String(e.type)));
    if (!filtered.length) { alert(currentLang === 'fr' ? 'Aucune donnée correspondante.' : 'No matching data.'); return; }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'p', unit: 'pt', format: 'a4' });

    const head = [[t('date'), t('projectCol'), t('typeCol'), t('quantityCol'), t('price'), t('total')]];
    const body = filtered.map(e => [e.date, e.project, e.type, e.quantity, e.price, e.total]);
    const total = filtered.reduce((s, e) => s + Number(e.total || 0), 0);
    body.push(["", "", "", "", t('totalGeneral'), `${total.toFixed(2)} DH`]);

    doc.setFontSize(16);
    doc.text(`${t('reportQuantities')} - ${currentProject}`, 40, 40);
    doc.autoTable({
      head,
      body,
      startY: 60,
      styles: { halign: 'center' },
      headStyles: { fillColor: [0, 74, 173], textColor: 255 },
    });
    const safeName = `${currentProject}`.replace(/[^\w\-]+/g,'_');
    doc.save(`${safeName}_rapport.pdf`);
  }

  pdfBtn.addEventListener("click", () => {
    const entries = getEntries(currentProject);
    if (!entries.length) { alert(currentLang === 'fr' ? 'Aucune donnée à exporter.' : 'No data to export.'); return; }
    renderPdfTypePills();
    if (pdfFilterModal) pdfFilterModal.show();
  });

  if (pdfSelectAllBtn) pdfSelectAllBtn.addEventListener('click', () => {
    pdfTypePills.querySelectorAll('input[type="checkbox"]').forEach(i => i.checked = true);
  });
  if (pdfDeselectAllBtn) pdfDeselectAllBtn.addEventListener('click', () => {
    pdfTypePills.querySelectorAll('input[type="checkbox"]').forEach(i => i.checked = false);
  });
  if (pdfGenerateBtn) pdfGenerateBtn.addEventListener('click', () => {
    generatePdfForSelectedTypes();
    if (pdfFilterModal) pdfFilterModal.hide();
  });

  // Excel Import
  excelImportBtn.addEventListener("click", () => {
    excelFileInput.click();
  });

  excelFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const isHtmlXls = file.name.toLowerCase().endsWith('.xls');
    const reader = new FileReader();

    if (isHtmlXls) {
      reader.onload = (event) => {
        try {
          const text = event.target.result;
          const parser = new DOMParser();
          const doc = parser.parseFromString(text, 'text/html');
          const table = doc.querySelector('table');
          if (!table) throw new Error('No table found');
          const rows = Array.from(table.querySelectorAll('tr'));
          const allImported = {};

          function pushEntry(en) {
            if (!allImported[en.project]) allImported[en.project] = [];
            allImported[en.project].push(en);
          }

          // Try horizontal layout first (repeated headers across the row)
          let parsed = false;
          for (let i = 0; i < rows.length && !parsed; i++) {
            const rowNodes = Array.from(rows[i].children);
            const cellsLower = rowNodes.map(td => td.textContent.trim().toLowerCase());
            const headerCount = cellsLower.filter(x => x === 'date').length;
            const hasProj = cellsLower.filter(x => x === 'projet' || x === 'project').length === headerCount && headerCount >= 2;
            if (!hasProj) continue;

            const colsPer = 6;
            const blocks = headerCount;
            // Read project titles from the previous row if present (each with colspan=6)
            const projectNames = [];
            if (i - 1 >= 0) {
              const prevCells = Array.from(rows[i - 1].children);
              prevCells.forEach(td => {
                const cs = parseInt(td.getAttribute('colspan') || '1', 10);
                if (cs >= colsPer) projectNames.push(td.textContent.trim());
              });
            }

            // Consume subsequent data rows until we hit a row that isn't data (e.g., big total banners with colspan)
            for (let j = i + 1; j < rows.length; j++) {
              const rnodes = Array.from(rows[j].children);
              const hasColspan = rnodes.some(td => (td.getAttribute('colspan') || '1') !== '1');
              if (hasColspan || rnodes.length !== blocks * colsPer) { parsed = true; break; }

              for (let b = 0; b < blocks; b++) {
                const base = b * colsPer;
                const cells = rnodes.slice(base, base + colsPer).map(td => td.textContent.trim());
                const date = cells[0];
                const proj = cells[1] || projectNames[b] || 'Imported';
                const type = cells[2];
                if (!date && !type) continue; // empty block
                const entry = {
                  date,
                  project: proj,
                  type,
                  quantity: Number((cells[3] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                  price: Number((cells[4] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                  total: Number((cells[5] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                };
                pushEntry(entry);
              }
            }
          }

          // Fallback: vertical layout (one project block)
          if (!parsed) {
            for (let i = 0; i < rows.length; i++) {
              const cellsLower = Array.from(rows[i].children).map(td => td.textContent.trim().toLowerCase());
              const isHeader = cellsLower.includes('date') && (cellsLower.includes('projet') || cellsLower.includes('project'));
              if (!isHeader) continue;
              for (let j = i + 1; j < rows.length; j++) {
                const tds = Array.from(rows[j].children);
                const cells = tds.map(td => td.textContent.trim());
                if (!cells[0]) { i = j; break; }
                const isTotal = /total/i.test(cells[4] || '') || /total/i.test(cells[5] || '');
                if (isTotal) { i = j; break; }
                const proj = cells[1] || 'Imported';
                const entry = {
                  date: cells[0],
                  project: proj,
                  type: cells[2],
                  quantity: Number((cells[3] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                  price: Number((cells[4] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                  total: Number((cells[5] || '0').replace(/[^\d.,-]/g,'').replace(',', '.')) || 0,
                };
                pushEntry(entry);
              }
            }
          }
          if (Object.keys(allImported).length === 0) { alert(currentLang === 'fr' ? 'Aucune donnée valide trouvée.' : 'No valid data found.'); return; }
          const confirmReplace = confirm(currentLang === 'fr'
            ? `Import multi-projets détecté (${Object.keys(allImported).length}).\n\nRemplacer les données actuelles ?\n\nOui = Remplacer tout\nNon = Fusionner`
            : `Detected multi-project import (${Object.keys(allImported).length}).\n\nReplace existing data?\n\nYes = Replace\nNo = Merge`
          );
          if (confirmReplace) {
            writeAll(allImported);
          } else {
            const existing = readAll();
            Object.keys(allImported).forEach(p => {
              if (existing[p]) existing[p] = [...existing[p], ...allImported[p]];
              else existing[p] = allImported[p];
            });
            writeAll(existing);
          }
          initProjectsSelect();
          render();
          alert(currentLang === 'fr' ? 'Importé avec succès.' : 'Successfully imported.');
        } catch (err) {
          alert((currentLang === 'fr' ? "Erreur lors de l'importation: " : 'Import error: ') + err.message);
          console.error(err);
        }
        excelFileInput.value = '';
      };
      reader.readAsText(file);
      return;
    }

    // Default XLSX path
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const allProjects = {};
        workbook.SheetNames.forEach(sheetName => {
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
          let dataStartIdx = -1;
          for (let i = 0; i < jsonData.length; i++) {
            if (jsonData[i][0] === "Date" && (jsonData[i][1] === "Projet" || jsonData[i][1] === "Project")) {
              dataStartIdx = i + 1;
              break;
            }
          }
          if (dataStartIdx === -1) return;
          const entries = [];
          for (let i = dataStartIdx; i < jsonData.length; i++) {
            const row = jsonData[i];
            const TOTAL_MARKERS = [TRANSLATIONS.fr.totalGeneral2, TRANSLATIONS.en.totalGeneral2];
            if (!row[0] || row[0] === "" || TOTAL_MARKERS.includes(row[5])) break;
            const entry = {
              date: row[0],
              project: row[1] || sheetName,
              type: row[2],
              quantity: Number(row[3]) || 0,
              price: Number(row[4]) || 0,
              total: Number(row[5]) || 0
            };
            entries.push(entry);
          }
          if (entries.length > 0) {
            allProjects[sheetName] = entries;
          }
        });
        if (Object.keys(allProjects).length === 0) {
          alert(currentLang === 'fr' ? 'Aucune donnée valide trouvée dans le fichier Excel.' : 'No valid data found in Excel file.');
          return;
        }
        const confirmReplace = confirm(
          currentLang === 'fr'
            ? `Importé ${Object.keys(allProjects).length} projet(s).\n\nVoulez-vous remplacer toutes les données existantes ?\n\nOui = Remplacer tout\nNon = Fusionner`
            : `Imported ${Object.keys(allProjects).length} project(s).\n\nReplace existing data?\n\nYes = Replace\nNo = Merge`
        );
        if (confirmReplace) {
          writeAll(allProjects);
        } else {
          const existing = readAll();
          Object.keys(allProjects).forEach(proj => {
            if (existing[proj]) {
              existing[proj] = [...existing[proj], ...allProjects[proj]];
            } else {
              existing[proj] = allProjects[proj];
            }
          });
          writeAll(existing);
        }
        initProjectsSelect();
        render();
        alert(currentLang === 'fr' ? `Importé avec succès : ${Object.keys(allProjects).length} projet(s)` : `Successfully imported: ${Object.keys(allProjects).length} project(s)`);
      } catch (err) {
        alert((currentLang === 'fr' ? "Erreur lors de l'importation: " : 'Import error: ') + err.message);
        console.error(err);
      }
      excelFileInput.value = '';
    };
    reader.readAsArrayBuffer(file);
  });

  // Stats modal render
  statsModalEl.addEventListener('shown.bs.modal', () => {
    const entries = getEntries(currentProject);
    const sums = entries.reduce((acc, e) => {
      acc[e.type] = (acc[e.type] || 0) + Number(e.total || 0);
      return acc;
    }, {});
    const labels = Object.keys(sums);
    const values = Object.values(sums);

    if (chart) chart.destroy();
    chart = new Chart(statsCanvas.getContext('2d'), {
      type: 'pie',
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: genColors(values.length) }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: { display: true, text: `${t('costDistribution')} - ${currentProject}` },
          tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${formatCurrency(ctx.raw)}` } },
          legend: { position: 'bottom' }
        }
      }
    });
  });
  statsModalEl.addEventListener('hidden.bs.modal', () => {
    if (chart) { chart.destroy(); chart = undefined; }
  });

  function genColors(n) {
    const colors = [
      '#3366CC','#DC3912','#FF9900','#109618','#990099',
      '#3B3EAC','#0099C6','#DD4477','#66AA00','#B82E2E'
    ];
    const out = [];
    for (let i=0;i<n;i++) out.push(colors[i % colors.length]);
    return out;
  }

  // Theme Toggle
  const THEME_KEY = 'btp_theme';
  
  function setTheme(theme) {
    // Remove Bootstrap bg helpers that override our CSS variables
    document.body.classList.remove('bg-light', 'bg-dark');

    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.setAttribute('data-bs-theme', 'dark');
      // Optionally use bg-dark for better baseline behind the background image
      // document.body.classList.add('bg-dark');
      themeIcon.className = 'bi bi-sun-fill';
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.setAttribute('data-bs-theme', 'light');
      // document.body.classList.add('bg-light');
      themeIcon.className = 'bi bi-moon-fill';
    }
    localStorage.setItem(THEME_KEY, theme);
  }
  
  // Load saved theme (strip bootstrap bg-* to avoid overriding)
  document.body.classList.remove('bg-light', 'bg-dark');
  const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  setTheme(savedTheme);
  
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  // Apply translations to UI
  function applyTranslations() {
    const $ = (id) => document.getElementById(id);
    const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
    set('brandTitle', t('title'));
    set('brandSubtitle', t('subtitle'));
    set('projectLabel', t('project'));
    const cp = $('customProject'); if (cp) cp.placeholder = t('newProjectPlaceholder');
    set('materialCardHeader', t('materialData'));
    set('typeLabel', t('type'));
    set('quantityLabel', t('quantity'));
    set('unitPriceLabel', t('unitPrice'));
    const addBtn = $('addButton'); if (addBtn) addBtn.textContent = t('add');
    set('dataCardHeader', t('data'));
    const exBtn = $('excelExportBtn'); if (exBtn) { exBtn.innerHTML = '<i class="bi bi-file-earmark-spreadsheet"></i> ' + t('exportExcel'); exBtn.title = t('exportExcel'); }
    const imBtn = $('excelImportBtn'); if (imBtn) { imBtn.innerHTML = '<i class="bi bi-upload"></i> ' + t('importExcel'); imBtn.title = t('importExcel'); }
    const pBtn = $('pdfBtn'); if (pBtn) { pBtn.innerHTML = '<i class="bi bi-file-earmark-pdf"></i> ' + t('pdf'); pBtn.title = t('pdf'); }
    const sBtn = $('statsBtn'); if (sBtn) { sBtn.innerHTML = '<i class="bi bi-pie-chart"></i> ' + t('stats'); }
    const cBtn = $('clearBtn'); if (cBtn) { cBtn.innerHTML = '<i class="bi bi-trash"></i> ' + t('clearAll'); cBtn.title = t('clearAll'); }
    // PDF filter modal texts
    const pft = $('pdfFilterTitle'); if (pft) pft.textContent = t('pdfFilterTitle');
    const pfh = $('pdfFilterHint'); if (pfh) pfh.textContent = t('pdfFilterHint');
    const selAll = $('pdfSelectAllBtn'); if (selAll) selAll.textContent = t('pdfSelectAll');
    const deselAll = $('pdfDeselectAllBtn'); if (deselAll) deselAll.textContent = t('pdfDeselectAll');
    const genBtn = $('pdfGenerateBtn'); if (genBtn) genBtn.innerHTML = '<i class="bi bi-file-earmark-pdf"></i> ' + t('pdfGenerate');
    // Excel projects modal texts
    const ept = $('excelProjectsTitle'); if (ept) ept.textContent = t('excelProjectsTitle');
    const eph = $('excelProjectsHint'); if (eph) eph.textContent = t('excelProjectsHint');
    const epsa = $('excelProjectsSelectAllBtn'); if (epsa) epsa.textContent = t('pdfSelectAll');
    const epda = $('excelProjectsDeselectAllBtn'); if (epda) epda.textContent = t('pdfDeselectAll');
    const epg = $('excelProjectsGenerateBtn'); if (epg) epg.innerHTML = '<i class="bi bi-file-earmark-spreadsheet"></i> ' + t('excelGenerate');
    set('dateTh', t('date'));
    set('projectTh', t('projectCol'));
    set('typeTh', t('typeCol'));
    set('quantityTh', t('quantityCol'));
    set('priceTh', t('price'));
    set('totalTh', t('total'));
    set('actionsTh', t('actions'));
    set('statsModalTitle', t('costDistribution'));
    set('confirmClearTitle', t('confirmDeletion'));
    const cBody = $('confirmClearBody'); if (cBody) cBody.textContent = t('confirmMessage');
    const cancelBtn = $('confirmClearCancelBtn'); if (cancelBtn) cancelBtn.textContent = t('cancel');
    const confirmBtn = $('confirmClearBtn'); if (confirmBtn) confirmBtn.innerHTML = '<i class="bi bi-trash"></i> ' + t('clearAll');
    // Rename project modal
    set('renameProjectTitle', t('renameProject'));
    set('renameProjectLabel', t('enterNewName'));
    const rpCancelBtn = $('renameProjectCancelBtn'); if (rpCancelBtn) rpCancelBtn.textContent = t('cancel');
    const rpConfirmBtn = $('renameProjectConfirmBtn'); if (rpConfirmBtn) rpConfirmBtn.innerHTML = '<i class="bi bi-pencil-square"></i> ' + t('renameProject');
    // Delete project modal
    set('deleteProjectTitle', t('deleteProject'));
    const dpBody = $('deleteProjectBody'); if (dpBody) dpBody.textContent = t('confirmDeleteProject');
    const dpCancelBtn = $('deleteProjectCancelBtn'); if (dpCancelBtn) dpCancelBtn.textContent = t('cancel');
    const dpConfirmBtn = $('deleteProjectConfirmBtn'); if (dpConfirmBtn) dpConfirmBtn.innerHTML = '<i class="bi bi-trash-fill"></i> ' + t('deleteProject');
    // Button titles and text
    const newProjBtn = $('newProjectBtn'); if (newProjBtn) { newProjBtn.innerHTML = '<i class="bi bi-plus-circle-fill"></i> ' + t('newProject2'); newProjBtn.title = t('newProject2'); }
    const renameBtn = $('renameProjectBtn'); if (renameBtn) { renameBtn.innerHTML = '<i class="bi bi-pencil-square"></i> ' + t('renameProject'); renameBtn.title = t('renameProject'); }
    const deleteBtn = $('deleteProjectBtn'); if (deleteBtn) { deleteBtn.innerHTML = '<i class="bi bi-trash-fill"></i> ' + t('deleteProject'); deleteBtn.title = t('deleteProject'); }
    // Type management modals
    set('addTypeTitle', t('addType'));
    set('addTypeLabel', t('enterTypeName'));
    const atCancelBtn = $('addTypeCancelBtn'); if (atCancelBtn) atCancelBtn.textContent = t('cancel');
    const atConfirmBtn = $('addTypeConfirmBtn'); if (atConfirmBtn) atConfirmBtn.innerHTML = '<i class="bi bi-plus-circle-fill"></i> ' + t('add');
    set('renameTypeTitle', t('renameType'));
    set('renameTypeLabel', t('enterNewTypeName'));
    const rtCancelBtn = $('renameTypeCancelBtn'); if (rtCancelBtn) rtCancelBtn.textContent = t('cancel');
    const rtConfirmBtn = $('renameTypeConfirmBtn'); if (rtConfirmBtn) rtConfirmBtn.innerHTML = '<i class="bi bi-pencil-square"></i> ' + t('renameType');
    set('deleteTypeTitle', t('deleteType'));
    const dtBody = $('deleteTypeBody'); if (dtBody) dtBody.textContent = t('confirmDeleteType');
    const dtCancelBtn = $('deleteTypeCancelBtn'); if (dtCancelBtn) dtCancelBtn.textContent = t('cancel');
    const dtConfirmBtn = $('deleteTypeConfirmBtn'); if (dtConfirmBtn) dtConfirmBtn.innerHTML = '<i class="bi bi-trash-fill"></i> ' + t('deleteType');
    // Type management buttons
    const addTBtn = $('addTypeBtn'); if (addTBtn) { addTBtn.innerHTML = '<i class="bi bi-plus-circle-fill"></i> ' + t('addType'); addTBtn.title = t('addType'); }
    const renameTBtn = $('renameTypeBtn'); if (renameTBtn) { renameTBtn.innerHTML = '<i class="bi bi-pencil-square"></i> ' + t('renameType'); renameTBtn.title = t('renameType'); }
    const deleteTBtn = $('deleteTypeBtn'); if (deleteTBtn) { deleteTBtn.innerHTML = '<i class="bi bi-trash-fill"></i> ' + t('deleteType'); deleteTBtn.title = t('deleteType'); }
    // Delete row modal
    set('deleteRowTitle', t('deleteRow'));
    const drBody = $('deleteRowBody'); if (drBody) drBody.textContent = t('confirmDeleteRow');
    const drCancelBtn = $('deleteRowCancelBtn'); if (drCancelBtn) drCancelBtn.textContent = t('cancel');
    const drConfirmBtn = $('deleteRowConfirmBtn'); if (drConfirmBtn) drConfirmBtn.innerHTML = '<i class="bi bi-trash-fill"></i> ' + t('delete');
    if (langText) langText.textContent = currentLang === 'fr' ? 'EN' : 'FR';
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'fr' ? 'en' : 'fr';
      localStorage.setItem('btp_lang', currentLang);
      applyTranslations();
      initMaterialTypes();
      initProjectsSelect();
      render();
    });
  }

  // Register Service Worker (PWA)
  // Only register service worker in web (http/https), not in Electron/file protocol
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  // Init
  applyTranslations();
  initMaterialTypes();

  // Try to pick last used project
  let savedProject;
  try { savedProject = localStorage.getItem(LAST_PROJECT_KEY) || ''; } catch {}
  const all = readAll();
  const existingProjects = Object.keys(all);
  if (savedProject) {
    currentProject = savedProject;
  } else if (existingProjects.length) {
    currentProject = existingProjects[0];
  }
  initProjectsSelect();
  render();
  // Tooltips
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));
  // Update unit when type changes
  typeSelect.addEventListener("change", updateUnit);
})();
