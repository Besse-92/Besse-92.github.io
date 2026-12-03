/* ==========================================================================
   Générateur de classeurs Excel (.xlsx) sans dépendance.
   Un .xlsx est une archive ZIP de fichiers XML ; l'archive est écrite ici
   sans compression (méthode « stored »), ce qu'Excel accepte parfaitement.

   Utilisation :
     XLSX.download("fichier.xlsx", [
       { nom: "Feuille 1", largeurs: [60, 16], lignes: [
           [ { v: "Titre", s: "titre" } ],
           [ "Libellé", { v: 1234, f: "int" } ],
       ]}
     ]);
   Styles de cellule (s) : "titre", "gras", "note", "saisie" ; formats numériques
   (f) : int, dec1, dec2, pct (valeur en %), j, ans, x4. Ajouter b: true pour du
   gras. Une cellule { s: "saisie" } sans valeur est écrite vide mais encadrée
   et colorée : c'est une case à compléter par l'étudiant.
   ========================================================================== */
(function () {
  "use strict";

  const enc = new TextEncoder();
  const xmlEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");

  /* ---------- CRC32 ---------- */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  /* ---------- Archive ZIP (sans compression) ---------- */
  function zip(files) {
    const chunks = [], central = [];
    let offset = 0;
    const u16 = (v) => [v & 0xff, (v >>> 8) & 0xff];
    const u32 = (v) => [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff];
    files.forEach(({ name, data }) => {
      const nameBytes = enc.encode(name);
      const bytes = typeof data === "string" ? enc.encode(data) : data;
      const crc = crc32(bytes);
      const local = new Uint8Array([
        ...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21),
        ...u32(crc), ...u32(bytes.length), ...u32(bytes.length), ...u16(nameBytes.length), ...u16(0)
      ]);
      chunks.push(local, nameBytes, bytes);
      central.push(new Uint8Array([
        ...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21),
        ...u32(crc), ...u32(bytes.length), ...u32(bytes.length), ...u16(nameBytes.length),
        ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(offset)
      ]), nameBytes);
      offset += local.length + nameBytes.length + bytes.length;
    });
    const centralSize = central.reduce((s, c) => s + c.length, 0);
    const end = new Uint8Array([
      ...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length),
      ...u32(centralSize), ...u32(offset), ...u16(0)
    ]);
    return new Blob([...chunks, ...central, end], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  }

  /* ---------- Styles ---------- */
  const FORMATS = ["int", "dec1", "dec2", "pct", "j", "ans", "x4"];
  const NUMFMT = {
    int: "#,##0", dec1: "#,##0.0", dec2: "#,##0.00", pct: "0.0%",
    j: '0.0" j"', ans: '0.00" ans"', x4: "0.0000"
  };
  // Index des styles (cellXfs) : 0 texte, 1 gras, 2 titre, 3 note,
  // puis pour chaque format : normal (4 + 2k) et gras (5 + 2k)
  const SAISIE = 4 + 2 * FORMATS.length;
  function styleIndex(cell) {
    if (cell.s === "saisie") return SAISIE;
    if (cell.f) {
      const k = Math.max(0, FORMATS.indexOf(cell.f));
      return 4 + 2 * k + (cell.b ? 1 : 0);
    }
    return { gras: 1, titre: 2, note: 3 }[cell.s] || (cell.b ? 1 : 0);
  }
  function stylesXML() {
    const numFmts = FORMATS.map((f, k) => `<numFmt numFmtId="${164 + k}" formatCode="${xmlEsc(NUMFMT[f])}"/>`).join("");
    const xfs = [
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>',
      '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>',
      '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>',
      '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>'
    ];
    FORMATS.forEach((f, k) => {
      xfs.push(`<xf numFmtId="${164 + k}" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>`);
      xfs.push(`<xf numFmtId="${164 + k}" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/>`);
    });
    // Case à compléter : fond bleu très clair et bordure fine
    xfs.push('<xf numFmtId="164" fontId="0" fillId="2" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1"/>');
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="${FORMATS.length}">${numFmts}</numFmts>
<fonts count="4">
<font><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="14"/><color rgb="FF0A1628"/><name val="Calibri"/></font>
<font><sz val="10"/><color rgb="FF5A6B85"/><name val="Calibri"/></font>
</fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE6EEFA"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF9DB3D3"/></left><right style="thin"><color rgb="FF9DB3D3"/></right><top style="thin"><color rgb="FF9DB3D3"/></top><bottom style="thin"><color rgb="FF9DB3D3"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;
  }

  /* ---------- Feuilles ---------- */
  const colName = (i) => { let s = ""; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };

  function sheetXML(sheet) {
    const rows = sheet.lignes.map((ligne, r) => {
      const cells = ligne.map((raw, c) => {
        if (raw === null || raw === undefined || raw === "") return "";
        const cell = typeof raw === "object" ? raw : { v: raw };
        const ref = colName(c) + (r + 1);
        const s = styleIndex(cell);
        if (cell.v === null || cell.v === undefined || cell.v === "" || Number.isNaN(cell.v)) {
          return cell.s === "saisie" ? `<c r="${ref}" s="${s}"/>` : "";
        }
        if (typeof cell.v === "number") {
          const v = cell.f === "pct" ? cell.v / 100 : cell.v;
          return `<c r="${ref}" s="${s}"><v>${v}</v></c>`;
        }
        return `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(cell.v)}</t></is></c>`;
      }).join("");
      return `<row r="${r + 1}">${cells}</row>`;
    }).join("");
    const cols = (sheet.largeurs || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<sheetViews><sheetView workbookViewId="0" showGridLines="0"/></sheetViews>
${cols ? `<cols>${cols}</cols>` : ""}<sheetData>${rows}</sheetData></worksheet>`;
  }

  function sheetName(nom, used) {
    let n = String(nom).replace(/[\\/?*[\]:]/g, " ").replace(/^'+|'+$/g, "").slice(0, 31).trim() || "Feuille";
    let base = n, i = 2;
    while (used.has(n.toLowerCase())) n = base.slice(0, 28) + " " + i++;
    used.add(n.toLowerCase());
    return n;
  }

  function build(sheets) {
    const used = new Set();
    const names = sheets.map((s) => sheetName(s.nom, used));
    const files = [
      { name: "[Content_Types].xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("\n")}
</Types>` },
      { name: "_rels/.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>` },
      { name: "xl/workbook.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${names.map((n, i) => `<sheet name="${xmlEsc(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets>
</workbook>` },
      { name: "xl/_rels/workbook.xml.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("\n")}
<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>` },
      { name: "xl/styles.xml", data: stylesXML() },
      ...sheets.map((s, i) => ({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXML(s) }))
    ];
    return zip(files);
  }

  function download(filename, sheets) {
    const blob = build(sheets);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  window.XLSX = { build, download };
})();
