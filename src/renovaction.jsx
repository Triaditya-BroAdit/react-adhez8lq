import { useState, useEffect } from "react";

// ================================================================
// RENOVACTION v4 - Platform Jasa Konstruksi & Renovasi Indonesia
// ================================================================

// ── COLOR TOKENS ──────────────────────────────────────────────
const P = "#C8973A"; const PD = "#A07828"; const PL = "#E8B85A";
const BG = "#0D0D0D"; const CARD = "#141414"; const BORDER = "#1E1E1E";
const SURF = "#181818";
const TX = "#F0EDE8"; const MT = "#8A8580"; const DM = "#5A5550";
const AC = "#D4A843"; const OK = "#3A8C5C"; const ER = "#C84040";
const INF = "#3A6A8C"; const WN = "#C87830";

// ── DATA ──────────────────────────────────────────────────────
const SVCS = [
  { id:"renovasi", ic:"🏠", lb:"Renovasi Rumah", ds:"Renovasi total/parsial rumah tinggal" },
  { id:"ruko", ic:"🏢", lb:"Ruko & Gedung", ds:"Pembangunan ruko & gedung komersial" },
  { id:"desain", ic:"📐", lb:"Desain Arsitektur", ds:"Gambar kerja, 3D render, IMB" },
  { id:"interior", ic:"🛋️", lb:"Desain Interior", ds:"Desain & pengerjaan interior" },
  { id:"struktur", ic:"🏗️", lb:"Struktur & Pondasi", ds:"Pondasi & beton bertulang" },
  { id:"finishing", ic:"🎨", lb:"Finishing", ds:"Cat, keramik, plafon, wallpaper" },
  { id:"mep", ic:"⚡", lb:"MEP", ds:"Listrik, plumbing, HVAC" },
  { id:"landscape", ic:"🌿", lb:"Landscape", ds:"Taman, kolam, pagar, carport" },
];

const GR = {
  bronze:   { lb:"Bronze",   col:"#CD7F32", min:0,    ds:"Maks 2 proyek/bln, budget max Rp 50jt" },
  silver:   { lb:"Silver",   col:"#A8A9AD", min:200,  ds:"Maks 5 proyek/bln, budget max Rp 250jt" },
  gold:     { lb:"Gold",     col:"#C8973A", min:600,  ds:"Maks 10 proyek/bln, budget max Rp 1M" },
  platinum: { lb:"Platinum", col:"#E5E4E2", min:1500, ds:"Tidak terbatas, akses semua proyek" },
};
const GK = ["bronze","silver","gold","platinum"];

const PKGS = [
  { id:1, lb:"Starter",      pts:50,   bon:0,   pr:"250.000",   hot:false },
  { id:2, lb:"Basic",        pts:150,  bon:10,  pr:"700.000",   hot:false },
  { id:3, lb:"Professional", pts:300,  bon:25,  pr:"1.350.000", hot:true  },
  { id:4, lb:"Premium",      pts:600,  bon:60,  pr:"2.500.000", hot:false },
  { id:5, lb:"Enterprise",   pts:1200, bon:150, pr:"4.800.000", hot:false },
];

const PROJ = [
  { id:1,  ti:"Renovasi Total Rumah 2 Lantai",      ct:"renovasi", lc:"Jakarta Selatan", bg:"250.000.000",   pts:150, st:"open",        cl:"Budi Santoso",      po:"2 jam lalu",   ds:"Renovasi total rumah 2 lantai 120m2. Struktur, finishing, MEP.", bids:3,  urg:true  },
  { id:2,  ti:"Pembangunan Ruko 3 Lantai",          ct:"ruko",     lc:"Bekasi Timur",    bg:"800.000.000",   pts:400, st:"open",        cl:"CV Maju Bersama",   po:"5 jam lalu",   ds:"Ruko 3 lantai lokasi strategis, per lantai 80m2.",               bids:7,  urg:false },
  { id:3,  ti:"Desain Arsitektur Villa Modern",     ct:"desain",   lc:"Bali",            bg:"45.000.000",    pts:50,  st:"open",        cl:"Rina Wijaya",       po:"1 hari lalu",  ds:"Villa tropis 200m2, open living + kolam renang.",                bids:12, urg:false },
  { id:4,  ti:"Interior Kantor 500m2",              ct:"interior", lc:"Jakarta Pusat",   bg:"350.000.000",   pts:200, st:"in-progress", cl:"PT Teknologi Prima",po:"3 hari lalu",  ds:"Interior kantor 500m2, open space + meeting room.",              bids:0,  urg:false },
  { id:5,  ti:"Pondasi Struktur Gedung 5 Lantai",  ct:"struktur", lc:"Surabaya",        bg:"1.200.000.000", pts:600, st:"open",        cl:"PT Properti Nusa",  po:"1 hari lalu",  ds:"Pondasi tiang pancang beton gedung 5 lantai 400m2.",             bids:5,  urg:true  },
  { id:6,  ti:"Plafon dan Cat Rumah Minimalis",    ct:"finishing",lc:"Tangerang",       bg:"35.000.000",    pts:30,  st:"open",        cl:"Dewi Lestari",      po:"6 jam lalu",   ds:"Plafon gypsum dan cat eksterior-interior, 90m2.",                bids:9,  urg:false },
  { id:7,  ti:"Instalasi Listrik dan Plumbing",    ct:"mep",      lc:"Bandung",         bg:"75.000.000",    pts:60,  st:"open",        cl:"Agus Firmansyah",   po:"2 hari lalu",  ds:"MEP lengkap rumah 2 lantai 150m2.",                              bids:4,  urg:false },
  { id:8,  ti:"Pemasangan Keramik dan Granit",     ct:"finishing",lc:"Depok",           bg:"28.000.000",    pts:25,  st:"open",        cl:"Hendra K",          po:"3 jam lalu",   ds:"Keramik lantai dan dinding 3 KM + dapur, sekitar 150m2.",        bids:6,  urg:false },
  { id:9,  ti:"Pembangunan Gudang Industri",       ct:"struktur", lc:"Cikarang",        bg:"2.500.000.000", pts:800, st:"completed",   cl:"PT Logistik Nusa",  po:"2 minggu lalu",ds:"Gudang 2000m2 beserta kantor 2 lantai.",                         bids:0,  urg:false },
  { id:10, ti:"Landscape dan Taman Minimalis",     ct:"landscape",lc:"Serpong",         bg:"55.000.000",    pts:45,  st:"open",        cl:"Sari Indah",        po:"4 jam lalu",   ds:"Taman minimalis modern, kolam koi, paving carport.",             bids:5,  urg:false },
];

const CONTRS = [
  { id:1, nm:"PT Bangun Jaya Utama",  gr:"platinum", pts:2450, rt:4.9, jb:87, ct:"Jakarta",  ok:true  },
  { id:2, nm:"CV Arsitek Nusantara",  gr:"gold",     pts:980,  rt:4.7, jb:45, ct:"Bandung",  ok:true  },
  { id:3, nm:"Mandiri Konstruksi",    gr:"silver",   pts:340,  rt:4.5, jb:22, ct:"Surabaya", ok:true  },
  { id:4, nm:"Rapi Build Indonesia",  gr:"bronze",   pts:85,   rt:4.2, jb:8,  ct:"Bekasi",   ok:false },
  { id:5, nm:"Cipta Karya Mandiri",   gr:"gold",     pts:720,  rt:4.6, jb:38, ct:"Jakarta",  ok:true  },
  { id:6, nm:"Prima Konstruksi",      gr:"silver",   pts:280,  rt:4.3, jb:15, ct:"Bandung",  ok:true  },
];

const CLIS = [
  { id:1, nm:"Budi Santoso",       em:"budi@email.com",    ph:"0812-3456-7890", ct:"Jakarta",   pj:11, sp:"Rp 1.2M",  jn:"Mar 2024", st:"active" },
  { id:2, nm:"Rina Wijaya",        em:"rina@email.com",    ph:"0821-9876-5432", ct:"Bali",      pj:3,  sp:"Rp 340jt", jn:"Jun 2024", st:"active" },
  { id:3, nm:"PT Teknologi Prima", em:"info@tekpri.com",   ph:"021-5678-9012",  ct:"Jakarta",   pj:7,  sp:"Rp 2.8M",  jn:"Jan 2024", st:"active" },
  { id:4, nm:"CV Maju Bersama",    em:"cv@maju.com",       ph:"022-3456-7890",  ct:"Bekasi",    pj:15, sp:"Rp 8.4M",  jn:"Nov 2023", st:"vip"    },
  { id:5, nm:"Agus Firmansyah",    em:"agus@email.com",    ph:"0857-1234-0987", ct:"Bandung",   pj:2,  sp:"Rp 95jt",  jn:"Sep 2024", st:"active" },
  { id:6, nm:"Dewi Lestari",       em:"dewi@email.com",    ph:"0813-5555-2222", ct:"Tangerang", pj:1,  sp:"Rp 35jt",  jn:"Okt 2024", st:"new"    },
];

const REV = [
  {m:"Jan",t:142},{m:"Feb",t:168},{m:"Mar",t:195},{m:"Apr",t:210},
  {m:"Mei",t:228},{m:"Jun",t:215},{m:"Jul",t:242},{m:"Ags",t:258},
  {m:"Sep",t:247},{m:"Okt",t:271},{m:"Nov",t:284},{m:"Des",t:0},
];

const BIDS_DATA = [
  { nm:"PT Bangun Jaya Utama", gr:"platinum", rt:4.9, jb:87, amt:"215.000.000", tl:"2 bulan",   ok:true,  rec:true,  nt:"15 tahun pengalaman renovasi. Tim 12 ahli bersertifikat. Siap mulai 3 hari. Garansi 1 tahun penuh." },
  { nm:"Mandiri Konstruksi",   gr:"silver",   rt:4.5, jb:22, amt:"198.000.000", tl:"2.5 bulan", ok:true,  rec:false, nt:"Material berkualitas, garansi 1 tahun. Portfolio lengkap tersedia. Bayar per milestone." },
  { nm:"Rapi Build Indonesia", gr:"bronze",   rt:4.2, jb:8,  amt:"182.000.000", tl:"3 bulan",   ok:false, rec:false, nt:"Harga terjangkau tanpa mengurangi kualitas. Fokus pada kepuasan klien." },
];

const JOBS = [
  { id:1, pr:"Interior Kantor 500m2", cl:"PT Teknologi Prima", vl:"350.000.000", prog:40, dl:"30 Jan 2025",
    ms:[
      { nm:"Mobilisasi dan Persiapan", pct:100, done:true,  pay:"35.000.000"  },
      { nm:"Partisi dan Plafon",       pct:40,  done:false, pay:"87.500.000"  },
      { nm:"Mekanikal dan Elektrikal", pct:0,   done:false, pay:"87.500.000"  },
      { nm:"Finishing dan Furniture",  pct:0,   done:false, pay:"105.000.000" },
      { nm:"Testing dan Serah Terima", pct:0,   done:false, pay:"35.000.000"  },
    ]
  },
  { id:2, pr:"Instalasi Listrik dan Plumbing", cl:"Agus Firmansyah", vl:"65.000.000", prog:75, dl:"15 Des 2024",
    ms:[
      { nm:"Survey dan Material",     pct:100, done:true,  pay:"10.000.000" },
      { nm:"Instalasi Listrik",       pct:100, done:true,  pay:"25.000.000" },
      { nm:"Instalasi Plumbing",      pct:80,  done:false, pay:"22.000.000" },
      { nm:"Testing dan Commissioning",pct:0,  done:false, pay:"8.000.000"  },
    ]
  },
];

const MSGS_DATA = [
  { id:1, fr:"PT Bangun Jaya Utama", ic:"🏗️", pr:"Renovasi Total Rumah 2 Lantai",  last:"Kami tertarik. 15 tahun pengalaman.", tm:"10:24", unread:true,  gr:"platinum" },
  { id:2, fr:"Mandiri Konstruksi",   ic:"🔨", pr:"Renovasi Total Rumah 2 Lantai",  last:"Estimasi Rp 215jt, 2 bulan. Garansi 1 tahun.", tm:"09:15", unread:true,  gr:"silver" },
  { id:3, fr:"CV Arsitek Nusantara", ic:"📐", pr:"Desain Arsitektur Villa Modern", last:"Revisi gambar ke-2 sudah dikirimkan.", tm:"Kemarin", unread:false, gr:"gold"    },
];

const NOTIFS_DATA = [
  { id:1, ic:"📨", msg:"PT Bangun Jaya mengajukan penawaran Rp 215jt untuk Renovasi Rumah 2L", tm:"10 mnt lalu", read:false },
  { id:2, ic:"📨", msg:"Mandiri Konstruksi mengajukan penawaran Rp 198jt", tm:"1 jam lalu", read:false },
  { id:3, ic:"🔔", msg:"Interior Kantor 500m2 - kontraktor laporkan progres 40%", tm:"3 jam lalu", read:true },
  { id:4, ic:"💰", msg:"Milestone 1 diverifikasi - Rp 35jt dikirim ke kontraktor", tm:"Kemarin", read:true },
  { id:5, ic:"✅", msg:"Proyek Desain 3D selesai, rating dapat diberikan", tm:"2 hari lalu", read:true },
];

// ── STYLE HELPERS ────────────────────────────────────────────
function s(base, hover, active) { return base; }

function gbadge(gr, size) {
  const g = GR[gr] || GR.bronze;
  const pad = size === "lg" ? "9px 18px" : size === "md" ? "6px 13px" : "4px 9px";
  const fs = size === "lg" ? 13 : size === "md" ? 11 : 9;
  return { bg: g.col + "22", border: "1px solid " + g.col + "55", color: g.col, padding: pad, fontSize: fs, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", borderRadius: 4, display: "inline-block" };
}

// ── ATOMS ────────────────────────────────────────────────────
function GBadge({ gr, size }) {
  const st = gbadge(gr, size);
  return <span style={st}>{GR[gr] ? GR[gr].lb : "Bronze"}</span>;
}

function PBadge({ pts }) {
  return (
    <span style={{ background: P + "20", border: "1px solid " + P + "40", color: P, padding: "4px 9px", borderRadius: 4, fontSize: 9, fontWeight: 700 }}>
      {"⬡ " + pts + " pts"}
    </span>
  );
}

function StatusPill({ st }) {
  const map = {
    open:        { l: "Terbuka",   c: OK },
    "in-progress":{ l: "Dikerjakan", c: INF },
    completed:   { l: "Selesai",   c: MT },
    cancelled:   { l: "Dibatalkan", c: ER },
    disputed:    { l: "Sengketa",  c: WN },
    pending:     { l: "Menunggu",  c: WN },
    accepted:    { l: "Diterima",  c: OK },
    rejected:    { l: "Ditolak",   c: ER },
  };
  const info = map[st] || map.open;
  return (
    <span style={{ background: info.c + "20", border: "1px solid " + info.c + "50", color: info.c, padding: "3px 9px", borderRadius: 20, fontSize: 10, fontWeight: 600 }}>
      {info.l}
    </span>
  );
}

function Card({ children, style, flat }) {
  const [hov, setHov] = useState(false);
  const base = {
    background: CARD,
    border: "1px solid " + (hov && !flat ? P + "50" : BORDER),
    borderRadius: 12,
    transition: "all 0.2s",
    transform: hov && !flat ? "translateY(-2px)" : "none",
    boxShadow: hov && !flat ? "0 8px 28px " + P + "12" : "none",
  };
  return (
    <div
      style={style ? Object.assign({}, base, style) : base}
      onMouseEnter={() => !flat && setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {children}
    </div>
  );
}

function Btn({ children, v, sz, onClick, disabled, style, icon }) {
  const [hov, setHov] = useState(false);
  const variant = v || "primary";
  const size = sz || "md";
  const padMap = { sm: "7px 14px", md: "10px 19px", lg: "13px 27px" };
  const fsMap  = { sm: 11, md: 12, lg: 14 };
  const varMap = {
    primary: { bg: hov ? PD : P,          color: BG,  border: "none" },
    outline: { bg: hov ? P + "18" : "transparent", color: P,  border: "1px solid " + P + "55" },
    ghost:   { bg: hov ? SURF + "dd" : "transparent", color: TX, border: "1px solid " + BORDER },
    danger:  { bg: hov ? "#A03030" : ER,  color: "#fff", border: "none" },
    success: { bg: hov ? "#2A7A4C" : OK,  color: "#fff", border: "none" },
  };
  const vv = varMap[variant] || varMap.primary;
  const base = {
    background: vv.bg, color: vv.color, border: vv.border,
    padding: padMap[size] || padMap.md,
    fontSize: fsMap[size] || 12,
    fontWeight: 700, cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1, transition: "all 0.18s",
    display: "inline-flex", alignItems: "center", gap: 5,
    fontFamily: "inherit", borderRadius: 8,
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={style ? Object.assign({}, base, style) : base}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}

function Field({ label, value, onChange, ph, type, req }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label style={{ display: "block", fontSize: 9, color: MT, marginBottom: 4, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
          {label}{req && <span style={{ color: P }}> *</span>}
        </label>
      )}
      <input
        type={type || "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ph}
        style={{ width: "100%", background: SURF, border: "1px solid " + BORDER, borderRadius: 7, padding: "9px 11px", color: TX, fontSize: 11, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }}
        onFocus={(e) => { e.target.style.borderColor = P; }}
        onBlur={(e) => { e.target.style.borderColor = BORDER; }}
      />
    </div>
  );
}

function TextArea({ label, value, onChange, ph, rows, req }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label style={{ display: "block", fontSize: 9, color: MT, marginBottom: 4, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
          {label}{req && <span style={{ color: P }}> *</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ph}
        rows={rows || 4}
        style={{ width: "100%", background: SURF, border: "1px solid " + BORDER, borderRadius: 7, padding: "9px 11px", color: TX, fontSize: 11, outline: "none", fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }}
        onFocus={(e) => { e.target.style.borderColor = P; }}
        onBlur={(e) => { e.target.style.borderColor = BORDER; }}
      />
    </div>
  );
}

function SelectField({ label, value, onChange, opts, req }) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label style={{ display: "block", fontSize: 9, color: MT, marginBottom: 4, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>
          {label}{req && <span style={{ color: P }}> *</span>}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", background: SURF, border: "1px solid " + BORDER, borderRadius: 7, padding: "9px 11px", color: value ? TX : MT, fontSize: 11, outline: "none", fontFamily: "inherit" }}
      >
        <option value="">{"— Pilih —"}</option>
        {opts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}

function Modal({ open, onClose, title, children, width }) {
  if (!open) return null;
  const w = width || 550;
  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 18 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: CARD, border: "1px solid " + BORDER, borderRadius: 14, width: "100%", maxWidth: w, maxHeight: "90vh", overflowY: "auto" }}
      >
        <div style={{ padding: "15px 20px", borderBottom: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: MT, fontSize: 18, cursor: "pointer" }}>{"✕"}</button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
}

function KpiBox({ label, value, icon, color, sub }) {
  const col = color || P;
  return (
    <Card style={{ padding: "16px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 9, color: MT, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
          <div style={{ fontSize: 21, fontWeight: 900, color: col, letterSpacing: "-0.02em" }}>{value}</div>
          {sub && <div style={{ fontSize: 9, color: MT, marginTop: 2 }}>{sub}</div>}
        </div>
        <div style={{ fontSize: 22, opacity: 0.6 }}>{icon}</div>
      </div>
    </Card>
  );
}

function ProgressBar({ pct, h, col }) {
  const height = h || 5;
  const color = col || P;
  return (
    <div style={{ height: height, background: BORDER, borderRadius: height, overflow: "hidden" }}>
      <div style={{ height: "100%", width: pct + "%", background: color, borderRadius: height, transition: "width 0.5s" }} />
    </div>
  );
}

function AlertBox({ children, col }) {
  const color = col || P;
  return (
    <div style={{ background: color + "10", border: "1px solid " + color + "25", borderRadius: 7, padding: "9px 12px", fontSize: 10, color: MT, marginBottom: 12 }}>
      {children}
    </div>
  );
}

function Sidebar({ sub, logo, items, active, onNav, bottom }) {
  return (
    <div style={{ width: 210, background: SURF, borderRight: "1px solid " + BORDER, display: "flex", flexDirection: "column", flexShrink: 0 }}>
      <div style={{ padding: "18px 15px", borderBottom: "1px solid " + BORDER }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, background: P, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: BG }}>R</div>
          <span style={{ fontSize: 14, fontWeight: 800 }}>
            Renov<span style={{ color: P }}>action</span>
          </span>
        </div>
        {sub && <div style={{ fontSize: 8, color: MT, marginTop: 4, fontWeight: 700, letterSpacing: "0.1em" }}>{sub}</div>}
      </div>
      {logo}
      <div style={{ padding: "9px 8px", flex: 1 }}>
        {items.map((it) => (
          <button
            key={it.id}
            onClick={() => onNav(it.id)}
            style={{
              display: "flex", alignItems: "center", gap: 8, width: "100%",
              padding: "8px 10px", marginBottom: 2,
              background: active === it.id ? P + "18" : "transparent",
              border: "1px solid " + (active === it.id ? P + "40" : "transparent"),
              borderRadius: 7, cursor: "pointer",
              color: active === it.id ? P : MT,
              fontSize: 11, fontWeight: active === it.id ? 700 : 500,
              fontFamily: "inherit", textAlign: "left", transition: "all 0.13s",
            }}
          >
            <span style={{ fontSize: 13 }}>{it.ic}</span>
            {it.lb}
            {it.badge && (
              <span style={{ marginLeft: "auto", background: it.bc || ER, color: "#fff", fontSize: 8, fontWeight: 800, padding: "2px 5px", borderRadius: 9 }}>
                {it.badge}
              </span>
            )}
          </button>
        ))}
      </div>
      <div style={{ padding: 11, borderTop: "1px solid " + BORDER }}>{bottom}</div>
    </div>
  );
}

function TopBar({ title, sub, right }) {
  return (
    <div style={{ padding: "15px 24px", borderBottom: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, background: BG, zIndex: 100 }}>
      <div>
        {sub && <div style={{ fontSize: 9, color: MT, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase" }}>{sub}</div>}
        <h1 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>{title}</h1>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>{right}</div>
    </div>
  );
}

// ── SHARED MODALS ────────────────────────────────────────────
function BuyPtsModal({ open, onClose, onBuy }) {
  const [sel, setSel] = useState(null);
  const pk = PKGS.find((p) => p.id === sel);
  return (
    <Modal open={open} onClose={() => { onClose(); setSel(null); }} title="⬡ Beli Paket Poin" width={600}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(110px,1fr))", gap: 9, marginBottom: 15 }}>
        {PKGS.map((p) => (
          <div
            key={p.id}
            onClick={() => setSel(p.id)}
            style={{
              padding: 14, borderRadius: 9, textAlign: "center", cursor: "pointer",
              border: "2px solid " + (sel === p.id ? P : BORDER),
              background: sel === p.id ? P + "12" : SURF,
              transition: "all 0.13s", position: "relative",
            }}
          >
            {p.hot && (
              <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", background: P, color: BG, fontSize: 7, fontWeight: 800, padding: "2px 7px", borderRadius: 20 }}>
                POPULER
              </div>
            )}
            <div style={{ fontSize: 8, color: MT, fontWeight: 700, marginBottom: 3, textTransform: "uppercase" }}>{p.lb}</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: sel === p.id ? P : TX }}>{p.pts}</div>
            {p.bon > 0 && <div style={{ fontSize: 8, color: OK, fontWeight: 700 }}>{"+" + p.bon + " bonus"}</div>}
            <div style={{ fontSize: 8, color: MT, marginBottom: 7 }}>poin</div>
            <div style={{ fontSize: 12, fontWeight: 800 }}>{"Rp " + p.pr}</div>
          </div>
        ))}
      </div>
      {pk && (
        <div style={{ background: P + "10", border: "1px solid " + P + "25", borderRadius: 8, padding: 12, marginBottom: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, marginBottom: 7 }}>Ringkasan Pembelian</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[["Dibeli", pk.pts + " pts", TX], ["Bonus", "+" + pk.bon + " pts", OK], ["Total", (pk.pts + pk.bon) + " pts", P]].map(([l, v, c]) => (
              <div key={l} style={{ background: SURF, borderRadius: 6, padding: "8px 10px", textAlign: "center" }}>
                <div style={{ fontSize: 8, color: MT, marginBottom: 2 }}>{l}</div>
                <div style={{ fontWeight: 800, color: c, fontSize: 11 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 8, fontSize: 11, fontWeight: 700 }}>{"Harga: "}<span style={{ color: P }}>{"Rp " + pk.pr}</span></div>
        </div>
      )}
      <AlertBox>{"💳 Transfer BCA/Mandiri/BNI · GoPay · OVO · DANA · QRIS · Kartu Kredit"}</AlertBox>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <Btn v="ghost" onClick={() => { onClose(); setSel(null); }}>Batal</Btn>
        <Btn v="primary" disabled={!sel} onClick={() => { onBuy(pk); setSel(null); }} icon="💳">Bayar dan Tambah Poin</Btn>
      </div>
    </Modal>
  );
}

function BidModal({ open, proj, onClose, onBid, pts }) {
  const [amt, setAmt] = useState("");
  const [note, setNote] = useState("");
  const [tl, setTl] = useState("");
  if (!proj) return null;
  const enough = pts >= proj.pts;
  const tlOpts = [
    { v: "1-2 minggu", l: "1-2 Minggu" }, { v: "1 bulan", l: "1 Bulan" },
    { v: "2-3 bulan", l: "2-3 Bulan" },   { v: "3-6 bulan", l: "3-6 Bulan" },
    { v: ">6 bulan", l: "> 6 Bulan" },
  ];
  return (
    <Modal open={open} onClose={() => { onClose(); setAmt(""); setNote(""); setTl(""); }} title="🔨 Ajukan Penawaran" width={520}>
      <Card style={{ padding: 12, marginBottom: 12 }} flat>
        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{proj.ti}</div>
        <div style={{ fontSize: 10, color: MT }}>{"📍 " + proj.lc + " · Budget Rp " + proj.bg}</div>
        <div style={{ marginTop: 7, display: "flex", gap: 6 }}>
          <StatusPill st={proj.st} />
          <PBadge pts={proj.pts} />
        </div>
      </Card>
      <div style={{ background: WN + "10", border: "1px solid " + WN + "25", borderRadius: 7, padding: "9px 11px", marginBottom: 12, fontSize: 10, color: MT }}>
        {"⚠️ Penawaran ini menggunakan "}
        <strong style={{ color: P }}>{proj.pts + " poin"}</strong>
        {". Saldo: "}
        <strong style={{ color: TX }}>{pts}</strong>
        {" → sisa: "}
        <strong style={{ color: enough ? OK : ER }}>{pts - proj.pts}</strong>
      </div>
      {!enough && <AlertBox col={ER}>{"❌ Poin tidak cukup! Beli poin terlebih dahulu."}</AlertBox>}
      <Field label="Nilai Penawaran (Rp)" value={amt} onChange={setAmt} ph="Cth: 200.000.000" req />
      <SelectField label="Estimasi Timeline" value={tl} onChange={setTl} opts={tlOpts} />
      <TextArea label="Deskripsi Penawaran dan Keunggulan" value={note} onChange={setNote} ph="Jelaskan pengalaman, metode kerja, garansi pekerjaan..." rows={4} req />
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <Btn v="ghost" onClick={() => { onClose(); setAmt(""); }}>Batal</Btn>
        <Btn v="primary" disabled={!enough || !amt} onClick={() => { onBid(proj, amt); setAmt(""); setNote(""); setTl(""); }} icon="🚀">{"Kirim (" + proj.pts + " pts)"}</Btn>
      </div>
    </Modal>
  );
}

function PostModal({ open, onClose, onSubmit }) {
  const [ti, setTi] = useState(""); const [ct, setCt] = useState("");
  const [lc, setLc] = useState(""); const [bg, setBg] = useState("");
  const [tl, setTl] = useState(""); const [ds, setDs] = useState("");
  const [nt, setNt] = useState("");
  const svcOpts = SVCS.map((s) => ({ v: s.id, l: s.ic + " " + s.lb }));
  const tlOpts = [
    { v: "1-2 minggu", l: "1-2 Minggu" }, { v: "1 bulan", l: "1 Bulan" },
    { v: "2-3 bulan", l: "2-3 Bulan" },   { v: "3-6 bulan", l: "3-6 Bulan" },
    { v: ">6 bulan", l: "> 6 Bulan" },
  ];
  const reset = () => { setTi(""); setCt(""); setLc(""); setBg(""); setTl(""); setDs(""); setNt(""); };
  return (
    <Modal open={open} onClose={onClose} title="📋 Posting Proyek Baru" width={620}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <Field label="Judul Proyek" value={ti} onChange={setTi} ph="Cth: Renovasi Total Rumah 2 Lantai" req />
        </div>
        <SelectField label="Kategori" value={ct} onChange={setCt} req opts={svcOpts} />
        <Field label="Kota / Lokasi" value={lc} onChange={setLc} ph="Cth: Jakarta Selatan" req />
        <Field label="Estimasi Budget (Rp)" value={bg} onChange={setBg} ph="Cth: 150.000.000" req />
        <SelectField label="Timeline" value={tl} onChange={setTl} opts={tlOpts} />
        <div style={{ gridColumn: "1 / -1" }}>
          <TextArea label="Deskripsi Proyek" value={ds} onChange={setDs} ph="Detail: luas area, kondisi eksisting, material, kualitas diinginkan..." rows={5} req />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <TextArea label="Catatan Tambahan (Opsional)" value={nt} onChange={setNt} ph="Preferensi kontraktor, syarat khusus..." rows={2} />
        </div>
      </div>
      <AlertBox col={OK}>
        {"✓ "}
        <strong style={{ color: OK }}>POSTING GRATIS</strong>
        {" untuk klien — kontraktor menggunakan poin untuk mengajukan penawaran."}
      </AlertBox>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <Btn v="ghost" onClick={onClose}>Batal</Btn>
        <Btn v="primary" disabled={!ti || !ct || !lc || !bg} onClick={() => { onSubmit({ ti, ct, lc, bg, tl, ds, nt }); reset(); }} icon="🚀">Posting Sekarang</Btn>
      </div>
    </Modal>
  );
}

// ── LANDING PAGE ─────────────────────────────────────────────
function Landing({ onLogin, onRegister }) {
  return (
    <div style={{ minHeight: "100vh", background: BG, color: TX, fontFamily: "Sora, sans-serif" }}>
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse 80% 50% at 50% -5%, " + P + "18 0%, transparent 65%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", inset: 0, backgroundImage: "linear-gradient(" + BORDER + "50 1px, transparent 1px), linear-gradient(90deg, " + BORDER + "50 1px, transparent 1px)", backgroundSize: "60px 60px", opacity: 0.3, pointerEvents: "none", zIndex: 0 }} />

      {/* NAV */}
      <nav style={{ position: "relative", zIndex: 10, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 42px", borderBottom: "1px solid " + BORDER + "40" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: P, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: BG }}>R</div>
          <span style={{ fontSize: 18, fontWeight: 800 }}>Renov<span style={{ color: P }}>action</span></span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn v="ghost" sz="sm" onClick={onLogin}>Masuk</Btn>
          <Btn v="primary" sz="sm" onClick={onRegister}>Daftar Gratis</Btn>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ position: "relative", zIndex: 5, textAlign: "center", padding: "76px 42px 60px" }}>
        <div style={{ display: "inline-flex", gap: 6, alignItems: "center", background: P + "14", border: "1px solid " + P + "28", borderRadius: 20, padding: "5px 14px", marginBottom: 24, fontSize: 9, color: PL, fontWeight: 700, letterSpacing: "0.07em" }}>
          {"🏗️ PLATFORM JASA KONSTRUKSI #1 DI INDONESIA"}
        </div>
        <h1 style={{ fontSize: "clamp(30px, 5vw, 60px)", fontWeight: 900, margin: "0 0 16px", letterSpacing: "-0.04em", lineHeight: 1.1 }}>
          {"Wujudkan Hunian & Gedung"}
          <br />
          <span style={{ color: P }}>Impian Anda</span>
        </h1>
        <p style={{ fontSize: 14, color: MT, maxWidth: 460, margin: "0 auto 30px", lineHeight: 1.75 }}>
          Platform terpercaya yang menghubungkan pemilik proyek dengan kontraktor dan arsitek profesional terverifikasi di seluruh Indonesia.
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
          <Btn v="primary" sz="lg" onClick={onRegister} icon="🏠">Pesan Jasa Sekarang</Btn>
          <Btn v="ghost" sz="lg" onClick={() => onLogin("contractor")} icon="🔨">Gabung Kontraktor</Btn>
          <Btn v="outline" sz="lg" onClick={() => onLogin("admin")} icon="⚙️">Demo Admin</Btn>
        </div>
        <div style={{ display: "flex", gap: 42, justifyContent: "center", flexWrap: "wrap" }}>
          {[["2.800+","Kontraktor Aktif"],["12.400+","Proyek Selesai"],["98%","Kepuasan Klien"],["Rp 450M+","Nilai Transaksi"]].map(([v, l]) => (
            <div key={l}>
              <div style={{ fontSize: 22, fontWeight: 800, color: P }}>{v}</div>
              <div style={{ fontSize: 9, color: MT, fontWeight: 500 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <div style={{ padding: "60px 42px", background: SURF, position: "relative", zIndex: 5 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 8, color: P, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>LAYANAN KAMI</div>
          <h2 style={{ fontSize: 30, fontWeight: 800, margin: 0 }}>Semua Kebutuhan Konstruksi <span style={{ color: P }}>Dalam Satu Platform</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))", gap: 12, maxWidth: 1100, margin: "0 auto" }}>
          {SVCS.map((sv) => (
            <Card key={sv.id} style={{ padding: 18 }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>{sv.ic}</div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{sv.lb}</div>
              <div style={{ fontSize: 10, color: MT, lineHeight: 1.6 }}>{sv.ds}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ padding: "60px 42px", position: "relative", zIndex: 5 }}>
        <div style={{ textAlign: "center", marginBottom: 42 }}>
          <div style={{ fontSize: 8, color: P, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>CARA KERJA</div>
          <h2 style={{ fontSize: 30, fontWeight: 800, margin: 0 }}>Mudah, Cepat, <span style={{ color: P }}>Terpercaya</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, maxWidth: 900, margin: "0 auto" }}>
          {[
            { title: "Untuk Pemilik Proyek", col: P, steps: [["1","Posting Gratis","Deskripsikan proyek, lokasi, anggaran. 100% gratis!"],["2","Terima Penawaran","Kontraktor terverifikasi mengajukan penawaran."],["3","Pilih dan Kontrak","Bandingkan, pilih terbaik, buat kontrak digital."],["4","Pantau dan Bayar","Monitor real-time, bayar aman via escrow."]] },
            { title: "Untuk Kontraktor", col: AC, steps: [["1","Daftar dan Verifikasi","Daftarkan usaha, lengkapi dokumen legalitas."],["2","Beli Poin","Beli poin untuk mengajukan penawaran ke proyek."],["3","Ajukan Penawaran","Pilih proyek sesuai spesialisasi, kirim penawaran."],["4","Kerjakan dan Naik Grade","Selesaikan profesional, bangun reputasi, naik level."]] },
          ].map(({ title, col, steps }) => (
            <div key={title}>
              <div style={{ fontSize: 10, color: col, fontWeight: 700, letterSpacing: "0.08em", marginBottom: 18, textTransform: "uppercase" }}>{title}</div>
              {steps.map(([n, t, d]) => (
                <div key={n} style={{ display: "flex", gap: 11, marginBottom: 17 }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: col + "20", border: "1px solid " + col + "40", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: col, flexShrink: 0 }}>{n}</div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{t}</div>
                    <div style={{ fontSize: 10, color: MT, lineHeight: 1.55 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* GRADE SYSTEM */}
      <div style={{ padding: "60px 42px", background: SURF, position: "relative", zIndex: 5 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 8, color: P, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>SISTEM GRADE</div>
          <h2 style={{ fontSize: 30, fontWeight: 800, margin: 0 }}>Naik Level, <span style={{ color: P }}>Raih Lebih Banyak</span></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))", gap: 13, maxWidth: 900, margin: "0 auto 36px" }}>
          {GK.map((k) => {
            const g = GR[k];
            const em = { bronze: "🥉", silver: "🥈", gold: "🥇", platinum: "💎" }[k];
            return (
              <Card key={k} style={{ padding: 22, textAlign: "center" }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", background: g.col + "20", border: "2px solid " + g.col + "60", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 11px", fontSize: 19 }}>{em}</div>
                <div style={{ fontSize: 13, fontWeight: 800, color: g.col, marginBottom: 6 }}>{g.lb}</div>
                <div style={{ fontSize: 9, color: MT, lineHeight: 1.65 }}>{g.ds}</div>
                {k !== "bronze" && <div style={{ marginTop: 8, fontSize: 8, color: P, fontWeight: 600 }}>{"Min. " + g.min + " poin"}</div>}
              </Card>
            );
          })}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))", gap: 10, maxWidth: 900, margin: "0 auto" }}>
          {PKGS.map((p) => (
            <Card key={p.id} style={{ padding: 17, textAlign: "center", border: "1px solid " + (p.hot ? P : BORDER), position: "relative" }}>
              {p.hot && <div style={{ position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)", background: P, color: BG, fontSize: 7, fontWeight: 800, padding: "2px 7px", borderRadius: 20 }}>POPULER</div>}
              <div style={{ fontSize: 8, color: MT, fontWeight: 700, marginBottom: 4, textTransform: "uppercase" }}>{p.lb}</div>
              <div style={{ fontSize: 19, fontWeight: 900, color: P }}>{p.pts}</div>
              {p.bon > 0 && <div style={{ fontSize: 8, color: OK, fontWeight: 700 }}>{"+" + p.bon}</div>}
              <div style={{ fontSize: 8, color: MT, marginBottom: 8 }}>poin</div>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{"Rp " + p.pr}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "60px 42px", textAlign: "center", position: "relative", zIndex: 5 }}>
        <h2 style={{ fontSize: 34, fontWeight: 900, marginBottom: 14, letterSpacing: "-0.03em" }}>Mulai Sekarang, <span style={{ color: P }}>Gratis!</span></h2>
        <p style={{ fontSize: 13, color: MT, marginBottom: 28 }}>Bergabung dengan ribuan klien dan kontraktor yang sudah mempercayai Renovaction.</p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn v="primary" sz="lg" onClick={onRegister}>Mulai Sebagai Klien</Btn>
          <Btn v="outline" sz="lg" onClick={() => onLogin("contractor")}>Gabung Kontraktor</Btn>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ padding: "20px 42px", borderTop: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, position: "relative", zIndex: 5 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <div style={{ width: 22, height: 22, background: P, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: BG }}>R</div>
          <span style={{ fontWeight: 700, fontSize: 12 }}>Renovaction</span>
        </div>
        <div style={{ fontSize: 9, color: DM }}>{"© 2024 Renovaction. Platform Jasa Konstruksi Terintegrasi Indonesia."}</div>
        <div style={{ display: "flex", gap: 14, fontSize: 9, color: MT }}>
          {["Syarat & Ketentuan","Kebijakan Privasi","Bantuan","Karir"].map((t) => (
            <span key={t} style={{ cursor: "pointer" }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── AUTH PAGE ─────────────────────────────────────────────────
function AuthPage({ mode, onSuccess, onToggle, onBack, defRole }) {
  const [role, setRole] = useState(defRole || "client");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [co, setCo] = useState("");
  const [loading, setLoading] = useState(false);
  const go = () => { setLoading(true); setTimeout(() => { setLoading(false); onSuccess(role); }, 800); };
  return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora, sans-serif", padding: 18 }}>
      <div style={{ position: "fixed", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 0%, " + P + "12 0%, transparent 70%)", pointerEvents: "none" }} />
      <Card style={{ width: "100%", maxWidth: 400, padding: 28, position: "relative", zIndex: 5 }} flat>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 34, height: 34, background: P, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 900, color: BG }}>R</div>
            <span style={{ fontSize: 17, fontWeight: 800 }}>Renov<span style={{ color: P }}>action</span></span>
          </div>
          <h2 style={{ margin: "0 0 4px", fontSize: 17, fontWeight: 800 }}>{mode === "login" ? "Selamat Datang Kembali" : "Buat Akun Baru"}</h2>
          <p style={{ margin: 0, fontSize: 10, color: MT }}>{mode === "login" ? "Masuk ke akun Renovaction Anda" : "Bergabung dengan platform konstruksi terpercaya"}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginBottom: 18 }}>
          {[["client","🏠","Klien"],["contractor","🔨","Kontraktor"],["admin","⚙️","Admin"]].map(([r, ic, lb]) => (
            <button key={r} onClick={() => setRole(r)} style={{ background: role === r ? P + "20" : "transparent", border: "1px solid " + (role === r ? P : BORDER), borderRadius: 7, padding: "8px 4px", cursor: "pointer", textAlign: "center" }}>
              <div style={{ fontSize: 17, marginBottom: 2 }}>{ic}</div>
              <div style={{ fontSize: 8, color: role === r ? P : MT, fontWeight: 600 }}>{lb}</div>
            </button>
          ))}
        </div>
        {mode === "register" && <Field label="Nama Lengkap" value={name} onChange={setName} ph="Nama Anda" req />}
        {mode === "register" && role === "contractor" && <Field label="Nama Perusahaan / CV" value={co} onChange={setCo} ph="PT / CV / UD / Nama Usaha" req />}
        <Field label="Email" value={email} onChange={setEmail} ph="email@domain.com" type="email" req />
        <Field label="Password" value={pass} onChange={setPass} ph="••••••••" type="password" req />
        <Btn v="primary" sz="lg" onClick={go} disabled={loading} style={{ width: "100%", justifyContent: "center", marginTop: 3 }}>
          {loading ? "Memproses..." : mode === "login" ? "Masuk" : "Daftar Sekarang"}
        </Btn>
        <div style={{ textAlign: "center", marginTop: 14, fontSize: 10, color: MT }}>
          {mode === "login" ? "Belum punya akun? " : "Sudah punya akun? "}
          <span onClick={onToggle} style={{ color: P, cursor: "pointer", fontWeight: 700 }}>{mode === "login" ? "Daftar Gratis" : "Masuk"}</span>
        </div>
        <div style={{ textAlign: "center", marginTop: 8 }}>
          <span onClick={onBack} style={{ fontSize: 9, color: DM, cursor: "pointer" }}>{"← Kembali ke beranda"}</span>
        </div>
      </Card>
    </div>
  );
}

// ── CLIENT DASHBOARD ─────────────────────────────────────────
function ClientDash({ onLogout }) {
  const [pg, setPg] = useState("home");
  const [showPost, setShowPost] = useState(false);
  const [projects, setProjects] = useState(PROJ.slice(0, 8));
  const [notif, setNotif] = useState(null);
  const [filt, setFilt] = useState("all");
  const [activeChat, setActiveChat] = useState(null);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { from: "contractor", text: "Kami tertarik dengan proyek Anda. 15 tahun pengalaman, siap memberikan penawaran terbaik.", time: "10:24" },
    { from: "client",     text: "Terima kasih. Bisa ceritakan lebih detail portofolio Anda?", time: "10:28" },
    { from: "contractor", text: "87 proyek selesai. Estimasi Rp 215jt, 2 bulan. Garansi 1 tahun penuh.", time: "10:31" },
  ]);
  const [accBid, setAccBid] = useState(null);

  const showN = (msg, tp) => { setNotif({ msg, tp: tp || "ok" }); setTimeout(() => setNotif(null), 3500); };
  const unread = NOTIFS_DATA.filter((n) => !n.read).length;

  const handlePost = (f) => {
    const pts = Math.max(20, Math.floor(Number(f.bg.split(".").join("")) / 3000000));
    setProjects((prev) => [{ id: Date.now(), ti: f.ti, ct: f.ct, lc: f.lc, bg: f.bg, pts, st: "open", cl: "Budi Santoso", po: "Baru saja", ds: f.ds || "Proyek baru.", bids: 0, urg: false }, ...prev]);
    setShowPost(false);
    showN("✅ Proyek berhasil diposting! Kontraktor akan segera mengajukan penawaran.");
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const t = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    setChatHistory((h) => [...h, { from: "client", text: chatInput, time: t }]);
    setChatInput("");
    setTimeout(() => {
      setChatHistory((h) => [...h, { from: "contractor", text: "Terima kasih, kami siap menjawab pertanyaan lebih lanjut.", time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) }]);
    }, 1100);
  };

  const navItems = [
    { id: "home",          ic: "🏠", lb: "Beranda" },
    { id: "projects",      ic: "📋", lb: "Proyek Saya" },
    { id: "bids",          ic: "📨", lb: "Penawaran" },
    { id: "messages",      ic: "💬", lb: "Pesan", badge: "2", bc: INF },
    { id: "tracking",      ic: "📍", lb: "Tracking" },
    { id: "payment",       ic: "💳", lb: "Pembayaran" },
    { id: "notifications", ic: "🔔", lb: "Notifikasi", badge: unread || undefined },
    { id: "profile",       ic: "👤", lb: "Profil" },
  ];

  const filtered = filt === "all" ? projects : projects.filter((p) => p.st === filt);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: BG, fontFamily: "Sora, sans-serif", color: TX }}>
      {notif && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 2000, background: notif.tp === "er" ? ER : OK, color: "#fff", padding: "10px 16px", borderRadius: 9, fontSize: 11, fontWeight: 600, boxShadow: "0 4px 20px rgba(0,0,0,0.5)", maxWidth: 360 }}>
          {notif.msg}
        </div>
      )}

      <Sidebar sub="PORTAL KLIEN" items={navItems} active={pg} onNav={setPg}
        bottom={
          <div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, padding: "6px 8px", background: CARD, borderRadius: 7 }}>
              <div style={{ width: 27, height: 27, borderRadius: "50%", background: P + "28", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11 }}>👤</div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700 }}>Budi Santoso</div>
                <div style={{ fontSize: 8, color: MT }}>Klien Premium</div>
              </div>
            </div>
            <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: MT, fontSize: 10, cursor: "pointer", padding: "4px 8px", width: "100%", fontFamily: "inherit" }}>🚪 Keluar</button>
          </div>
        }
      />

      <div style={{ flex: 1, overflow: "auto" }}>
        <TopBar
          title={navItems.find((n) => n.id === pg) ? navItems.find((n) => n.id === pg).lb : ""}
          sub="Portal Klien"
          right={<Btn v="primary" onClick={() => setShowPost(true)} icon="➕">Posting Proyek</Btn>}
        />
        <div style={{ padding: 24 }}>

          {/* ── HOME ── */}
          {pg === "home" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 11, marginBottom: 22 }}>
                <KpiBox label="Proyek Aktif"     value="3"       icon="🏗️" color={P}   sub="2 menunggu penawaran" />
                <KpiBox label="Proyek Selesai"   value="8"       icon="✅" color={OK}  sub="Rating rata-rata 4.8" />
                <KpiBox label="Penawaran Masuk"  value="14"      icon="📨" color={AC}  sub="Dari 3 proyek" />
                <KpiBox label="Total Nilai"      value="Rp 1.2M" icon="💰" color={INF} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, marginBottom: 22 }}>
                {[[P,"➕","Posting Proyek Baru",() => setShowPost(true)],[AC,"📨","Penawaran (14)",() => setPg("bids")],[INF,"💬","Pesan (2 baru)",() => setPg("messages")],[OK,"📍","Tracking",() => setPg("tracking")]].map(([col, ic, lb, act]) => (
                  <button key={lb} onClick={act}
                    style={{ background: col + "10", border: "1px solid " + col + "25", borderRadius: 9, padding: "11px 12px", cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "background 0.18s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = col + "20"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = col + "10"; }}
                  >
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{ic}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: col }}>{lb}</div>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 11 }}>
                <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700 }}>Proyek Terbaru</h3>
                <Btn v="ghost" sz="sm" onClick={() => setPg("projects")}>Lihat Semua →</Btn>
              </div>
              {projects.slice(0, 4).map((p) => (
                <Card key={p.id} style={{ padding: 16, marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 11 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 5, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{p.ti}</span>
                        {p.urg && <span style={{ background: ER + "20", color: ER, padding: "2px 6px", borderRadius: 4, fontSize: 8, fontWeight: 700 }}>URGENT</span>}
                        <StatusPill st={p.st} />
                      </div>
                      <div style={{ fontSize: 10, color: MT }}>{"📍 " + p.lc + " · 💰 Rp " + p.bg + " · 🕐 " + p.po}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      {p.bids > 0 ? (
                        <>
                          <div style={{ fontSize: 18, fontWeight: 800, color: AC }}>{p.bids}</div>
                          <div style={{ fontSize: 8, color: MT, marginBottom: 4 }}>penawaran</div>
                          <Btn v="outline" sz="sm" onClick={() => setPg("bids")}>Lihat</Btn>
                        </>
                      ) : (
                        <div style={{ fontSize: 9, color: DM }}>Menunggu...</div>
                      )}
                    </div>
                  </div>
                  {p.st === "in-progress" && (
                    <div style={{ marginTop: 9, padding: "8px 11px", background: INF + "10", borderRadius: 7, border: "1px solid " + INF + "20" }}>
                      <div style={{ fontSize: 9, color: INF, fontWeight: 600, marginBottom: 3 }}>🔄 PT Bangun Jaya Utama</div>
                      <ProgressBar pct={40} h={3} col={INF} />
                      <div style={{ fontSize: 8, color: MT, marginTop: 2 }}>Progres: 40%</div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}

          {/* ── PROJECTS ── */}
          {pg === "projects" && (
            <div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14, justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {[["all","Semua"],["open","Terbuka"],["in-progress","Proses"],["completed","Selesai"],["cancelled","Batal"]].map(([v, l]) => (
                    <button key={v} onClick={() => setFilt(v)}
                      style={{ padding: "5px 11px", borderRadius: 20, fontSize: 9, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", background: filt === v ? P : "transparent", border: "1px solid " + (filt === v ? P : BORDER), color: filt === v ? BG : MT }}>
                      {l}
                    </button>
                  ))}
                </div>
                <Btn v="primary" sz="sm" onClick={() => setShowPost(true)} icon="➕">Posting Baru</Btn>
              </div>
              {filtered.map((p) => (
                <Card key={p.id} style={{ padding: 18, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 5, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 700, fontSize: 12 }}>{p.ti}</span>
                        <StatusPill st={p.st} />
                        <PBadge pts={p.pts} />
                        {p.urg && <span style={{ background: ER + "20", color: ER, padding: "2px 6px", borderRadius: 4, fontSize: 8, fontWeight: 700 }}>URGENT</span>}
                      </div>
                      <p style={{ margin: "0 0 6px", fontSize: 10, color: MT, lineHeight: 1.6 }}>{p.ds}</p>
                      <div style={{ fontSize: 9, color: DM, display: "flex", gap: 11, flexWrap: "wrap" }}>
                        <span>{"📍 " + p.lc}</span><span>{"💰 Rp " + p.bg}</span><span>{"🕐 " + p.po}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: 19, fontWeight: 800, color: p.bids > 0 ? AC : DM }}>{p.bids}</div>
                      <div style={{ fontSize: 8, color: MT, marginBottom: 6 }}>penawaran</div>
                      {p.bids > 0 && <Btn v="outline" sz="sm" onClick={() => setPg("bids")}>Lihat</Btn>}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* ── BIDS ── */}
          {pg === "bids" && (
            <div>
              {accBid !== null ? (
                <div style={{ textAlign: "center", padding: "52px 20px" }}>
                  <div style={{ fontSize: 44, marginBottom: 11 }}>🎉</div>
                  <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Penawaran Diterima!</h2>
                  <p style={{ color: MT, marginBottom: 18 }}>Anda memilih <strong style={{ color: TX }}>{BIDS_DATA[accBid].nm}</strong></p>
                  <Card style={{ padding: 18, maxWidth: 360, margin: "0 auto", textAlign: "left" }} flat>
                    {[["Kontraktor", BIDS_DATA[accBid].nm],["Nilai", "Rp " + BIDS_DATA[accBid].amt],["Timeline", BIDS_DATA[accBid].tl],["Status","Menunggu Kontrak Digital"]].map(([l, v]) => (
                      <div key={l} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 10 }}>
                        <span style={{ color: MT }}>{l}</span><span style={{ fontWeight: 600 }}>{v}</span>
                      </div>
                    ))}
                  </Card>
                  <div style={{ marginTop: 18, display: "flex", gap: 8, justifyContent: "center" }}>
                    <Btn v="primary" icon="📄">Lihat Kontrak</Btn>
                    <Btn v="outline" icon="💬" onClick={() => { setActiveChat(MSGS_DATA[0]); setPg("messages"); }}>Chat Kontraktor</Btn>
                  </div>
                  <div style={{ marginTop: 12 }}><Btn v="ghost" sz="sm" onClick={() => setAccBid(null)}>← Kembali</Btn></div>
                </div>
              ) : (
                <div>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 10, color: MT, marginBottom: 2 }}>Proyek: <strong style={{ color: TX }}>Renovasi Total Rumah 2 Lantai</strong></div>
                    <div style={{ fontSize: 9, color: MT }}>{BIDS_DATA.length + " penawaran masuk"}</div>
                  </div>
                  {BIDS_DATA.map((b, i) => (
                    <Card key={i} style={{ padding: 18, marginBottom: 12 }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <div style={{ width: 42, height: 42, borderRadius: 9, background: P + "14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🔨</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 5 }}>
                            <span style={{ fontWeight: 700, fontSize: 12 }}>{b.nm}</span>
                            <GBadge gr={b.gr} />
                            {b.ok && <span style={{ fontSize: 8, color: OK, fontWeight: 600 }}>✓ Terverifikasi</span>}
                            {b.rec && <span style={{ background: OK + "20", color: OK, padding: "2px 7px", borderRadius: 4, fontSize: 8, fontWeight: 700 }}>REKOMENDASI</span>}
                          </div>
                          <div style={{ display: "flex", gap: 12, fontSize: 9, color: MT, marginBottom: 6 }}>
                            <span>{"⭐ " + b.rt}</span><span>{"✅ " + b.jb + " proyek"}</span><span>{"⏱️ " + b.tl}</span>
                          </div>
                          <p style={{ margin: "0 0 10px", fontSize: 10, color: MT, lineHeight: 1.6 }}>{b.nt}</p>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                            <div style={{ fontSize: 17, fontWeight: 900, color: P }}>{"Rp " + b.amt}</div>
                            <Btn v="primary" sz="sm" onClick={() => setAccBid(i)} icon="✅">Terima dan Kontrak</Btn>
                            <Btn v="ghost" sz="sm" icon="💬" onClick={() => { setActiveChat(MSGS_DATA[0]); setPg("messages"); }}>Tanya</Btn>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── MESSAGES ── */}
          {pg === "messages" && (
            <div style={{ display: "flex", border: "1px solid " + BORDER, borderRadius: 10, overflow: "hidden", height: 500 }}>
              <div style={{ width: 270, borderRight: "1px solid " + BORDER, background: SURF, display: "flex", flexDirection: "column", flexShrink: 0 }}>
                <div style={{ padding: "10px 12px", borderBottom: "1px solid " + BORDER }}>
                  <h3 style={{ margin: 0, fontSize: 11, fontWeight: 700 }}>Pesan</h3>
                  <div style={{ fontSize: 8, color: MT }}>{MSGS_DATA.filter((m) => m.unread).length + " belum dibaca"}</div>
                </div>
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {MSGS_DATA.map((m) => (
                    <div key={m.id} onClick={() => setActiveChat(m)}
                      style={{ padding: "10px 12px", borderBottom: "1px solid " + BORDER, cursor: "pointer", background: activeChat && activeChat.id === m.id ? P + "12" : m.unread ? INF + "06" : "transparent" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                          <span>{m.ic}</span>
                          <span style={{ fontSize: 10, fontWeight: m.unread ? 700 : 500 }}>{m.fr}</span>
                          <GBadge gr={m.gr} />
                        </div>
                        <span style={{ fontSize: 8, color: DM }}>{m.tm}</span>
                      </div>
                      <div style={{ fontSize: 9, color: MT, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.last}</div>
                      <div style={{ fontSize: 8, color: P, marginTop: 2 }}>{"📋 " + m.pr}</div>
                    </div>
                  ))}
                </div>
              </div>
              {activeChat ? (
                <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "10px 15px", borderBottom: "1px solid " + BORDER, display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 17 }}>{activeChat.ic}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 11 }}>{activeChat.fr}</div>
                      <div style={{ fontSize: 8, color: MT }}>{"📋 " + activeChat.pr}</div>
                    </div>
                    <GBadge gr={activeChat.gr} />
                  </div>
                  <div style={{ flex: 1, overflowY: "auto", padding: 13, display: "flex", flexDirection: "column", gap: 8 }}>
                    {chatHistory.map((ch, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: ch.from === "client" ? "flex-end" : "flex-start" }}>
                        <div style={{ maxWidth: "70%", background: ch.from === "client" ? P : SURF, borderRadius: ch.from === "client" ? "10px 10px 2px 10px" : "10px 10px 10px 2px", padding: "8px 11px" }}>
                          <div style={{ fontSize: 11, color: ch.from === "client" ? BG : TX, lineHeight: 1.5 }}>{ch.text}</div>
                          <div style={{ fontSize: 8, color: ch.from === "client" ? BG + "80" : DM, marginTop: 2, textAlign: "right" }}>{ch.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: 10, borderTop: "1px solid " + BORDER, display: "flex", gap: 7 }}>
                    <input value={chatInput} onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") sendChat(); }}
                      placeholder="Ketik pesan..."
                      style={{ flex: 1, background: SURF, border: "1px solid " + BORDER, borderRadius: 20, padding: "8px 13px", color: TX, fontSize: 10, outline: "none", fontFamily: "inherit" }}
                    />
                    <button onClick={sendChat} style={{ background: P, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>➤</button>
                  </div>
                </div>
              ) : (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 34, opacity: 0.3 }}>💬</div>
                  <div style={{ fontSize: 11, color: MT }}>Pilih percakapan</div>
                </div>
              )}
            </div>
          )}

          {/* ── TRACKING ── */}
          {pg === "tracking" && (
            <div>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 9, color: MT, marginBottom: 2 }}>Proyek aktif</div>
                <h2 style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 800 }}>Interior Kantor 500m2</h2>
                <div style={{ fontSize: 10, color: MT }}>PT Bangun Jaya Utama · Deadline: 30 Jan 2025</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginBottom: 18 }}>
                <KpiBox label="Progres"    value="40%"    icon="📊" color={P}   sub="Dari 100%" />
                <KpiBox label="Sisa Hari" value="52"     icon="📅" color={WN}  sub="Deadline 30 Jan" />
                <KpiBox label="Milestone" value="1/5"    icon="📍" color={AC}  sub="Selesai" />
                <KpiBox label="Terbayar"  value="Rp 35M" icon="💰" color={OK}  sub="Dari Rp 350M" />
              </div>
              <Card style={{ padding: 20, marginBottom: 14 }}>
                <h3 style={{ margin: "0 0 14px", fontSize: 11, fontWeight: 700 }}>📅 Timeline Milestone</h3>
                {JOBS[0].ms.map((m, i) => (
                  <div key={i} style={{ display: "flex", gap: 11, marginBottom: 14 }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.done ? OK + "20" : m.pct > 0 ? WN + "20" : BORDER, border: "2px solid " + (m.done ? OK : m.pct > 0 ? WN : BORDER), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>
                        {m.done ? "✓" : m.pct > 0 ? "▶" : "○"}
                      </div>
                      {i < JOBS[0].ms.length - 1 && <div style={{ width: 2, height: 20, background: m.done ? OK : BORDER, marginTop: 3 }} />}
                    </div>
                    <div style={{ flex: 1, paddingTop: 3 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, color: m.done ? MT : TX }}>{m.nm}</span>
                        <span style={{ fontSize: 9, color: AC, fontWeight: 600 }}>{"Rp " + m.pay}</span>
                      </div>
                      <ProgressBar pct={m.pct} h={3} col={m.done ? OK : P} />
                      <div style={{ fontSize: 8, color: m.done ? OK : m.pct > 0 ? WN : DM, marginTop: 2 }}>
                        {m.done ? "✅ Selesai" : m.pct > 0 ? "🔄 " + m.pct + "%" : "⏳ Belum"}
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
              <Card style={{ padding: 20 }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 11, fontWeight: 700 }}>📸 Laporan Kontraktor</h3>
                {[{ d: "24 Nov", t: "Partisi office 60% selesai. Plafon lobby selesai.", pct: 40 }, { d: "18 Nov", t: "Mobilisasi selesai. Demolisi dimulai.", pct: 10 }].map((u, i) => (
                  <div key={i} style={{ padding: "10px 0", borderBottom: i === 0 ? "1px solid " + BORDER : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 9, fontWeight: 600 }}>{"Laporan #" + (i + 1)}</span>
                      <span style={{ fontSize: 8, color: MT }}>{"📅 " + u.d}</span>
                    </div>
                    <p style={{ margin: "0 0 5px", fontSize: 9, color: MT, lineHeight: 1.6 }}>{u.t}</p>
                    <div style={{ display: "flex", gap: 5 }}>
                      <div style={{ background: SURF, borderRadius: 4, padding: "4px 8px", fontSize: 8, color: MT }}>📷 5 foto</div>
                      <div style={{ background: P + "14", borderRadius: 4, padding: "4px 8px", fontSize: 8, color: P, fontWeight: 600 }}>{"Progres: " + u.pct + "%"}</div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── PAYMENT ── */}
          {pg === "payment" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginBottom: 18 }}>
                <KpiBox label="Dana Escrow"   value="Rp 262M" icon="🔒" color={P}   sub="3 proyek" />
                <KpiBox label="Sudah Dibayar" value="Rp 35M"  icon="✅" color={OK}  sub="Milestone 1" />
                <KpiBox label="Menunggu"      value="Rp 87M"  icon="⏳" color={WN}  sub="Milestone 2" />
                <KpiBox label="Total Semua"   value="Rp 1.2M" icon="💰" color={INF} />
              </div>
              <Card style={{ padding: 20, marginBottom: 14 }}>
                <h3 style={{ margin: "0 0 10px", fontSize: 11, fontWeight: 700 }}>🔒 Escrow Payment</h3>
                <AlertBox>{"💡 Dana disimpan aman di escrow Renovaction. Pembayaran ke kontraktor hanya setelah Anda memverifikasi selesainya milestone. Jika ada sengketa, tim mediasi kami siap membantu."}</AlertBox>
                {[
                  { pr: "Interior Kantor 500m2", co: "PT Bangun Jaya Utama", total: "350.000.000", paid: "35.000.000", escrow: "87.500.000" },
                  { pr: "Renovasi Rumah 2L",     co: "—",                   total: "250.000.000", paid: "0",          escrow: "0" },
                ].map((p, i) => (
                  <Card key={i} style={{ padding: 15, marginBottom: 8 }} flat>
                    <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 8 }}>{p.pr}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 10 }}>
                      {[["Total","Rp "+p.total,TX],["Dibayar","Rp "+p.paid,OK],["Escrow","Rp "+p.escrow,P],["Sisa","—",MT]].map(([l, v, c]) => (
                        <div key={l} style={{ background: SURF, borderRadius: 5, padding: "8px 10px", textAlign: "center" }}>
                          <div style={{ fontSize: 8, color: MT, marginBottom: 2 }}>{l}</div>
                          <div style={{ fontSize: 9, fontWeight: 700, color: c }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    {p.escrow !== "0" && (
                      <div style={{ display: "flex", gap: 7 }}>
                        <Btn v="success" sz="sm" icon="✅">Verifikasi dan Release</Btn>
                        <Btn v="ghost"   sz="sm" icon="💬">Chat</Btn>
                        <Btn v="danger"  sz="sm" icon="⚠️">Dispute</Btn>
                      </div>
                    )}
                  </Card>
                ))}
              </Card>
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ padding: "10px 14px", borderBottom: "1px solid " + BORDER }}><h3 style={{ margin: 0, fontSize: 10, fontWeight: 700 }}>Riwayat Transaksi</h3></div>
                {[["💳","Deposit Escrow — Interior Kantor","-Rp 350jt","1 Nov",ER],["✅","Release Milestone 1","-Rp 35jt","18 Nov",MT],["💰","Refund — Desain 3D (cancelled)","+Rp 15jt","25 Nov",OK]].map(([ic, d, amt, dt, c], i) => (
                  <div key={i} style={{ padding: "10px 14px", borderBottom: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span style={{ fontSize: 13 }}>{ic}</span>
                      <div><div style={{ fontSize: 10 }}>{d}</div><div style={{ fontSize: 8, color: MT }}>{dt}</div></div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: c }}>{amt}</div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── NOTIFICATIONS ── */}
          {pg === "notifications" && (
            <div style={{ maxWidth: 580 }}>
              {NOTIFS_DATA.map((n, i) => (
                <Card key={i} style={{ padding: 14, marginBottom: 7, background: n.read ? CARD : INF + "07", borderColor: n.read ? BORDER : INF + "28" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: P + "14", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{n.ic}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 10, lineHeight: 1.55, marginBottom: 2, fontWeight: n.read ? 400 : 600 }}>{n.msg}</div>
                      <div style={{ fontSize: 8, color: MT }}>{n.tm}</div>
                    </div>
                    {!n.read && <div style={{ width: 6, height: 6, borderRadius: "50%", background: P, marginTop: 4, flexShrink: 0 }} />}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* ── PROFILE ── */}
          {pg === "profile" && (
            <div style={{ maxWidth: 540 }}>
              <Card style={{ padding: 22, marginBottom: 13 }}>
                <div style={{ display: "flex", gap: 14, marginBottom: 18, alignItems: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: P + "20", border: "2px solid " + P + "35", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>👤</div>
                  <div>
                    <h3 style={{ margin: "0 0 2px", fontSize: 16, fontWeight: 800 }}>Budi Santoso</h3>
                    <div style={{ fontSize: 9, color: MT }}>budi.santoso@email.com · 0812-3456-7890</div>
                    <div style={{ fontSize: 9, color: MT, marginTop: 1 }}>📍 Jakarta Selatan · Bergabung Mar 2024</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, padding: "12px 0", borderTop: "1px solid " + BORDER, borderBottom: "1px solid " + BORDER, marginBottom: 14 }}>
                  {[["11","Proyek"],["8","Selesai"],["4.8 ⭐","Rating"],["Rp 1.2M","Total"]].map(([v, l]) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: P }}>{v}</div>
                      <div style={{ fontSize: 8, color: MT }}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 11 }}>
                  <Field label="Nama Lengkap" value="Budi Santoso"              onChange={() => {}} ph="" />
                  <Field label="No. Telepon"  value="0812-3456-7890"            onChange={() => {}} ph="" />
                  <Field label="Email"        value="budi.santoso@email.com"    onChange={() => {}} ph="" />
                  <Field label="Kota"         value="Jakarta Selatan"           onChange={() => {}} ph="" />
                </div>
                <Btn v="primary" sz="sm" icon="💾">Simpan Perubahan</Btn>
              </Card>
            </div>
          )}

        </div>
      </div>
      <PostModal open={showPost} onClose={() => setShowPost(false)} onSubmit={handlePost} />
    </div>
  );
}

// ── CONTRACTOR DASHBOARD ─────────────────────────────────────
function ContractorDash({ onLogout }) {
  const [pg, setPg] = useState("home");
  const [pts, setPts] = useState(340);
  const [grade, setGrade] = useState("silver");
  const [notif, setNotif] = useState(null);
  const [showBuy, setShowBuy] = useState(false);
  const [bidProj, setBidProj] = useState(null);
  const [reportOpen, setReportOpen] = useState(false);

  const showN = (msg, tp) => { setNotif({ msg, tp: tp || "ok" }); setTimeout(() => setNotif(null), 3500); };

  const handleBuy = (pkg) => {
    const tot = pkg.pts + pkg.bon;
    const np = pts + tot;
    setPts(np);
    if (np >= 1500) setGrade("platinum");
    else if (np >= 600) setGrade("gold");
    else if (np >= 200) setGrade("silver");
    setShowBuy(false);
    showN("✅ " + tot + " poin ditambahkan! Total: " + np + " poin.");
  };

  const handleBid = (proj, amt) => {
    setPts((p) => p - proj.pts);
    setBidProj(null);
    showN("🎉 Penawaran Rp " + amt + " terkirim! " + proj.pts + " poin digunakan.");
  };

  const g = GR[grade];
  const gi = GK.indexOf(grade);
  const ng = GK[gi + 1] ? GR[GK[gi + 1]] : null;
  const openJobs = PROJ.filter((p) => p.st === "open");

  const navItems = [
    { id: "home",     ic: "📊", lb: "Dashboard" },
    { id: "jobs",     ic: "🔍", lb: "Cari Pekerjaan" },
    { id: "mybids",   ic: "📨", lb: "Penawaran Saya" },
    { id: "active",   ic: "🏗️", lb: "Proyek Aktif" },
    { id: "progress", ic: "📍", lb: "Lapor Progres" },
    { id: "points",   ic: "⬡",  lb: "Kelola Poin" },
    { id: "earnings", ic: "💰", lb: "Penghasilan" },
    { id: "profile",  ic: "🏢", lb: "Profil" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: BG, fontFamily: "Sora, sans-serif", color: TX }}>
      {notif && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 2000, background: notif.tp === "er" ? ER : OK, color: "#fff", padding: "10px 16px", borderRadius: 9, fontSize: 11, fontWeight: 600, boxShadow: "0 4px 20px rgba(0,0,0,0.5)", maxWidth: 380 }}>
          {notif.msg}
        </div>
      )}
      <Sidebar sub="PORTAL KONTRAKTOR" items={navItems} active={pg} onNav={setPg}
        logo={
          <div style={{ padding: "8px 12px 5px" }}>
            <div style={{ background: P + "10", border: "1px solid " + P + "20", borderRadius: 8, padding: "10px 11px" }}>
              <div style={{ fontSize: 8, color: MT, marginBottom: 1, fontWeight: 700, letterSpacing: "0.07em" }}>SALDO POIN</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: P }}>{pts.toLocaleString()}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
                <GBadge gr={grade} />
                <button onClick={() => setShowBuy(true)} style={{ background: P, border: "none", color: BG, padding: "2px 8px", borderRadius: 5, fontSize: 8, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>+Beli</button>
              </div>
            </div>
          </div>
        }
        bottom={
          <div>
            <div style={{ display: "flex", gap: 7, alignItems: "center", marginBottom: 7, padding: "5px 8px", background: CARD, borderRadius: 6 }}>
              <div style={{ width: 25, height: 25, borderRadius: "50%", background: AC + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>🏗️</div>
              <div><div style={{ fontSize: 10, fontWeight: 700 }}>Mandiri Konstruksi</div><GBadge gr={grade} /></div>
            </div>
            <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: MT, fontSize: 10, cursor: "pointer", padding: "4px 8px", width: "100%", fontFamily: "inherit" }}>🚪 Keluar</button>
          </div>
        }
      />
      <div style={{ flex: 1, overflow: "auto" }}>
        <TopBar
          title={navItems.find((n) => n.id === pg) ? navItems.find((n) => n.id === pg).lb : ""}
          sub="Portal Kontraktor"
          right={
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 8, color: MT }}>Saldo</div>
                <div style={{ fontSize: 12, fontWeight: 800, color: P }}>{pts.toLocaleString() + " pts"}</div>
              </div>
              <Btn v="outline" sz="sm" onClick={() => setShowBuy(true)} icon="⬡">Beli Poin</Btn>
            </div>
          }
        />
        <div style={{ padding: 24 }}>

          {/* ── HOME ── */}
          {pg === "home" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10, marginBottom: 20 }}>
                <KpiBox label="Poin"          value={pts.toLocaleString()} icon="⬡"  color={P}   sub={"Grade: " + g.lb} />
                <KpiBox label="Penawaran"     value="5"                   icon="📨" color={AC}  sub="3 menunggu" />
                <KpiBox label="Proyek Aktif"  value="2"                   icon="🏗️" color={INF} sub="Dikerjakan" />
                <KpiBox label="Selesai"       value="22"                  icon="✅" color={OK}  sub="4.5 ⭐" />
                <KpiBox label="Penghasilan"   value="Rp 215M"             icon="💰" color={OK}  sub="+15% bln ini" />
              </div>
              <Card style={{ padding: 17, marginBottom: 18, background: "linear-gradient(135deg, " + CARD + ", " + P + "08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 11 }}>
                  <div>
                    <div style={{ fontSize: 8, color: MT, marginBottom: 4, fontWeight: 700, letterSpacing: "0.07em" }}>GRADE ANDA</div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <GBadge gr={grade} size="lg" />
                      <div style={{ fontSize: 10, color: MT }}>{g.ds}</div>
                    </div>
                  </div>
                  {ng && (
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 9, color: MT, marginBottom: 2 }}>{"Naik ke " + ng.lb}</div>
                      <div style={{ fontSize: 11, color: P, fontWeight: 700 }}>{"Butuh " + (ng.min - pts) + " poin lagi"}</div>
                      <Btn v="outline" sz="sm" onClick={() => setShowBuy(true)} style={{ marginTop: 5 }}>Beli Poin →</Btn>
                    </div>
                  )}
                </div>
              </Card>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 11 }}>
                <h3 style={{ margin: 0, fontSize: 11, fontWeight: 700 }}>{"🔍 Proyek Tersedia (" + openJobs.length + ")"}</h3>
                <Btn v="ghost" sz="sm" onClick={() => setPg("jobs")}>Lihat Semua →</Btn>
              </div>
              {openJobs.slice(0, 5).map((p) => (
                <Card key={p.id} style={{ padding: 14, marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 4, flexWrap: "wrap" }}>
                        <span style={{ fontWeight: 700, fontSize: 11 }}>{p.ti}</span>
                        {p.urg && <span style={{ background: ER + "20", color: ER, padding: "2px 6px", borderRadius: 4, fontSize: 8, fontWeight: 700 }}>URGENT</span>}
                      </div>
                      <div style={{ fontSize: 9, color: MT }}>{"📍 " + p.lc + " · 💰 Rp " + p.bg + " · 📨 " + p.bids}</div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <PBadge pts={p.pts} />
                      <div style={{ marginTop: 6 }}>
                        <Btn v={pts >= p.pts ? "primary" : "ghost"} sz="sm"
                          onClick={() => pts >= p.pts ? setBidProj(p) : showN("Poin kurang! Butuh " + p.pts + ", punya " + pts + ".", "er")}>
                          {pts >= p.pts ? "Ajukan" : "⚠️ Kurang"}
                        </Btn>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* ── JOBS ── */}
          {pg === "jobs" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: 12 }}>
              {openJobs.map((p) => (
                <Card key={p.id} style={{ padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 5 }}>
                      {p.urg && <span style={{ background: ER + "20", color: ER, padding: "3px 8px", borderRadius: 4, fontSize: 8, fontWeight: 700 }}>URGENT</span>}
                      <StatusPill st={p.st} />
                    </div>
                    <PBadge pts={p.pts} />
                  </div>
                  <h3 style={{ margin: "0 0 5px", fontSize: 11, fontWeight: 700 }}>{p.ti}</h3>
                  <p style={{ margin: "0 0 8px", fontSize: 10, color: MT, lineHeight: 1.6 }}>{p.ds}</p>
                  <div style={{ fontSize: 9, color: DM, display: "flex", flexWrap: "wrap", gap: "3px 10px", marginBottom: 10 }}>
                    <span>{"📍 " + p.lc}</span><span>{"💰 Rp " + p.bg}</span><span>{"📨 " + p.bids}</span>
                  </div>
                  <div style={{ background: pts >= p.pts ? OK + "10" : ER + "08", border: "1px solid " + (pts >= p.pts ? OK : ER) + "25", borderRadius: 5, padding: "5px 9px", marginBottom: 8, fontSize: 9, color: pts >= p.pts ? OK : ER, fontWeight: 600 }}>
                    {pts >= p.pts ? "✓ Poin cukup (" + pts + "/" + p.pts + ")" : "✗ Kurang (punya " + pts + ", perlu " + p.pts + ")"}
                  </div>
                  <Btn v={pts >= p.pts ? "primary" : "outline"} sz="sm"
                    onClick={() => pts >= p.pts ? setBidProj(p) : setShowBuy(true)}
                    style={{ width: "100%", justifyContent: "center" }}>
                    {pts >= p.pts ? "🔨 Ajukan Penawaran" : "⬡ Beli Poin Dulu"}
                  </Btn>
                </Card>
              ))}
            </div>
          )}

          {/* ── MY BIDS ── */}
          {pg === "mybids" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10, marginBottom: 18 }}>
                <KpiBox label="Total"    value="18" icon="📨" color={P}   />
                <KpiBox label="Diterima" value="6"  icon="✅" color={OK}  sub="33% win rate" />
                <KpiBox label="Menunggu" value="5"  icon="⏳" color={WN}  />
                <KpiBox label="Ditolak"  value="7"  icon="❌" color={MT}  />
              </div>
              {[
                { pr:"Interior Kantor 500m2",          amt:"320.000.000", st:"accepted", p:200, d:"3 Nov",  cl:"PT Teknologi Prima" },
                { pr:"Instalasi Listrik dan Plumbing", amt:"62.000.000",  st:"accepted", p:60,  d:"10 Nov", cl:"Agus Firmansyah" },
                { pr:"Renovasi Total Rumah 2L",        amt:"215.000.000", st:"pending",  p:150, d:"24 Nov", cl:"Budi Santoso" },
                { pr:"Pembangunan Ruko 3 Lantai",      amt:"750.000.000", st:"pending",  p:400, d:"23 Nov", cl:"CV Maju Bersama" },
                { pr:"Pondasi Struktur Gedung 5L",     amt:"980.000.000", st:"rejected", p:600, d:"20 Nov", cl:"PT Properti Nusa" },
              ].map((b, i) => (
                <Card key={i} style={{ padding: 15, marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 11 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 11, marginBottom: 3 }}>{b.pr}</div>
                      <div style={{ fontSize: 9, color: MT, marginBottom: 2 }}>{"👤 " + b.cl + " · 📅 " + b.d}</div>
                      <div style={{ fontSize: 10 }}>{"Penawaran: "}<strong style={{ color: P }}>{"Rp " + b.amt}</strong>{" · "}<span style={{ fontSize: 8, color: MT }}>{"-" + b.p + " pts"}</span></div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <StatusPill st={b.st === "accepted" ? "in-progress" : b.st === "rejected" ? "cancelled" : "open"} />
                      {b.st === "accepted" && <div style={{ marginTop: 7 }}><Btn v="outline" sz="sm" icon="💬">Chat</Btn></div>}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* ── ACTIVE PROJECTS ── */}
          {pg === "active" && (
            <div>
              {JOBS.map((job) => (
                <Card key={job.id} style={{ padding: 20, marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 11, marginBottom: 14 }}>
                    <div>
                      <h3 style={{ margin: "0 0 2px", fontSize: 14, fontWeight: 800 }}>{job.pr}</h3>
                      <div style={{ fontSize: 9, color: MT }}>{"👤 " + job.cl + " · 💰 Rp " + job.vl + " · 📅 " + job.dl}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 22, fontWeight: 900, color: P }}>{job.prog + "%"}</div>
                      <div style={{ fontSize: 8, color: MT }}>Progres</div>
                    </div>
                  </div>
                  <ProgressBar pct={job.prog} h={6} col={P} />
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))", gap: 7, marginTop: 13 }}>
                    {job.ms.map((m, i) => (
                      <div key={i} style={{ background: SURF, borderRadius: 7, padding: "9px 11px" }}>
                        <div style={{ display: "flex", gap: 5, alignItems: "center", marginBottom: 4 }}>
                          <span style={{ fontSize: 9 }}>{m.done ? "✅" : m.pct > 0 ? "🔄" : "⏳"}</span>
                          <span style={{ fontSize: 9, fontWeight: 600 }}>{m.nm}</span>
                        </div>
                        <ProgressBar pct={m.pct} h={3} col={m.done ? OK : P} />
                        <div style={{ fontSize: 8, color: AC, marginTop: 2 }}>{"Rp " + m.pay}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 11, display: "flex", gap: 7 }}>
                    <Btn v="primary" sz="sm" icon="📊" onClick={() => setReportOpen(true)}>Lapor Progres</Btn>
                    <Btn v="ghost"   sz="sm" icon="💬">Chat Klien</Btn>
                    <Btn v="outline" sz="sm" icon="📄">Kontrak</Btn>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* ── PROGRESS ── */}
          {pg === "progress" && (
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                {JOBS.map((j) => (
                  <button key={j.id} style={{ padding: "6px 13px", borderRadius: 7, cursor: "pointer", fontFamily: "inherit", background: j.id === 1 ? P + "18" : "transparent", border: "1px solid " + (j.id === 1 ? P + "50" : BORDER), color: j.id === 1 ? P : MT, fontSize: 10, fontWeight: 600 }}>
                    {j.pr}
                  </button>
                ))}
              </div>
              <Card style={{ padding: 20, marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 11, marginBottom: 14 }}>
                  <div>
                    <h3 style={{ margin: "0 0 2px", fontSize: 14, fontWeight: 800 }}>{JOBS[0].pr}</h3>
                    <div style={{ fontSize: 9, color: MT }}>{"👤 " + JOBS[0].cl + " · Deadline: " + JOBS[0].dl}</div>
                  </div>
                  <Btn v="primary" sz="sm" onClick={() => setReportOpen(true)} icon="📊">Lapor Progres</Btn>
                </div>
                <div style={{ marginBottom: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600 }}>Total Progress</span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: P }}>{JOBS[0].prog + "%"}</span>
                  </div>
                  <ProgressBar pct={JOBS[0].prog} h={6} col={P} />
                </div>
                {JOBS[0].ms.map((m, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: m.done ? OK + "20" : m.pct > 0 ? WN + "20" : BORDER, border: "2px solid " + (m.done ? OK : m.pct > 0 ? WN : BORDER), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, flexShrink: 0, color: m.done ? OK : m.pct > 0 ? WN : DM }}>
                      {m.done ? "✓" : m.pct > 0 ? "▶" : i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: m.done ? MT : TX }}>{m.nm}</span>
                        <span style={{ fontSize: 9, color: AC, fontWeight: 600 }}>{"Rp " + m.pay}</span>
                      </div>
                      <ProgressBar pct={m.pct} h={3} col={m.done ? OK : P} />
                      <div style={{ fontSize: 8, color: MT, marginTop: 2 }}>
                        {m.done ? "✅ Selesai" : m.pct > 0 ? "🔄 " + m.pct + "%" : "⏳ Belum"}
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── POINTS ── */}
          {pg === "points" && (
            <div style={{ maxWidth: 780 }}>
              <Card style={{ padding: 20, marginBottom: 18, background: "linear-gradient(135deg, " + CARD + ", " + P + "08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 11 }}>
                  <div>
                    <div style={{ fontSize: 8, color: MT, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>SALDO POIN AKTIF</div>
                    <div style={{ fontSize: 42, fontWeight: 900, color: P, letterSpacing: "-0.04em" }}>{pts.toLocaleString()}</div>
                    <div style={{ fontSize: 10, color: MT, marginTop: 2 }}>{"poin · "}<GBadge gr={grade} /></div>
                  </div>
                  <Btn v="primary" sz="lg" onClick={() => setShowBuy(true)} icon="⬡">Beli Poin</Btn>
                </div>
              </Card>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 18 }}>
                <Card style={{ padding: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, marginBottom: 12 }}>📊 Statistik Poin</div>
                  {[["Total Dibeli","900 pts",OK],["Total Digunakan","560 pts",ER],["Saldo",pts+" pts",P],["Win Rate","33.3%",AC]].map(([l, v, c]) => (
                    <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid " + BORDER, fontSize: 9 }}>
                      <span style={{ color: MT }}>{l}</span><span style={{ fontWeight: 700, color: c }}>{v}</span>
                    </div>
                  ))}
                </Card>
                <Card style={{ padding: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, marginBottom: 12 }}>🎖️ Progres Grade</div>
                  {GK.map((k, idx) => {
                    const gg = GR[k]; const ci = GK.indexOf(grade);
                    const done = idx < ci; const act = idx === ci;
                    return (
                      <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 0" }}>
                        <div style={{ width: 18, height: 18, borderRadius: "50%", background: (done || act) ? gg.col + "20" : BORDER, border: "1.5px solid " + ((done || act) ? gg.col : BORDER), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, flexShrink: 0, color: gg.col }}>
                          {done ? "✓" : act ? "▶" : "○"}
                        </div>
                        <span style={{ fontSize: 10, color: act ? gg.col : done ? MT : DM, fontWeight: act ? 700 : 400 }}>{gg.lb}</span>
                        <span style={{ marginLeft: "auto", fontSize: 8, color: DM }}>{gg.min + "+"}</span>
                      </div>
                    );
                  })}
                </Card>
              </div>
              <h3 style={{ fontSize: 11, fontWeight: 700, marginBottom: 10 }}>Paket Poin</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 9, marginBottom: 18 }}>
                {PKGS.map((p) => (
                  <Card key={p.id} style={{ padding: 15, textAlign: "center", border: "1px solid " + (p.hot ? P : BORDER), position: "relative" }}>
                    {p.hot && <div style={{ position: "absolute", top: -7, left: "50%", transform: "translateX(-50%)", background: P, color: BG, fontSize: 7, fontWeight: 800, padding: "2px 6px", borderRadius: 20 }}>POPULER</div>}
                    <div style={{ fontSize: 8, color: MT, fontWeight: 700, marginBottom: 3, textTransform: "uppercase" }}>{p.lb}</div>
                    <div style={{ fontSize: 19, fontWeight: 900, color: P }}>{p.pts}</div>
                    {p.bon > 0 && <div style={{ fontSize: 8, color: OK, fontWeight: 700 }}>{"+" + p.bon}</div>}
                    <div style={{ fontSize: 8, color: MT, marginBottom: 8 }}>poin</div>
                    <div style={{ fontSize: 11, fontWeight: 800, marginBottom: 8 }}>{"Rp " + p.pr}</div>
                    <Btn v={p.hot ? "primary" : "outline"} sz="sm" onClick={() => setShowBuy(true)} style={{ width: "100%", justifyContent: "center" }}>Beli</Btn>
                  </Card>
                ))}
              </div>
              <h3 style={{ fontSize: 11, fontWeight: 700, marginBottom: 9 }}>Riwayat Transaksi</h3>
              <Card style={{ padding: 0, overflow: "hidden" }}>
                {[["💳","Beli Professional (325 pts)","+325","24 Nov","Rp 1.350.000",OK],["📤","Bid: Renovasi Rumah 2L","-150","24 Nov","",ER],["📤","Bid: Ruko 3 Lantai","-400","23 Nov","",ER],["💳","Beli Premium (660 pts)","+660","15 Nov","Rp 2.500.000",OK],["🎁","Bonus Rating Sempurna","+25","Okt","",AC]].map(([ic, d, p, dt, pr, c], i) => (
                  <div key={i} style={{ padding: "9px 13px", borderBottom: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span style={{ fontSize: 13 }}>{ic}</span>
                      <div><div style={{ fontSize: 10 }}>{d}</div><div style={{ fontSize: 8, color: MT }}>{dt}{pr ? " · " + pr : ""}</div></div>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: c }}>{p + " pts"}</div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── EARNINGS ── */}
          {pg === "earnings" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginBottom: 18 }}>
                <KpiBox label="Bulan Ini"   value="Rp 215M" icon="💰" color={OK}  sub="+15%" />
                <KpiBox label="Total"       value="Rp 1.8M" icon="📈" color={P}   sub="22 proyek" />
                <KpiBox label="Rata-rata"   value="Rp 81M"  icon="📊" color={AC}  />
                <KpiBox label="Rating"      value="4.5 ⭐"  icon="⭐" color={WN}  sub="22 ulasan" />
              </div>
              <Card style={{ padding: 18, marginBottom: 14 }}>
                <h3 style={{ margin: "0 0 14px", fontSize: 11, fontWeight: 700 }}>📊 Penghasilan per Bulan (Juta Rp)</h3>
                <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 90, marginBottom: 4 }}>
                  {[45,62,55,80,95,70,105,88,120,98,215,0].map((v, i) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                      <div style={{ fontSize: 6, color: MT }}>{v > 0 ? v : ""}</div>
                      <div style={{ width: "100%", borderRadius: "3px 3px 0 0", height: v > 0 ? (v / 215 * 78) : 3, background: i === 10 ? P : v > 0 ? P + "50" : BORDER, minHeight: 3 }} />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 3 }}>
                  {["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Ags","Sep","Okt","Nov","Des"].map((m) => (
                    <div key={m} style={{ flex: 1, textAlign: "center", fontSize: 7, color: MT }}>{m}</div>
                  ))}
                </div>
              </Card>
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <div style={{ padding: "10px 13px", borderBottom: "1px solid " + BORDER }}><h3 style={{ margin: 0, fontSize: 10, fontWeight: 700 }}>Riwayat Pembayaran</h3></div>
                {[["Interior Kantor 500m2","Milestone 1","Rp 35.000.000","20 Nov"],["Instalasi Listrik","Milestone 2","Rp 25.000.000","18 Nov"],["Instalasi Listrik","Milestone 1","Rp 10.000.000","5 Nov"],["Renovasi Pak Agus","Final Payment","Rp 145.000.000","15 Okt"]].map(([pr, ms, amt, dt], i) => (
                  <div key={i} style={{ padding: "10px 13px", borderBottom: "1px solid " + BORDER, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <div><div style={{ fontSize: 10, fontWeight: 600 }}>{pr}</div><div style={{ fontSize: 8, color: MT }}>{ms + " · " + dt}</div></div>
                    <div style={{ textAlign: "right" }}><div style={{ fontSize: 11, fontWeight: 800, color: OK }}>{amt}</div><div style={{ fontSize: 7, color: OK }}>✅ Diterima</div></div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── PROFILE ── */}
          {pg === "profile" && (
            <div style={{ maxWidth: 560 }}>
              <Card style={{ padding: 20, marginBottom: 12 }}>
                <div style={{ display: "flex", gap: 13, marginBottom: 16, alignItems: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 12, background: P + "18", border: "2px solid " + P + "32", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🏗️</div>
                  <div>
                    <h3 style={{ margin: "0 0 2px", fontSize: 15, fontWeight: 800 }}>Mandiri Konstruksi</h3>
                    <div style={{ fontSize: 9, color: MT }}>📍 Surabaya, Jawa Timur · Jan 2024</div>
                    <div style={{ display: "flex", gap: 5, marginTop: 5 }}><GBadge gr={grade} /><PBadge pts={pts} /><span style={{ fontSize: 8, color: OK, fontWeight: 600 }}>✓ Terverifikasi</span></div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, padding: "11px 0", borderTop: "1px solid " + BORDER, borderBottom: "1px solid " + BORDER, marginBottom: 13 }}>
                  {[["22","Proyek"],["4.5 ⭐","Rating"],["98%","Tepat Waktu"],["Rp 1.8M","Total"]].map(([v, l]) => (
                    <div key={l} style={{ textAlign: "center" }}><div style={{ fontSize: 11, fontWeight: 800, color: P }}>{v}</div><div style={{ fontSize: 7, color: MT }}>{l}</div></div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 11 }}>
                  <Field label="Nama Perusahaan" value="Mandiri Konstruksi"    onChange={() => {}} ph="" />
                  <Field label="No. Telepon"     value="031-5678-9012"         onChange={() => {}} ph="" />
                  <Field label="Email"           value="info@mandirikonst.com" onChange={() => {}} ph="" />
                  <Field label="Kota"            value="Surabaya"              onChange={() => {}} ph="" />
                </div>
                <Btn v="primary" sz="sm" icon="💾">Simpan Perubahan</Btn>
              </Card>
              <Card style={{ padding: 17, marginBottom: 10 }}>
                <h3 style={{ margin: "0 0 11px", fontSize: 10, fontWeight: 700 }}>🔧 Spesialisasi</h3>
                <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
                  {SVCS.map((sv) => {
                    const act = ["struktur","mep","renovasi"].includes(sv.id);
                    return (
                      <button key={sv.id} style={{ padding: "4px 10px", borderRadius: 20, fontSize: 9, cursor: "pointer", fontFamily: "inherit", background: act ? P + "18" : "transparent", border: "1px solid " + (act ? P : BORDER), color: act ? P : MT, fontWeight: act ? 600 : 400 }}>
                        {sv.ic + " " + sv.lb}
                      </button>
                    );
                  })}
                </div>
              </Card>
              <Card style={{ padding: 17 }}>
                <h3 style={{ margin: "0 0 11px", fontSize: 10, fontWeight: 700 }}>📄 Dokumen Verifikasi</h3>
                {[["SIUJK","Izin Usaha Jasa Konstruksi","✅ Terverifikasi",OK],["NPWP","Nomor Pokok Wajib Pajak","✅ Terverifikasi",OK],["Akta Pendirian","Dokumen Pendirian","✅ Terverifikasi",OK],["SKA/SKT","Sertifikat Keahlian","⏳ Review",WN]].map(([d, ds, st, c]) => (
                  <div key={d} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid " + BORDER }}>
                    <div><div style={{ fontSize: 10, fontWeight: 600 }}>{d}</div><div style={{ fontSize: 8, color: MT }}>{ds}</div></div>
                    <span style={{ fontSize: 9, color: c, fontWeight: 600 }}>{st}</span>
                  </div>
                ))}
              </Card>
            </div>
          )}

        </div>
      </div>

      <BuyPtsModal open={showBuy} onClose={() => setShowBuy(false)} onBuy={handleBuy} />
      <BidModal open={!!bidProj} proj={bidProj} onClose={() => setBidProj(null)} onBid={handleBid} pts={pts} />

      <Modal open={reportOpen} onClose={() => setReportOpen(false)} title="📊 Laporan Progres Pekerjaan" width={500}>
        <SelectField label="Milestone" value="" onChange={() => {}} opts={JOBS[0].ms.map((m, i) => ({ v: String(i), l: m.nm }))} />
        <Field label="Persentase Selesai (%)" value="" onChange={() => {}} ph="Cth: 75" />
        <TextArea label="Deskripsi Pekerjaan" value="" onChange={() => {}} ph="Jelaskan pekerjaan hari ini..." rows={4} />
        <div style={{ background: SURF, borderRadius: 7, padding: 10, marginBottom: 11, fontSize: 9, color: MT }}>
          {"📎 Upload foto dokumentasi (maks 5, JPG/PNG)"}
          <div style={{ marginTop: 6, border: "2px dashed " + BORDER, borderRadius: 6, padding: 14, textAlign: "center", fontSize: 9, color: DM }}>🖼️ Drag foto ke sini</div>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <Btn v="ghost" onClick={() => setReportOpen(false)}>Batal</Btn>
          <Btn v="primary" icon="📤" onClick={() => setReportOpen(false)}>Kirim Laporan</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ── ADMIN DATA ────────────────────────────────────────────────
const ADMIN_USERS = [
  { id:1, nm:"Super Admin",   em:"superadmin@renovaction.com", role:"super_admin", last:"Hari ini 10:24",  status:"active" },
  { id:2, nm:"Finance Admin", em:"finance@renovaction.com",    role:"finance",     last:"Hari ini 08:15",  status:"active" },
  { id:3, nm:"Ops Admin",     em:"ops@renovaction.com",        role:"ops",         last:"Kemarin 16:42",   status:"active" },
];

const VERIFY_QUEUE = [
  { id:1, nm:"Rapi Build Indonesia", ct:"Bekasi",   docs:["SIUJK","NPWP"],        missing:["Akta","SKA"],      date:"24 Nov 2024" },
  { id:2, nm:"Prima Sejati Konstr",  ct:"Semarang", docs:["SIUJK"],               missing:["NPWP","Akta","SKA"],date:"23 Nov 2024" },
  { id:3, nm:"Bangun Abadi CV",      ct:"Medan",    docs:["SIUJK","NPWP","Akta"], missing:["SKA"],             date:"22 Nov 2024" },
];

const WITHDRAWALS = [
  { id:1, nm:"PT Bangun Jaya Utama", amt:"Rp 85.000.000",   bank:"BCA 1234567890",    date:"24 Nov", status:"pending",  grade:"platinum" },
  { id:2, nm:"CV Arsitek Nusantara", amt:"Rp 32.000.000",   bank:"Mandiri 9876543210",date:"23 Nov", status:"approved", grade:"gold"     },
  { id:3, nm:"Mandiri Konstruksi",   amt:"Rp 57.500.000",   bank:"BNI 1122334455",    date:"22 Nov", status:"approved", grade:"silver"   },
  { id:4, nm:"Cipta Karya Mandiri",  amt:"Rp 120.000.000",  bank:"BCA 5566778899",    date:"21 Nov", status:"paid",     grade:"gold"     },
  { id:5, nm:"Prima Konstruksi",     amt:"Rp 18.000.000",   bank:"BRI 9988776655",    date:"20 Nov", status:"paid",     grade:"silver"   },
];

const POINT_TXN = [
  { id:1, nm:"PT Bangun Jaya Utama", pkg:"Enterprise",    pts:1350, price:"4.800.000", method:"Transfer BCA", date:"24 Nov", status:"paid"    },
  { id:2, nm:"CV Arsitek Nusantara", pkg:"Professional",  pts:325,  price:"1.350.000", method:"GoPay",        date:"24 Nov", status:"paid"    },
  { id:3, nm:"Rapi Build Indonesia", pkg:"Basic",         pts:160,  price:"700.000",   method:"OVO",          date:"23 Nov", status:"paid"    },
  { id:4, nm:"Mandiri Konstruksi",   pkg:"Premium",       pts:660,  price:"2.500.000", method:"Transfer BNI", date:"23 Nov", status:"paid"    },
  { id:5, nm:"Cipta Karya Mandiri",  pkg:"Professional",  pts:325,  price:"1.350.000", method:"QRIS",         date:"22 Nov", status:"paid"    },
  { id:6, nm:"Prima Konstruksi",     pkg:"Starter",       pts:50,   price:"250.000",   method:"DANA",         date:"22 Nov", status:"pending" },
  { id:7, nm:"Bangun Abadi CV",      pkg:"Basic",         pts:160,  price:"700.000",   method:"Transfer BCA", date:"21 Nov", status:"paid"    },
];

const BROADCASTS = [
  { id:1, title:"Promo Double Poin Desember",    target:"Semua Kontraktor", sent:"15 Nov 2024", reach:2847,  open:"68%", status:"sent" },
  { id:2, title:"Update Kebijakan Escrow",       target:"Semua Pengguna",   sent:"10 Nov 2024", reach:12329, open:"45%", status:"sent" },
  { id:3, title:"Webinar Gratis: Tips Menang Bid",target:"Bronze & Silver", sent:"5 Nov 2024",  reach:2234,  open:"72%", status:"sent" },
];

// ── ADMIN DASHBOARD (COMPLETE v2) ─────────────────────────────
function AdminDash({ onLogout }) {
  const [pg, setPg]           = useState("overview");
  const [selProj, setSelProj] = useState(null);
  const [selCl, setSelCl]     = useState(null);
  const [selCo, setSelCo]     = useState(null);
  const [srch, setSrch]       = useState("");
  const [pfilt, setPfilt]     = useState("all");
  const [notif, setNotif]     = useState(null);
  const [pkgPrices, setPkgPrices] = useState({1:"250.000",2:"700.000",3:"1.350.000",4:"2.500.000",5:"4.800.000"});
  const [editPkg, setEditPkg] = useState(null);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const [bTitle, setBTitle]   = useState("");
  const [bMsg, setBMsg]       = useState("");
  const [bTarget, setBTarget] = useState("all_contractors");
  const [commRate, setCommRate]   = useState("3");
  const [minPts, setMinPts]       = useState("10");
  const [escrowDays, setEscrowDays] = useState("3");
  const [disputeDays, setDisputeDays] = useState("14");
  const [notifToggles, setNotifToggles] = useState({
    email_proj:true, sms_pay:true, push_bid:true,
    daily_rep:true, dispute_alert:true, weekly_rep:false
  });

  const showN = (msg, tp) => { setNotif({msg, tp:tp||"ok"}); setTimeout(()=>setNotif(null), 3200); };

  const navItems = [
    { id:"overview",    ic:"📊", lb:"Overview"        },
    { id:"projects",    ic:"📋", lb:"Semua Proyek"    },
    { id:"contractors", ic:"🔨", lb:"Kontraktor"      },
    { id:"clients",     ic:"👥", lb:"Klien"           },
    { id:"revenue",     ic:"💰", lb:"Pendapatan"      },
    { id:"withdrawals", ic:"🏦", lb:"Pencairan Dana",  badge:"2", bc:WN },
    { id:"pts_grade",   ic:"⬡",  lb:"Poin & Grade"    },
    { id:"point_txn",   ic:"🧾", lb:"Transaksi Poin"  },
    { id:"disputes",    ic:"⚠️", lb:"Sengketa",       badge:"1", bc:ER },
    { id:"broadcast",   ic:"📢", lb:"Broadcast"       },
    { id:"reports",     ic:"📈", lb:"Laporan"         },
    { id:"admins",      ic:"🔐", lb:"Manajemen Admin" },
    { id:"settings",    ic:"⚙️", lb:"Pengaturan"      },
  ];

  const filtP = PROJ.filter((p) =>
    (pfilt==="all"||p.st===pfilt) &&
    (p.ti.toLowerCase().includes(srch.toLowerCase())||
     p.cl.toLowerCase().includes(srch.toLowerCase())||
     p.lc.toLowerCase().includes(srch.toLowerCase()))
  );

  return (
    <div style={{display:"flex",minHeight:"100vh",background:BG,fontFamily:"Sora, sans-serif",color:TX}}>
      {notif && (
        <div style={{position:"fixed",top:20,right:20,zIndex:2000,background:notif.tp==="er"?ER:OK,color:"#fff",padding:"10px 16px",borderRadius:9,fontSize:11,fontWeight:600,boxShadow:"0 4px 20px rgba(0,0,0,0.5)",maxWidth:380}}>
          {notif.msg}
        </div>
      )}

      <Sidebar sub="ADMIN PANEL" items={navItems} active={pg} onNav={setPg}
        bottom={
          <div>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,padding:"6px 8px",background:CARD,borderRadius:7}}>
              <div style={{width:27,height:27,borderRadius:"50%",background:P+"28",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>🛡️</div>
              <div>
                <div style={{fontSize:10,fontWeight:700}}>Super Admin</div>
                <div style={{fontSize:8,color:MT}}>Renovaction</div>
              </div>
            </div>
            <button onClick={onLogout} style={{display:"flex",alignItems:"center",gap:6,background:"none",border:"none",color:MT,fontSize:10,cursor:"pointer",padding:"4px 8px",width:"100%",fontFamily:"inherit"}}>
              🚪 Keluar
            </button>
          </div>
        }
      />

      <div style={{flex:1,overflow:"auto"}}>
        <TopBar
          title={navItems.find((n)=>n.id===pg)?navItems.find((n)=>n.id===pg).lb:""}
          sub="Admin Panel"
          right={
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{background:WN+"15",border:"1px solid "+WN+"30",borderRadius:7,padding:"5px 11px",fontSize:9,color:WN,fontWeight:600}}>
                ⏳ 3 verifikasi pending
              </div>
              <Btn v="primary" sz="sm" icon="📢" onClick={()=>setBroadcastOpen(true)}>Broadcast</Btn>
            </div>
          }
        />
        <div style={{padding:24}}>

          {/* OVERVIEW */}
          {pg==="overview" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:20}}>
                <KpiBox label="Total Proyek"       value="1,284"    icon="📋" color={P}   sub="+48 bln ini"   />
                <KpiBox label="Kontraktor"         value="2,847"    icon="🔨" color={AC}  sub="+312 baru"     />
                <KpiBox label="Revenue/Bln"        value="Rp 284M"  icon="💰" color={OK}  sub="+23%"          />
                <KpiBox label="Poin Terjual"       value="28.400"   icon="⬡"  color={INF} sub="Rp 177M"       />
                <KpiBox label="Klien Aktif"        value="9,482"    icon="👥" color={P}   sub="+892 baru"     />
                <KpiBox label="Pencairan Pending"  value="2"        icon="🏦" color={WN}  sub="Rp 117M"       />
              </div>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14,marginBottom:14}}>
                <Card style={{padding:20}}>
                  <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>📊 Revenue Trend 2024 (Juta Rp)</h3>
                  <div style={{display:"flex",gap:3,alignItems:"flex-end",height:100,marginBottom:4}}>
                    {REV.map((m,i)=>(
                      <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                        <div style={{fontSize:6,color:MT}}>{m.t>0?m.t:""}</div>
                        <div style={{width:"100%",borderRadius:"3px 3px 0 0",height:m.t>0?(m.t/284*88):3,background:m.t>0?"linear-gradient(180deg,"+P+","+PD+")":BORDER,minHeight:3}}/>
                      </div>
                    ))}
                  </div>
                  <div style={{display:"flex",gap:3}}>
                    {REV.map((m)=><div key={m.m} style={{flex:1,textAlign:"center",fontSize:6,color:MT}}>{m.m}</div>)}
                  </div>
                  <div style={{display:"flex",gap:16,marginTop:10,fontSize:9,color:MT}}>
                    <span>YTD: <strong style={{color:OK}}>Rp 2.36M</strong></span>
                    <span>Avg/bln: <strong style={{color:P}}>Rp 214M</strong></span>
                    <span>Peak: <strong style={{color:AC}}>Nov Rp 284M</strong></span>
                  </div>
                </Card>
                <Card style={{padding:18}}>
                  <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>⚡ Aksi Diperlukan</h3>
                  {[
                    [WN,"⏳","3 kontraktor perlu verifikasi","contractors"],
                    [ER,"⚠️","1 sengketa aktif perlu mediasi","disputes"],
                    [WN,"🏦","2 pencairan dana pending","withdrawals"],
                    [INF,"📊","Laporan Nov siap diunduh","reports"],
                  ].map(([c,ic,t,target])=>(
                    <button key={t} onClick={()=>setPg(target)}
                      style={{display:"flex",gap:9,alignItems:"center",width:"100%",background:c+"10",border:"1px solid "+c+"25",borderRadius:8,padding:"9px 11px",cursor:"pointer",fontFamily:"inherit",textAlign:"left",marginBottom:7,transition:"background 0.15s"}}
                      onMouseEnter={(e)=>{e.currentTarget.style.background=c+"20";}}
                      onMouseLeave={(e)=>{e.currentTarget.style.background=c+"10";}}>
                      <span style={{fontSize:15}}>{ic}</span>
                      <span style={{fontSize:9,fontWeight:600,color:c}}>{t}</span>
                    </button>
                  ))}
                </Card>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:13,marginBottom:14}}>
                <Card style={{padding:18}}>
                  <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>💰 Breakdown Revenue</h3>
                  {[["Penjualan Poin","Rp 189M","66.5%",P,66.5],["Komisi Proyek","Rp 72M","25.4%",AC,25.4],["Upgrade Grade","Rp 18M","6.3%",OK,6.3],["Iklan & Promosi","Rp 5M","1.8%",INF,1.8]].map(([l,v,pct,c,w])=>(
                    <div key={l} style={{marginBottom:9}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,fontSize:9}}>
                        <span style={{color:MT}}>{l}</span><span style={{fontWeight:700}}>{v}</span>
                      </div>
                      <ProgressBar pct={w} h={3} col={c}/>
                    </div>
                  ))}
                </Card>
                <Card style={{padding:18}}>
                  <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>⬡ Distribusi Grade</h3>
                  {[["💎 Platinum","124","4.4%",GR.platinum.col,4.4],["🥇 Gold","489","17.2%",GR.gold.col,17.2],["🥈 Silver","1,024","36%",GR.silver.col,36],["🥉 Bronze","1,210","42.5%",GR.bronze.col,42.5]].map(([g,n,pct,c,w])=>(
                    <div key={g} style={{marginBottom:9}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:3,fontSize:9}}>
                        <span style={{color:c,fontWeight:600}}>{g}</span>
                        <span><strong>{n}</strong><span style={{color:MT,marginLeft:3}}>{"("+pct+")"}</span></span>
                      </div>
                      <ProgressBar pct={w} h={3} col={c}/>
                    </div>
                  ))}
                </Card>
                <Card style={{padding:18}}>
                  <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>📋 Status Proyek</h3>
                  {[["Terbuka",PROJ.filter(p=>p.st==="open").length,OK],["Dikerjakan",PROJ.filter(p=>p.st==="in-progress").length,INF],["Selesai",PROJ.filter(p=>p.st==="completed").length,MT],["Sengketa",PROJ.filter(p=>p.st==="disputed").length,WN],["Total",PROJ.length,P]].map(([l,v,c])=>(
                    <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:"1px solid "+BORDER}}>
                      <span style={{fontSize:9,color:MT}}>{l}</span>
                      <span style={{fontSize:13,fontWeight:800,color:c}}>{v}</span>
                    </div>
                  ))}
                </Card>
              </div>
              <Card style={{padding:18}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <h3 style={{margin:0,fontSize:11,fontWeight:700}}>📋 Aktivitas Terbaru</h3>
                  <span style={{fontSize:8,color:OK,fontWeight:600,background:OK+"15",padding:"2px 8px",borderRadius:9}}>● Live</span>
                </div>
                {[
                  {ic:"📋",msg:"Proyek baru: Renovasi Rumah 2L oleh Budi Santoso",t:"2 mnt",c:P},
                  {ic:"⬡", msg:"PT Bangun Jaya beli paket Enterprise 1350 pts (Rp 4.8jt)",t:"8 mnt",c:OK},
                  {ic:"🔨",msg:"CV Arsitek Nusantara naik grade Silver ke Gold",t:"23 mnt",c:AC},
                  {ic:"🏦",msg:"Pencairan dana Rp 85jt dari PT Bangun Jaya menunggu approval",t:"45 mnt",c:WN},
                  {ic:"✅",msg:"Interior Kantor 500m2 selesai dan terverifikasi",t:"1 jam",c:OK},
                  {ic:"⚠️",msg:"Sengketa baru: Desain 3D Perumahan Cluster",t:"2 jam",c:ER},
                  {ic:"👤",msg:"3 kontraktor baru mendaftar menunggu verifikasi",t:"3 jam",c:WN},
                ].map((a,i)=>(
                  <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 0",borderBottom:i<6?"1px solid "+BORDER:"none"}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:a.c+"20",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11}}>{a.ic}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:10}}>{a.msg}</div>
                      <div style={{fontSize:8,color:MT,marginTop:1}}>{a.t+" lalu"}</div>
                    </div>
                    <span style={{fontSize:7,color:a.c,fontWeight:600,background:a.c+"15",padding:"2px 6px",borderRadius:4,flexShrink:0,whiteSpace:"nowrap"}}>{a.t}</span>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* PROJECTS */}
          {pg==="projects" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8,marginBottom:14}}>
                {[["Total",PROJ.length,TX],["Terbuka",PROJ.filter(p=>p.st==="open").length,OK],["Proses",PROJ.filter(p=>p.st==="in-progress").length,INF],["Selesai",PROJ.filter(p=>p.st==="completed").length,MT],["Sengketa",PROJ.filter(p=>p.st==="disputed").length,WN]].map(([l,v,c])=>(
                  <Card key={l} style={{padding:"11px 14px",textAlign:"center"}}>
                    <div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div>
                    <div style={{fontSize:8,color:MT}}>{l}</div>
                  </Card>
                ))}
              </div>
              <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap",alignItems:"center"}}>
                <div style={{flex:1,minWidth:190,position:"relative"}}>
                  <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:MT,fontSize:11}}>🔍</span>
                  <input value={srch} onChange={(e)=>setSrch(e.target.value)} placeholder="Cari proyek, klien, lokasi..."
                    style={{width:"100%",background:SURF,border:"1px solid "+BORDER,borderRadius:7,padding:"7px 10px 7px 28px",color:TX,fontSize:10,outline:"none",fontFamily:"inherit",boxSizing:"border-box"}}/>
                </div>
                <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                  {[["all","Semua"],["open","Terbuka"],["in-progress","Proses"],["completed","Selesai"],["cancelled","Batal"],["disputed","Sengketa"]].map(([v,l])=>(
                    <button key={v} onClick={()=>setPfilt(v)}
                      style={{padding:"4px 10px",borderRadius:20,fontSize:8,fontWeight:600,cursor:"pointer",fontFamily:"inherit",background:pfilt===v?P:"transparent",border:"1px solid "+(pfilt===v?P:BORDER),color:pfilt===v?BG:MT}}>
                      {l}
                    </button>
                  ))}
                </div>
                <Btn v="outline" sz="sm" icon="📤" onClick={()=>showN("📤 Export CSV diproses...")}>Export</Btn>
              </div>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{overflowX:"auto"}}>
                  <table style={{width:"100%",borderCollapse:"collapse"}}>
                    <thead>
                      <tr style={{background:SURF}}>
                        {["#","Proyek","Kat","Klien","Lokasi","Budget","Pts","Bid","Status","Aksi"].map((h)=>(
                          <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtP.map((p,i)=>(
                        <tr key={p.id} style={{borderBottom:"1px solid "+BORDER}}
                          onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                          onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                          <td style={{padding:"8px 10px",fontSize:9,color:DM}}>{i+1}</td>
                          <td style={{padding:"8px 10px"}}>
                            <div style={{fontSize:10,fontWeight:700,maxWidth:160}}>{p.ti}</div>
                            <div style={{fontSize:7,color:DM}}>{p.po}</div>
                          </td>
                          <td style={{padding:"8px 10px",fontSize:14}}>{SVCS.find(s=>s.id===p.ct)?SVCS.find(s=>s.id===p.ct).ic:"—"}</td>
                          <td style={{padding:"8px 10px",fontSize:10}}>{p.cl}</td>
                          <td style={{padding:"8px 10px",fontSize:9,color:MT}}>{"📍 "+p.lc}</td>
                          <td style={{padding:"8px 10px",fontSize:9,fontWeight:600,color:AC,whiteSpace:"nowrap"}}>{"Rp "+p.bg}</td>
                          <td style={{padding:"8px 10px"}}><PBadge pts={p.pts}/></td>
                          <td style={{padding:"8px 10px",fontSize:11,fontWeight:700,color:p.bids>0?OK:DM}}>{p.bids}</td>
                          <td style={{padding:"8px 10px"}}><StatusPill st={p.st}/></td>
                          <td style={{padding:"8px 10px"}}>
                            <button onClick={()=>setSelProj(p)} style={{background:P+"14",border:"1px solid "+P+"28",color:P,padding:"3px 8px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Detail</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{padding:"9px 14px",borderTop:"1px solid "+BORDER,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:9,color:MT}}>{"Menampilkan "+filtP.length+" dari "+PROJ.length+" proyek"}</span>
                  <div style={{display:"flex",gap:5}}>
                    {[1,2,3].map((n)=><button key={n} style={{width:26,height:26,borderRadius:6,background:n===1?P:"transparent",border:"1px solid "+(n===1?P:BORDER),color:n===1?BG:MT,fontSize:10,cursor:"pointer",fontFamily:"inherit"}}>{n}</button>)}
                  </div>
                </div>
              </Card>
              <Modal open={!!selProj} onClose={()=>setSelProj(null)} title="📋 Detail Proyek" width={560}>
                {selProj && (
                  <div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:11}}>
                      <StatusPill st={selProj.st}/><PBadge pts={selProj.pts}/>
                      {selProj.urg && <span style={{background:ER+"20",color:ER,padding:"3px 8px",borderRadius:4,fontSize:8,fontWeight:700}}>URGENT</span>}
                    </div>
                    <h3 style={{margin:"0 0 8px",fontSize:14,fontWeight:800}}>{selProj.ti}</h3>
                    <p style={{fontSize:10,color:MT,lineHeight:1.7,marginBottom:13}}>{selProj.ds}</p>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
                      {[["📍 Lokasi",selProj.lc],["💰 Budget","Rp "+selProj.bg],["👤 Klien",selProj.cl],["📅 Diposting",selProj.po],["📨 Penawaran",selProj.bids+" kontraktor"],["🏷️ Kategori",SVCS.find(s=>s.id===selProj.ct)?SVCS.find(s=>s.id===selProj.ct).lb:"-"]].map(([l,v])=>(
                        <div key={l} style={{background:SURF,borderRadius:6,padding:"8px 11px"}}>
                          <div style={{fontSize:8,color:MT,marginBottom:2}}>{l}</div>
                          <div style={{fontSize:10,fontWeight:600}}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                      <Btn v="success" sz="sm" icon="✅" onClick={()=>{setSelProj(null);showN("✅ Proyek diverifikasi selesai!");}}>Verifikasi</Btn>
                      <Btn v="outline" sz="sm" icon="📢" onClick={()=>{setSelProj(null);showN("📢 Ditandai URGENT!");}}>Urgent</Btn>
                      <Btn v="ghost"   sz="sm" icon="💬">Chat Klien</Btn>
                      <Btn v="danger"  sz="sm" icon="🚫" onClick={()=>{setSelProj(null);showN("Proyek dibatalkan.","er");}}>Batalkan</Btn>
                    </div>
                  </div>
                )}
              </Modal>
            </div>
          )}

          {/* CONTRACTORS */}
          {pg==="contractors" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:10,marginBottom:14}}>
                <KpiBox label="Total"            value="2,847" icon="🔨" color={P}/>
                <KpiBox label="Platinum"         value="124"   icon="💎" color={GR.platinum.col}/>
                <KpiBox label="Gold"             value="489"   icon="🥇" color={GR.gold.col}/>
                <KpiBox label="Perlu Verifikasi" value="3"     icon="⏳" color={WN} sub="Butuh tindakan"/>
              </div>
              <Card style={{padding:20,marginBottom:14,border:"1px solid "+WN+"40"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <h3 style={{margin:0,fontSize:11,fontWeight:700,color:WN}}>⏳ Antrian Verifikasi Dokumen</h3>
                  <Btn v="primary" sz="sm" icon="✅" onClick={()=>showN("✅ Semua dokumen diverifikasi!")}>Verifikasi Semua</Btn>
                </div>
                {VERIFY_QUEUE.map((vq,i)=>(
                  <div key={i} style={{background:SURF,borderRadius:9,padding:"12px 14px",marginBottom:8,border:"1px solid "+BORDER}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
                      <div>
                        <div style={{fontSize:11,fontWeight:700,marginBottom:3}}>{vq.nm}</div>
                        <div style={{fontSize:9,color:MT,marginBottom:6}}>{"📍 "+vq.ct+" · Daftar "+vq.date}</div>
                        <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                          {vq.docs.map(d=><span key={d} style={{background:OK+"18",color:OK,padding:"2px 7px",borderRadius:9,fontSize:8,fontWeight:600}}>{"✓ "+d}</span>)}
                          {vq.missing.map(d=><span key={d} style={{background:ER+"18",color:ER,padding:"2px 7px",borderRadius:9,fontSize:8,fontWeight:600}}>{"✗ "+d}</span>)}
                        </div>
                      </div>
                      <div style={{display:"flex",gap:6}}>
                        <Btn v="success" sz="sm" icon="✅" onClick={()=>showN("✅ "+vq.nm+" diverifikasi!")}>Approve</Btn>
                        <Btn v="danger"  sz="sm" icon="✗"  onClick={()=>showN("❌ "+vq.nm+" ditolak.","er")}>Tolak</Btn>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
              <Card style={{padding:0,overflow:"hidden"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["Kontraktor","Grade","Poin","Proyek","Rating","Kota","Status","Aksi"].map((h)=>(
                        <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CONTRS.map((c)=>(
                      <tr key={c.id} style={{borderBottom:"1px solid "+BORDER}}
                        onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                        onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                        <td style={{padding:"9px 10px"}}>
                          <div style={{display:"flex",gap:8,alignItems:"center"}}>
                            <div style={{width:28,height:28,borderRadius:7,background:P+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,flexShrink:0}}>🏗️</div>
                            <div>
                              <div style={{fontSize:10,fontWeight:700}}>{c.nm}</div>
                              <div style={{fontSize:8,color:MT}}>{"📍 "+c.ct}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{padding:"9px 10px"}}><GBadge gr={c.gr}/></td>
                        <td style={{padding:"9px 10px",fontSize:11,color:P,fontWeight:700}}>{c.pts.toLocaleString()}</td>
                        <td style={{padding:"9px 10px",fontSize:12,fontWeight:700}}>{c.jb}</td>
                        <td style={{padding:"9px 10px",fontSize:10,color:AC}}>{"⭐ "+c.rt}</td>
                        <td style={{padding:"9px 10px",fontSize:9,color:MT}}>{"📍 "+c.ct}</td>
                        <td style={{padding:"9px 10px"}}>
                          <span style={{fontSize:8,color:c.ok?OK:WN,fontWeight:600,background:(c.ok?OK:WN)+"15",padding:"2px 7px",borderRadius:10}}>
                            {c.ok?"✓ Aktif":"⏳ Review"}
                          </span>
                        </td>
                        <td style={{padding:"9px 10px"}}>
                          <div style={{display:"flex",gap:4}}>
                            <button onClick={()=>setSelCo(c)} style={{background:P+"14",border:"1px solid "+P+"28",color:P,padding:"3px 8px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Detail</button>
                            {!c.ok && <button onClick={()=>showN("✅ "+c.nm+" diverifikasi!")} style={{background:OK+"14",border:"1px solid "+OK+"28",color:OK,padding:"3px 8px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Verif</button>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Modal open={!!selCo} onClose={()=>setSelCo(null)} title="🔨 Detail Kontraktor" width={520}>
                {selCo && (
                  <div>
                    <div style={{display:"flex",gap:14,marginBottom:16,alignItems:"center"}}>
                      <div style={{width:52,height:52,borderRadius:12,background:P+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🏗️</div>
                      <div>
                        <h3 style={{margin:"0 0 2px",fontSize:15,fontWeight:800}}>{selCo.nm}</h3>
                        <div style={{fontSize:9,color:MT}}>{"📍 "+selCo.ct}</div>
                        <div style={{display:"flex",gap:5,marginTop:4}}>
                          <GBadge gr={selCo.gr}/>
                          <span style={{fontSize:8,color:selCo.ok?OK:WN,fontWeight:600,background:(selCo.ok?OK:WN)+"15",padding:"2px 7px",borderRadius:4}}>{selCo.ok?"✓ Terverifikasi":"⏳ Review"}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:14}}>
                      {[[selCo.pts.toLocaleString(),"Poin"],[selCo.jb,"Proyek"],["⭐ "+selCo.rt,"Rating"],["98%","Tepat Waktu"]].map(([v,l])=>(
                        <div key={l} style={{background:SURF,borderRadius:6,padding:10,textAlign:"center"}}>
                          <div style={{fontSize:13,fontWeight:800,color:P}}>{v}</div>
                          <div style={{fontSize:7,color:MT}}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{marginBottom:14}}>
                      <div style={{fontSize:9,color:MT,fontWeight:700,marginBottom:7,textTransform:"uppercase",letterSpacing:"0.06em"}}>Dokumen Verifikasi</div>
                      {[["SIUJK","Surat Izin Usaha Jasa Konstruksi",true],["NPWP","Nomor Pokok Wajib Pajak",true],["Akta Pendirian","Dokumen pendirian usaha",true],["SKA/SKT","Sertifikat Keahlian",selCo.ok]].map(([d,ds,ok])=>(
                        <div key={d} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid "+BORDER}}>
                          <div><div style={{fontSize:10,fontWeight:600}}>{d}</div><div style={{fontSize:8,color:MT}}>{ds}</div></div>
                          <span style={{fontSize:9,color:ok?OK:WN,fontWeight:600,background:(ok?OK:WN)+"15",padding:"2px 7px",borderRadius:4}}>{ok?"✅ Verified":"⏳ Pending"}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                      {!selCo.ok && <Btn v="success" sz="sm" icon="✅" onClick={()=>{setSelCo(null);showN("✅ "+selCo.nm+" diverifikasi!");}}>Verifikasi</Btn>}
                      <Btn v="outline" sz="sm" icon="🏆" onClick={()=>{setSelCo(null);showN("🏆 Grade dinaikkan!");}}>Naik Grade</Btn>
                      <Btn v="ghost"   sz="sm" icon="💬">Kirim Pesan</Btn>
                      <Btn v="danger"  sz="sm" icon="🚫" onClick={()=>{setSelCo(null);showN("Akun di-suspend.","er");}}>Suspend</Btn>
                    </div>
                  </div>
                )}
              </Modal>
            </div>
          )}

          {/* CLIENTS */}
          {pg==="clients" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:10,marginBottom:14}}>
                <KpiBox label="Total Klien"  value={String(CLIS.length)} icon="👥" color={P}/>
                <KpiBox label="VIP"          value="1"                   icon="⭐" color={AC}  sub="> 10 proyek"/>
                <KpiBox label="Baru"         value="1"                   icon="🆕" color={INF}/>
                <KpiBox label="Total Proyek" value="39"                  icon="📋" color={OK}/>
              </div>
              <Card style={{padding:0,overflow:"hidden"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["Klien","Email","Telepon","Kota","Proyek","Total","Bergabung","Status","Aksi"].map((h)=>(
                        <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CLIS.map((cl)=>{
                      const sc={active:OK,vip:P,new:INF,suspended:ER}[cl.st]||MT;
                      const sl={active:"Aktif",vip:"VIP",new:"Baru",suspended:"Suspended"}[cl.st]||cl.st;
                      return (
                        <tr key={cl.id} style={{borderBottom:"1px solid "+BORDER}}
                          onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                          onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                          <td style={{padding:"8px 10px"}}>
                            <div style={{display:"flex",gap:7,alignItems:"center"}}>
                              <div style={{width:26,height:26,borderRadius:"50%",background:P+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0}}>{cl.nm[0]}</div>
                              <span style={{fontSize:10,fontWeight:700}}>{cl.nm}</span>
                            </div>
                          </td>
                          <td style={{padding:"8px 10px",fontSize:9,color:MT}}>{cl.em}</td>
                          <td style={{padding:"8px 10px",fontSize:9,color:MT,whiteSpace:"nowrap"}}>{cl.ph}</td>
                          <td style={{padding:"8px 10px",fontSize:9}}>{"📍 "+cl.ct}</td>
                          <td style={{padding:"8px 10px",fontSize:12,fontWeight:700,color:AC,textAlign:"center"}}>{cl.pj}</td>
                          <td style={{padding:"8px 10px",fontSize:10,fontWeight:600,color:OK,whiteSpace:"nowrap"}}>{cl.sp}</td>
                          <td style={{padding:"8px 10px",fontSize:9,color:MT,whiteSpace:"nowrap"}}>{cl.jn}</td>
                          <td style={{padding:"8px 10px"}}>
                            <span style={{background:sc+"18",border:"1px solid "+sc+"32",color:sc,padding:"2px 7px",borderRadius:20,fontSize:8,fontWeight:600}}>{sl}</span>
                          </td>
                          <td style={{padding:"8px 10px"}}>
                            <button onClick={()=>setSelCl(cl)} style={{background:P+"14",border:"1px solid "+P+"28",color:P,padding:"3px 8px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Detail</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Card>
              <Modal open={!!selCl} onClose={()=>setSelCl(null)} title="👤 Profil Klien" width={460}>
                {selCl && (
                  <div>
                    <div style={{display:"flex",gap:14,marginBottom:16,alignItems:"center"}}>
                      <div style={{width:52,height:52,borderRadius:"50%",background:P+"20",border:"2px solid "+P+"32",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:800}}>{selCl.nm[0]}</div>
                      <div>
                        <h3 style={{margin:"0 0 2px",fontSize:15,fontWeight:800}}>{selCl.nm}</h3>
                        <div style={{fontSize:9,color:MT}}>{selCl.em+" · "+selCl.ph}</div>
                        <div style={{fontSize:9,color:MT,marginTop:1}}>{"📍 "+selCl.ct+" · Bergabung "+selCl.jn}</div>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:14}}>
                      {[[selCl.pj,"Proyek"],[selCl.sp,"Total"],["4.7 ⭐","Rating"]].map(([v,l])=>(
                        <div key={l} style={{background:SURF,borderRadius:6,padding:11,textAlign:"center"}}>
                          <div style={{fontSize:14,fontWeight:800,color:P}}>{v}</div>
                          <div style={{fontSize:8,color:MT}}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{marginBottom:14}}>
                      <div style={{fontSize:9,color:MT,fontWeight:700,marginBottom:7,textTransform:"uppercase",letterSpacing:"0.06em"}}>Proyek Terbaru</div>
                      {PROJ.filter(p=>p.cl===selCl.nm).slice(0,3).map((p,i)=>(
                        <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid "+BORDER,fontSize:9}}>
                          <span style={{fontWeight:600}}>{p.ti}</span>
                          <div style={{display:"flex",gap:6}}><StatusPill st={p.st}/><span style={{color:AC}}>{"Rp "+p.bg}</span></div>
                        </div>
                      ))}
                      {PROJ.filter(p=>p.cl===selCl.nm).length===0 && <div style={{fontSize:9,color:MT}}>Tidak ada proyek ditemukan.</div>}
                    </div>
                    <div style={{display:"flex",gap:7}}>
                      <Btn v="outline" sz="sm" icon="💬">Kirim Pesan</Btn>
                      <Btn v="ghost"   sz="sm" icon="📋">Semua Proyek</Btn>
                      <Btn v="danger"  sz="sm" icon="🔒" onClick={()=>{setSelCl(null);showN("Akun di-suspend.","er");}}>Suspend</Btn>
                    </div>
                  </div>
                )}
              </Modal>
            </div>
          )}

          {/* REVENUE */}
          {pg==="revenue" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Revenue YTD"   value="Rp 2.36M" icon="💰" color={OK}  sub="+23% vs thn lalu"/>
                <KpiBox label="Revenue Poin"  value="Rp 1.49M" icon="⬡"  color={P}   sub="63% kontribusi"/>
                <KpiBox label="Komisi Proyek" value="Rp 629M"  icon="🏗️" color={AC}  sub="3% per transaksi"/>
                <KpiBox label="Rata-rata/Bln" value="Rp 214M"  icon="📈" color={INF}/>
              </div>
              <Card style={{padding:20,marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <h3 style={{margin:0,fontSize:11,fontWeight:700}}>📊 Revenue Bulanan 2024 (Juta Rp)</h3>
                  <Btn v="outline" sz="sm" icon="📤" onClick={()=>showN("📤 Export Excel diproses...")}>Export Excel</Btn>
                </div>
                <div style={{display:"flex",gap:3,alignItems:"flex-end",height:110,marginBottom:4}}>
                  {REV.map((m,i)=>(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
                      <div style={{fontSize:6,color:MT,fontWeight:600}}>{m.t>0?m.t:""}</div>
                      <div style={{width:"100%",borderRadius:"3px 3px 0 0",height:m.t>0?(m.t/284*98):3,background:m.t>0?"linear-gradient(180deg,"+P+","+PD+")":BORDER,minHeight:3}}/>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:3}}>
                  {REV.map((m)=><div key={m.m} style={{flex:1,textAlign:"center",fontSize:6,color:MT}}>{m.m}</div>)}
                </div>
              </Card>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:13,marginBottom:13}}>
                <Card style={{padding:17}}>
                  <h3 style={{margin:"0 0 12px",fontSize:10,fontWeight:700}}>💳 Metode Pembayaran</h3>
                  {[["Transfer Bank","42%",P,42],["GoPay/OVO/DANA","31%",OK,31],["Kartu Kredit","18%",INF,18],["QRIS","5%",AC,5],["Lainnya","4%",MT,4]].map(([l,pct,c,w])=>(
                    <div key={l} style={{marginBottom:9}}>
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:3}}>
                        <span style={{color:MT}}>{l}</span><span style={{fontWeight:700,color:c}}>{pct}</span>
                      </div>
                      <ProgressBar pct={w} h={3} col={c}/>
                    </div>
                  ))}
                </Card>
                <Card style={{padding:17}}>
                  <h3 style={{margin:"0 0 12px",fontSize:10,fontWeight:700}}>📦 Penjualan Paket Poin</h3>
                  {PKGS.map((p,i)=>{
                    const pcts=[8,15,35,28,14];
                    return (
                      <div key={p.id} style={{marginBottom:9}}>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:3}}>
                          <span style={{color:MT}}>{p.lb+" ("+p.pts+" pts)"}</span>
                          <span style={{fontWeight:700,color:p.hot?P:TX}}>{pcts[i]+"%"}</span>
                        </div>
                        <ProgressBar pct={pcts[i]} h={3} col={p.hot?P:MT}/>
                      </div>
                    );
                  })}
                </Card>
              </div>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <h3 style={{margin:0,fontSize:10,fontWeight:700}}>Detail Revenue per Bulan</h3>
                </div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["Bulan","Total","Poin","Komisi","Upgrade","Lainnya","Growth"].map((h)=>(
                        <th key={h} style={{padding:"7px 10px",textAlign:h==="Bulan"?"left":"right",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.06em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {REV.filter(m=>m.t>0).map((m,i,arr)=>{
                      const prev=arr[i-1];
                      const gr=prev?((m.t-prev.t)/prev.t*100).toFixed(1):null;
                      const poin=Math.round(m.t*0.624);
                      const comm=Math.round(m.t*0.253);
                      const upg=Math.round(m.t*0.112);
                      const lain=m.t-poin-comm-upg;
                      return (
                        <tr key={m.m} style={{borderBottom:"1px solid "+BORDER}}
                          onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                          onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                          <td style={{padding:"8px 10px",fontSize:10,fontWeight:700}}>{m.m+" 2024"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:12,fontWeight:800,color:P}}>{"Rp "+m.t+"M"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:9,color:MT}}>{"Rp "+poin+"M"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:9,color:MT}}>{"Rp "+comm+"M"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:9,color:MT}}>{"Rp "+upg+"M"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:9,color:MT}}>{"Rp "+lain+"M"}</td>
                          <td style={{padding:"8px 10px",textAlign:"right",fontSize:10,fontWeight:700,color:gr&&parseFloat(gr)>=0?OK:ER}}>
                            {gr?(parseFloat(gr)>=0?"+":"")+gr+"%":"—"}
                          </td>
                        </tr>
                      );
                    })}
                    <tr style={{background:P+"08",borderTop:"2px solid "+P+"40"}}>
                      <td style={{padding:"9px 10px",fontSize:10,fontWeight:800}}>TOTAL YTD</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:12,fontWeight:900,color:P}}>Rp 2.365M</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:9,fontWeight:700}}>Rp 1.476M</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:9,fontWeight:700}}>Rp 598M</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:9,fontWeight:700}}>Rp 265M</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:9,fontWeight:700}}>Rp 26M</td>
                      <td style={{padding:"9px 10px",textAlign:"right",fontSize:10,fontWeight:700,color:OK}}>+23.0%</td>
                    </tr>
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {/* WITHDRAWALS */}
          {pg==="withdrawals" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Pending Approval" value="2"         icon="⏳" color={WN} sub="Rp 117M menunggu"/>
                <KpiBox label="Disetujui Hari Ini" value="1"       icon="✅" color={OK} sub="Rp 32M"/>
                <KpiBox label="Total Cair Bln Ini" value="Rp 292M" icon="🏦" color={P}/>
                <KpiBox label="Kontraktor Cair"    value="38"       icon="🔨" color={AC}/>
              </div>
              <Card style={{padding:20,marginBottom:14,border:"1px solid "+WN+"40"}}>
                <h3 style={{margin:"0 0 14px",fontSize:11,fontWeight:700,color:WN}}>⏳ Menunggu Approval Pencairan</h3>
                {WITHDRAWALS.filter(w=>w.status==="pending").map((w,i)=>(
                  <div key={i} style={{background:SURF,borderRadius:9,padding:"14px 16px",marginBottom:8,border:"1px solid "+BORDER}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
                      <div>
                        <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:4}}>
                          <span style={{fontSize:11,fontWeight:700}}>{w.nm}</span>
                          <GBadge gr={w.grade}/>
                        </div>
                        <div style={{fontSize:9,color:MT}}>{"🏦 "+w.bank+" · 📅 "+w.date}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:18,fontWeight:900,color:P}}>{w.amt}</div>
                        <div style={{display:"flex",gap:7,marginTop:6}}>
                          <Btn v="success" sz="sm" icon="✅" onClick={()=>showN("✅ Pencairan "+w.amt+" dari "+w.nm+" disetujui!")}>Setujui</Btn>
                          <Btn v="danger"  sz="sm" icon="✗"  onClick={()=>showN("❌ Pencairan ditolak.","er")}>Tolak</Btn>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER}}><h3 style={{margin:0,fontSize:10,fontWeight:700}}>Riwayat Pencairan</h3></div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["Kontraktor","Grade","Jumlah","Rekening","Tanggal","Status","Aksi"].map((h)=>(
                        <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {WITHDRAWALS.map((w,i)=>{
                      const sc={pending:WN,approved:INF,paid:OK}[w.status]||MT;
                      const sl={pending:"⏳ Pending",approved:"✓ Disetujui",paid:"✅ Cair"}[w.status]||w.status;
                      return (
                        <tr key={i} style={{borderBottom:"1px solid "+BORDER}}
                          onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                          onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                          <td style={{padding:"9px 10px",fontSize:10,fontWeight:700}}>{w.nm}</td>
                          <td style={{padding:"9px 10px"}}><GBadge gr={w.grade}/></td>
                          <td style={{padding:"9px 10px",fontSize:12,fontWeight:800,color:P}}>{w.amt}</td>
                          <td style={{padding:"9px 10px",fontSize:9,color:MT}}>{w.bank}</td>
                          <td style={{padding:"9px 10px",fontSize:9,color:MT}}>{w.date}</td>
                          <td style={{padding:"9px 10px"}}>
                            <span style={{fontSize:8,fontWeight:600,color:sc,background:sc+"15",padding:"2px 7px",borderRadius:10}}>{sl}</span>
                          </td>
                          <td style={{padding:"9px 10px"}}>
                            {w.status==="pending" && (
                              <div style={{display:"flex",gap:4}}>
                                <button onClick={()=>showN("✅ "+w.amt+" disetujui!")} style={{background:OK+"14",border:"1px solid "+OK+"28",color:OK,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Setujui</button>
                                <button onClick={()=>showN("❌ Ditolak.","er")} style={{background:ER+"14",border:"1px solid "+ER+"28",color:ER,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Tolak</button>
                              </div>
                            )}
                            {w.status==="approved" && <Btn v="primary" sz="sm" onClick={()=>showN("✅ "+w.amt+" berhasil dikirim!")}>Kirim Dana</Btn>}
                            {w.status==="paid" && <span style={{fontSize:9,color:OK}}>✅ Selesai</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {/* POIN & GRADE */}
          {pg==="pts_grade" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
                <Card style={{padding:20}}>
                  <h3 style={{margin:"0 0 13px",fontSize:11,fontWeight:700}}>⬡ Harga Paket Poin</h3>
                  {PKGS.map((p)=>(
                    <div key={p.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid "+BORDER}}>
                      <div>
                        <div style={{display:"flex",gap:7,alignItems:"center"}}>
                          <span style={{fontSize:10,fontWeight:700}}>{p.lb}</span>
                          {p.hot && <span style={{background:P+"20",color:P,fontSize:7,fontWeight:700,padding:"1px 6px",borderRadius:9}}>POPULER</span>}
                        </div>
                        <div style={{fontSize:8,color:MT}}>{p.pts+" pts + "+p.bon+" bonus = "+(p.pts+p.bon)+" total"}</div>
                      </div>
                      <div style={{display:"flex",gap:6,alignItems:"center"}}>
                        {editPkg===p.id ? (
                          <div style={{display:"flex",gap:5}}>
                            <input value={pkgPrices[p.id]} onChange={(e)=>setPkgPrices(prev=>({...prev,[p.id]:e.target.value}))}
                              style={{width:90,background:SURF,border:"1px solid "+P,borderRadius:5,padding:"4px 7px",color:TX,fontSize:10,outline:"none",fontFamily:"inherit"}}/>
                            <button onClick={()=>{setEditPkg(null);showN("✅ Harga "+p.lb+" diperbarui!");}}
                              style={{background:OK+"14",border:"1px solid "+OK+"28",color:OK,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Simpan</button>
                          </div>
                        ) : (
                          <>
                            <span style={{fontSize:11,fontWeight:800,color:P}}>{"Rp "+pkgPrices[p.id]}</span>
                            <button onClick={()=>setEditPkg(p.id)}
                              style={{background:P+"14",border:"1px solid "+P+"28",color:P,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Edit</button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </Card>
                <Card style={{padding:20}}>
                  <h3 style={{margin:"0 0 13px",fontSize:11,fontWeight:700}}>🎖️ Konfigurasi Grade</h3>
                  {GK.map((k)=>{
                    const g=GR[k];
                    const em={bronze:"🥉",silver:"🥈",gold:"🥇",platinum:"💎"}[k];
                    return (
                      <div key={k} style={{display:"flex",gap:10,alignItems:"center",padding:"9px 0",borderBottom:"1px solid "+BORDER}}>
                        <div style={{width:30,height:30,borderRadius:"50%",background:g.col+"20",border:"1.5px solid "+g.col+"55",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,flexShrink:0}}>{em}</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:10,fontWeight:700,color:g.col}}>{g.lb}</div>
                          <div style={{fontSize:8,color:MT}}>{g.ds}</div>
                        </div>
                        <div style={{fontSize:10,color:P,fontWeight:700,whiteSpace:"nowrap"}}>{"≥ "+g.min+" pts"}</div>
                      </div>
                    );
                  })}
                  <AlertBox style={{marginTop:12}}>{"💡 Grade naik otomatis saat poin kumulatif mencapai threshold."}</AlertBox>
                </Card>
              </div>
              <Card style={{padding:20}}>
                <h3 style={{margin:"0 0 12px",fontSize:11,fontWeight:700}}>📋 Nilai Poin per Kategori</h3>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(185px,1fr))",gap:8}}>
                  {[["🏠 Renovasi Rumah","30–200 pts",P],["🏢 Ruko & Gedung","200–800 pts",AC],["📐 Desain Arsitektur","25–100 pts",INF],["🛋️ Interior","50–200 pts",OK],["🏗️ Struktur & Pondasi","100–600 pts",WN],["🎨 Finishing","10–50 pts",MT],["⚡ MEP","30–120 pts",ER],["🌿 Landscape","15–80 pts",GR.gold.col]].map(([cat,range,c])=>(
                    <div key={cat} style={{background:SURF,borderRadius:7,padding:"10px 13px",display:"flex",justifyContent:"space-between",alignItems:"center",border:"1px solid "+BORDER}}>
                      <span style={{fontSize:9}}>{cat}</span>
                      <span style={{fontSize:9,color:c,fontWeight:700,background:c+"15",padding:"2px 7px",borderRadius:4}}>{range}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {/* TRANSAKSI POIN */}
          {pg==="point_txn" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Transaksi Bln Ini"   value="342"       icon="🧾" color={P}   sub="24 hari terakhir"/>
                <KpiBox label="Total Poin Terjual"  value="28.400"    icon="⬡"  color={INF} sub="Bln November"/>
                <KpiBox label="Revenue Poin"        value="Rp 177M"   icon="💰" color={OK}  sub="Dari penjualan"/>
                <KpiBox label="Avg/Transaksi"       value="Rp 516rb"  icon="📊" color={AC}/>
              </div>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <h3 style={{margin:0,fontSize:10,fontWeight:700}}>Riwayat Transaksi Poin</h3>
                  <Btn v="outline" sz="sm" icon="📤" onClick={()=>showN("📤 Export CSV diproses...")}>Export CSV</Btn>
                </div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["#","Kontraktor","Paket","Poin","Harga","Metode","Tanggal","Status"].map((h)=>(
                        <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {POINT_TXN.map((t,i)=>(
                      <tr key={t.id} style={{borderBottom:"1px solid "+BORDER}}
                        onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                        onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                        <td style={{padding:"8px 10px",fontSize:9,color:DM}}>{t.id}</td>
                        <td style={{padding:"8px 10px",fontSize:10,fontWeight:600}}>{t.nm}</td>
                        <td style={{padding:"8px 10px",fontSize:9,color:MT}}>{t.pkg}</td>
                        <td style={{padding:"8px 10px",fontSize:11,fontWeight:700,color:P}}>{"+" +t.pts+" pts"}</td>
                        <td style={{padding:"8px 10px",fontSize:10,fontWeight:600,color:OK}}>{"Rp "+t.price}</td>
                        <td style={{padding:"8px 10px",fontSize:9,color:MT}}>{t.method}</td>
                        <td style={{padding:"8px 10px",fontSize:9,color:MT}}>{t.date}</td>
                        <td style={{padding:"8px 10px"}}>
                          <span style={{fontSize:8,fontWeight:600,color:t.status==="paid"?OK:WN,background:(t.status==="paid"?OK:WN)+"15",padding:"2px 7px",borderRadius:10}}>
                            {t.status==="paid"?"✅ Lunas":"⏳ Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {/* SENGKETA */}
          {pg==="disputes" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Aktif"          value="1"       icon="⚠️" color={WN} sub="Perlu mediasi"/>
                <KpiBox label="Selesai Bln Ini" value="8"      icon="✅" color={OK} sub="Bulan ini"/>
                <KpiBox label="Avg Durasi"     value="5 hari"  icon="📅" color={INF}/>
                <KpiBox label="Win Rate Klien" value="62%"     icon="⚖️" color={P}  sub="Dari 8 kasus"/>
              </div>
              <Card style={{padding:22,marginBottom:14,border:"1px solid "+WN+"40"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12,marginBottom:16}}>
                  <div>
                    <div style={{display:"flex",gap:7,alignItems:"center",marginBottom:5}}>
                      <span style={{background:WN+"20",color:WN,padding:"3px 10px",borderRadius:4,fontSize:9,fontWeight:700}}>⚠️ SENGKETA AKTIF</span>
                      <span style={{fontSize:9,color:MT}}>Dibuka 5 hari lalu</span>
                    </div>
                    <h3 style={{margin:"0 0 3px",fontSize:14,fontWeight:800}}>Desain 3D Perumahan Cluster</h3>
                    <div style={{fontSize:9,color:MT}}>Klien: PT Griya Permai · Kontraktor: CV Arsitek Nusantara · Nilai: Rp 120.000.000</div>
                  </div>
                  <Btn v="primary" sz="sm" icon="⚖️" onClick={()=>showN("✅ Mediasi dimulai. Tim dihubungi.")}>Mulai Mediasi</Btn>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:14}}>
                  <div style={{background:ER+"08",border:"1px solid "+ER+"20",borderRadius:8,padding:14}}>
                    <div style={{fontSize:10,fontWeight:700,color:ER,marginBottom:7}}>👤 Klaim Klien (PT Griya Permai)</div>
                    <p style={{margin:0,fontSize:9,color:MT,lineHeight:1.65}}>Desain tidak sesuai brief. Sudah 3x revisi tapi tetap tidak memuaskan. Banyak elemen berbeda dari referensi awal.</p>
                    <div style={{marginTop:9}}><Btn v="ghost" sz="sm">Hubungi Klien</Btn></div>
                  </div>
                  <div style={{background:INF+"08",border:"1px solid "+INF+"20",borderRadius:8,padding:14}}>
                    <div style={{fontSize:10,fontWeight:700,color:INF,marginBottom:7}}>🔨 Klaim Kontraktor (CV Arsitek)</div>
                    <p style={{margin:0,fontSize:9,color:MT,lineHeight:1.65}}>Desain sudah sesuai brief yang disepakati. Klien minta perubahan di luar scope kontrak. Revisi ke-3 sudah melebihi batas.</p>
                    <div style={{marginTop:9}}><Btn v="ghost" sz="sm">Hubungi Kontraktor</Btn></div>
                  </div>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <Btn v="success" sz="sm" icon="🏆" onClick={()=>showN("✅ Diselesaikan: Dana bagi 50/50.")}>Bagi 50/50</Btn>
                  <Btn v="primary" sz="sm" icon="👤" onClick={()=>showN("✅ Klien menang. Dana dikembalikan.")}>Klien Menang</Btn>
                  <Btn v="outline" sz="sm" icon="🔨" onClick={()=>showN("✅ Kontraktor menang. Lanjutkan pekerjaan.")}>Kontraktor Menang</Btn>
                  <Btn v="ghost"   sz="sm" icon="📋">Lihat Kontrak</Btn>
                  <Btn v="danger"  sz="sm" icon="❌" onClick={()=>showN("Kasus ditutup.","er")}>Tutup Kasus</Btn>
                </div>
              </Card>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER}}><h3 style={{margin:0,fontSize:10,fontWeight:700}}>Riwayat Sengketa Selesai</h3></div>
                {[{proj:"Renovasi Rumah Pak Budi",klien:"Ahmad S",kontr:"Rapi Build",nilai:"Rp 85jt",hasil:"Klien Menang",tgl:"15 Nov",dur:"3 hari"},
                  {proj:"Interior Cafe Modern",klien:"Rina W",kontr:"Cipta Karya",nilai:"Rp 220jt",hasil:"Bagi 50/50",tgl:"8 Nov",dur:"7 hari"},
                  {proj:"Plafon Gedung 3L",klien:"CV Maju",kontr:"Prima Konstruksi",nilai:"Rp 45jt",hasil:"Kontraktor Menang",tgl:"2 Nov",dur:"4 hari"},
                ].map((d,i)=>(
                  <div key={i} style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER,display:"flex",justifyContent:"space-between",alignItems:"center",gap:11,flexWrap:"wrap"}}>
                    <div>
                      <div style={{fontSize:10,fontWeight:700,marginBottom:2}}>{d.proj}</div>
                      <div style={{fontSize:8,color:MT}}>{d.klien+" vs "+d.kontr+" · "+d.nilai+" · "+d.tgl}</div>
                    </div>
                    <div style={{display:"flex",gap:9,alignItems:"center"}}>
                      <span style={{fontSize:8,color:MT}}>{"⏱ "+d.dur}</span>
                      <span style={{fontSize:9,fontWeight:600,color:d.hasil.includes("Klien")?OK:d.hasil.includes("Kontraktor")?INF:AC,background:(d.hasil.includes("Klien")?OK:d.hasil.includes("Kontraktor")?INF:AC)+"15",padding:"3px 9px",borderRadius:10}}>{d.hasil}</span>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* BROADCAST */}
          {pg==="broadcast" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Total Terkirim"  value="3"      icon="📢" color={P}   sub="Bln November"/>
                <KpiBox label="Total Reach"     value="17.410" icon="👥" color={AC}/>
                <KpiBox label="Avg Open Rate"   value="61%"    icon="📬" color={OK}/>
                <KpiBox label="Scheduled"       value="1"      icon="📅" color={INF} sub="Desember"/>
              </div>
              <Card style={{padding:22,marginBottom:14}}>
                <h3 style={{margin:"0 0 16px",fontSize:11,fontWeight:700}}>📢 Buat Broadcast Baru</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}>
                  <div style={{gridColumn:"1 / -1"}}>
                    <Field label="Judul Pesan" value={bTitle} onChange={setBTitle} ph="Cth: Promo Double Poin Desember" req/>
                  </div>
                  <SelectField label="Target Penerima" value={bTarget} onChange={setBTarget} req
                    opts={[{v:"all_users",l:"Semua Pengguna (12.329)"},{v:"all_contractors",l:"Semua Kontraktor (2.847)"},{v:"all_clients",l:"Semua Klien (9.482)"},{v:"bronze_silver",l:"Kontraktor Bronze & Silver (2.234)"},{v:"gold_platinum",l:"Kontraktor Gold & Platinum (613)"}]}/>
                  <SelectField label="Saluran" value="" onChange={()=>{}} req
                    opts={[{v:"email",l:"📧 Email"},{v:"push",l:"🔔 Push Notification"},{v:"sms",l:"📱 SMS"},{v:"all",l:"📢 Semua Saluran"}]}/>
                  <div style={{gridColumn:"1 / -1"}}>
                    <TextArea label="Isi Pesan" value={bMsg} onChange={setBMsg} ph="Tulis isi pesan broadcast di sini..." rows={4} req/>
                  </div>
                </div>
                <AlertBox>{"📊 Estimasi reach berdasarkan target yang dipilih. Open rate rata-rata: 65%."}</AlertBox>
                <div style={{display:"flex",gap:8}}>
                  <Btn v="primary" sz="sm" icon="📢" onClick={()=>{setBTitle(""); setBMsg(""); showN("✅ Broadcast berhasil dikirim ke "+bTarget.replace(/_/g," ")+"!");}}>Kirim Sekarang</Btn>
                  <Btn v="outline" sz="sm" icon="📅" onClick={()=>showN("📅 Broadcast dijadwalkan!")}>Jadwalkan</Btn>
                  <Btn v="ghost"   sz="sm" icon="👁️">Preview</Btn>
                </div>
              </Card>
              <Card style={{padding:0,overflow:"hidden"}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER}}><h3 style={{margin:0,fontSize:10,fontWeight:700}}>Riwayat Broadcast</h3></div>
                {BROADCASTS.map((b,i)=>(
                  <div key={i} style={{padding:"12px 14px",borderBottom:"1px solid "+BORDER}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:10}}>
                      <div>
                        <div style={{fontSize:11,fontWeight:700,marginBottom:3}}>{b.title}</div>
                        <div style={{fontSize:9,color:MT}}>{"Target: "+b.target+" · Terkirim: "+b.sent}</div>
                        <div style={{display:"flex",gap:12,marginTop:5,fontSize:9,color:MT}}>
                          <span>{"👥 "+b.reach.toLocaleString()+" penerima"}</span>
                          <span>{"📬 "+b.open+" open rate"}</span>
                        </div>
                      </div>
                      <div style={{display:"flex",gap:7}}>
                        <span style={{fontSize:8,fontWeight:600,color:OK,background:OK+"15",padding:"3px 9px",borderRadius:10}}>✅ Terkirim</span>
                        <Btn v="ghost" sz="sm" icon="🔁" onClick={()=>showN("✅ Broadcast dikirim ulang!")}>Kirim Ulang</Btn>
                      </div>
                    </div>
                    <div style={{marginTop:7}}><ProgressBar pct={parseInt(b.open)} h={3} col={P}/></div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* LAPORAN */}
          {pg==="reports" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:13,marginBottom:14}}>
                {[["📊 Laporan Revenue","Keuangan bulanan & tahunan",OK],["📋 Laporan Proyek","Statistik per kategori & lokasi",P],["🔨 Laporan Kontraktor","Performa, win rate, grade",AC],["👥 Laporan Klien","Retensi, LTV, proyek per klien",INF],["⬡ Laporan Poin","Penjualan, paket populer, tren",GR.gold.col],["⚠️ Laporan Sengketa","Statistik & durasi penyelesaian",WN]].map(([t,d,c])=>(
                  <Card key={t} style={{padding:18}}>
                    <div style={{fontSize:22,marginBottom:9}}>{t.split(" ")[0]}</div>
                    <div style={{fontSize:11,fontWeight:700,marginBottom:5,color:c}}>{t.substring(t.indexOf(" ")+1)}</div>
                    <div style={{fontSize:9,color:MT,lineHeight:1.6,marginBottom:13}}>{d}</div>
                    <div style={{display:"flex",gap:7}}>
                      <Btn v="primary"  sz="sm" icon="📥" onClick={()=>showN("📊 Generating laporan PDF...")}>Download PDF</Btn>
                      <Btn v="outline"  sz="sm" icon="📊" onClick={()=>showN("📊 Export Excel diproses...")}>Excel</Btn>
                    </div>
                  </Card>
                ))}
              </div>
              <Card style={{padding:20}}>
                <h3 style={{margin:"0 0 13px",fontSize:11,fontWeight:700}}>📅 Jadwal Laporan Otomatis</h3>
                {[["Laporan Revenue Harian","Setiap hari 08:00","Email ke admin","Aktif",OK],["Laporan Mingguan","Setiap Senin 07:00","Email ke finance","Aktif",OK],["Laporan Bulanan","Tanggal 1 tiap bulan","Email ke CEO & finance","Aktif",OK],["Alert Sengketa","Real-time","Push + Email ke admin","Aktif",WN],["Laporan Tahunan","1 Januari","Semua stakeholder","Aktif",P]].map(([n,sch,dest,st,c],i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:i<4?"1px solid "+BORDER:"none",flexWrap:"wrap",gap:8}}>
                    <div>
                      <div style={{fontSize:10,fontWeight:700}}>{n}</div>
                      <div style={{fontSize:8,color:MT}}>{sch+" · "+dest}</div>
                    </div>
                    <span style={{fontSize:8,fontWeight:600,color:c,background:c+"15",padding:"2px 8px",borderRadius:10}}>{st}</span>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* MANAJEMEN ADMIN */}
          {pg==="admins" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(148px,1fr))",gap:10,marginBottom:18}}>
                <KpiBox label="Total Admin"    value="3"       icon="🛡️" color={P}/>
                <KpiBox label="Sesi Aktif"     value="7"       icon="💻" color={INF}/>
                <KpiBox label="Login Hari Ini" value="3"       icon="🔐" color={OK}/>
                <KpiBox label="2FA Status"     value="Enabled" icon="🔒" color={OK}/>
              </div>
              <Card style={{padding:0,overflow:"hidden",marginBottom:14}}>
                <div style={{padding:"11px 14px",borderBottom:"1px solid "+BORDER,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <h3 style={{margin:0,fontSize:10,fontWeight:700}}>Daftar Admin</h3>
                  <Btn v="primary" sz="sm" icon="➕" onClick={()=>showN("✅ Undangan admin dikirim!")}>Tambah Admin</Btn>
                </div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:SURF}}>
                      {["Admin","Email","Role","Login Terakhir","Status","Aksi"].map((h)=>(
                        <th key={h} style={{padding:"8px 10px",textAlign:"left",fontSize:7,color:MT,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ADMIN_USERS.map((a)=>(
                      <tr key={a.id} style={{borderBottom:"1px solid "+BORDER}}
                        onMouseEnter={(e)=>{e.currentTarget.style.background=SURF;}}
                        onMouseLeave={(e)=>{e.currentTarget.style.background="transparent";}}>
                        <td style={{padding:"9px 10px"}}>
                          <div style={{display:"flex",gap:8,alignItems:"center"}}>
                            <div style={{width:28,height:28,borderRadius:"50%",background:P+"28",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>🛡️</div>
                            <span style={{fontSize:10,fontWeight:700}}>{a.nm}</span>
                          </div>
                        </td>
                        <td style={{padding:"9px 10px",fontSize:9,color:MT}}>{a.em}</td>
                        <td style={{padding:"9px 10px"}}>
                          <span style={{fontSize:8,fontWeight:600,color:a.role==="super_admin"?P:a.role==="finance"?AC:INF,background:(a.role==="super_admin"?P:a.role==="finance"?AC:INF)+"15",padding:"2px 7px",borderRadius:9}}>
                            {a.role.replace(/_/g," ").toUpperCase()}
                          </span>
                        </td>
                        <td style={{padding:"9px 10px",fontSize:9,color:MT}}>{a.last}</td>
                        <td style={{padding:"9px 10px"}}>
                          <span style={{fontSize:8,fontWeight:600,color:OK,background:OK+"15",padding:"2px 7px",borderRadius:10}}>✓ Aktif</span>
                        </td>
                        <td style={{padding:"9px 10px"}}>
                          <div style={{display:"flex",gap:5}}>
                            <button onClick={()=>showN("🔑 Reset link dikirim ke "+a.em+"!")} style={{background:INF+"14",border:"1px solid "+INF+"28",color:INF,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Reset Pass</button>
                            {a.role!=="super_admin" && <button onClick={()=>showN("Akun "+a.nm+" di-suspend.","er")} style={{background:ER+"14",border:"1px solid "+ER+"28",color:ER,padding:"3px 7px",borderRadius:5,fontSize:8,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>Suspend</button>}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
              <Card style={{padding:20}}>
                <h3 style={{margin:"0 0 13px",fontSize:11,fontWeight:700}}>🔐 Log Aktivitas Admin</h3>
                {[{u:"Super Admin",a:"Verifikasi kontraktor: PT Bangun Jaya",t:"10:24",c:OK},{u:"Finance Admin",a:"Approve pencairan Rp 32jt: CV Arsitek",t:"09:15",c:P},{u:"Ops Admin",a:"Update harga paket Professional",t:"08:40",c:AC},{u:"Super Admin",a:"Broadcast terkirim: Promo Double Poin",t:"Kemarin 16:30",c:INF},{u:"Finance Admin",a:"Export laporan revenue November",t:"Kemarin 14:20",c:MT}].map((log,i)=>(
                  <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 0",borderBottom:i<4?"1px solid "+BORDER:"none"}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:log.c+"18",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11}}>🛡️</div>
                    <div style={{flex:1}}>
                      <span style={{fontSize:9,fontWeight:700,color:log.c}}>{log.u}</span>
                      <span style={{fontSize:9,color:MT}}>{" · "+log.a}</span>
                      <div style={{fontSize:8,color:DM,marginTop:1}}>{log.t}</div>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* PENGATURAN */}
          {pg==="settings" && (
            <div style={{maxWidth:700}}>
              <Card style={{padding:22,marginBottom:13}}>
                <h3 style={{margin:"0 0 14px",fontSize:11,fontWeight:700}}>⚙️ Pengaturan Platform</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                  <Field label="Nama Platform"        value="Renovaction"            onChange={()=>{}}            ph=""/>
                  <Field label="Email Support"        value="support@renovaction.com" onChange={()=>{}}           ph=""/>
                  <Field label="Komisi Proyek (%)"    value={commRate}               onChange={setCommRate}        ph=""/>
                  <Field label="Min. Poin Bid"        value={minPts}                 onChange={setMinPts}          ph=""/>
                  <Field label="Maks Bid per Proyek"  value="15"                     onChange={()=>{}}            ph=""/>
                  <Field label="Periode Escrow (hari)" value={escrowDays}            onChange={setEscrowDays}      ph=""/>
                </div>
                <Btn v="primary" sz="sm" icon="💾" onClick={()=>showN("✅ Pengaturan platform berhasil disimpan!")} style={{marginTop:4}}>
                  Simpan Pengaturan
                </Btn>
              </Card>
              <Card style={{padding:22,marginBottom:13}}>
                <h3 style={{margin:"0 0 14px",fontSize:11,fontWeight:700}}>🛡️ Kebijakan Escrow dan Dispute</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                  <Field label="Escrow Hold (hari)"    value={escrowDays}   onChange={setEscrowDays}   ph=""/>
                  <Field label="Maks Dispute (hari)"   value={disputeDays}  onChange={setDisputeDays}  ph=""/>
                  <Field label="Biaya Dispute (%)"     value="1.5"          onChange={()=>{}}          ph=""/>
                  <Field label="Auto-release (hari)"   value="7"            onChange={()=>{}}          ph=""/>
                </div>
                <AlertBox>{"⚠️ Perubahan berlaku untuk kontrak baru. Kontrak aktif tidak terpengaruh."}</AlertBox>
                <Btn v="primary" sz="sm" icon="💾" onClick={()=>showN("✅ Kebijakan escrow diperbarui!")} style={{marginTop:4}}>
                  Simpan Kebijakan
                </Btn>
              </Card>
              <Card style={{padding:22,marginBottom:13}}>
                <h3 style={{margin:"0 0 14px",fontSize:11,fontWeight:700}}>🔔 Notifikasi Sistem</h3>
                {[
                  ["email_proj",  "Email notifikasi proyek baru ke kontraktor"],
                  ["sms_pay",     "SMS reminder pembayaran milestone"],
                  ["push_bid",    "Push notification penawaran masuk"],
                  ["daily_rep",   "Email laporan revenue harian"],
                  ["dispute_alert","Alert sengketa real-time"],
                  ["weekly_rep",  "Email laporan mingguan ke admin"],
                ].map(([key,label])=>(
                  <div key={key} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid "+BORDER}}>
                    <span style={{fontSize:10}}>{label}</span>
                    <div style={{display:"flex",gap:9,alignItems:"center"}}>
                      <span style={{fontSize:9,color:notifToggles[key]?OK:MT,fontWeight:600}}>{notifToggles[key]?"Aktif":"Non-aktif"}</span>
                      <div onClick={()=>setNotifToggles(prev=>({...prev,[key]:!prev[key]}))}
                        style={{width:36,height:18,borderRadius:9,background:notifToggles[key]?OK:BORDER,position:"relative",cursor:"pointer",transition:"background 0.2s",flexShrink:0}}>
                        <div style={{width:14,height:14,borderRadius:"50%",background:"#fff",position:"absolute",top:2,left:notifToggles[key]?20:2,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.3)"}}/>
                      </div>
                    </div>
                  </div>
                ))}
              </Card>
              <Card style={{padding:22}}>
                <h3 style={{margin:"0 0 14px",fontSize:11,fontWeight:700}}>🔐 Keamanan dan Akses</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:13}}>
                  {[["Total Admin","3 Pengguna",P],["Sesi Aktif","7 sesi",INF],["Login Gagal 24j","0",OK],["2FA Status","Enabled",OK]].map(([l,v,c])=>(
                    <div key={l} style={{background:SURF,borderRadius:8,padding:"11px 13px",display:"flex",justifyContent:"space-between"}}>
                      <span style={{fontSize:9,color:MT}}>{l}</span>
                      <span style={{fontSize:10,fontWeight:700,color:c}}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8}}>
                  <Btn v="outline" sz="sm" icon="👥" onClick={()=>setPg("admins")}>Kelola Admin</Btn>
                  <Btn v="ghost"   sz="sm" icon="📋">Log Aktivitas</Btn>
                  <Btn v="danger"  sz="sm" icon="🔄" onClick={()=>showN("✅ Semua sesi berhasil direset!")}>Reset Semua Sesi</Btn>
                </div>
              </Card>
            </div>
          )}

        </div>
      </div>

      {/* Broadcast Quick Modal */}
      <Modal open={broadcastOpen} onClose={()=>setBroadcastOpen(false)} title="📢 Kirim Broadcast Cepat" width={500}>
        <Field label="Judul" value={bTitle} onChange={setBTitle} ph="Judul pesan broadcast" req/>
        <SelectField label="Target" value={bTarget} onChange={setBTarget} req
          opts={[{v:"all_contractors",l:"Semua Kontraktor (2.847)"},{v:"all_clients",l:"Semua Klien (9.482)"},{v:"all_users",l:"Semua Pengguna (12.329)"},{v:"bronze_silver",l:"Bronze & Silver (2.234)"}]}/>
        <TextArea label="Isi Pesan" value={bMsg} onChange={setBMsg} ph="Tulis pesan broadcast..." rows={4} req/>
        <AlertBox>{"📊 Estimasi reach berdasarkan target yang dipilih."}</AlertBox>
        <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
          <Btn v="ghost" onClick={()=>setBroadcastOpen(false)}>Batal</Btn>
          <Btn v="primary" icon="📢" onClick={()=>{setBroadcastOpen(false); setBTitle(""); setBMsg(""); showN("✅ Broadcast berhasil dikirim!");}}>Kirim Sekarang</Btn>
        </div>
      </Modal>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────
export default function App() {
  const [page, setPage]         = useState("landing");
  const [authMode, setAuthMode] = useState("login");
  const [defRole, setDefRole]   = useState("client");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800;900&display=swap";
    link.rel  = "stylesheet";
    document.head.appendChild(link);
    document.title = "Renovaction — Platform Jasa Konstruksi";
  }, []);

  const goLogin = (role) => {
    if (role === "client")      setPage("client");
    else if (role === "contractor") setPage("contractor");
    else if (role === "admin")  setPage("admin");
  };

  if (page === "landing") return (
    <Landing
      onLogin={(r)  => { setAuthMode("login");    setDefRole(r||"client"); setPage("auth"); }}
      onRegister={() => { setAuthMode("register"); setDefRole("client");   setPage("auth"); }}
    />
  );
  if (page === "auth") return (
    <AuthPage
      mode={authMode}
      defRole={defRole}
      onSuccess={goLogin}
      onToggle={() => setAuthMode((m) => m === "login" ? "register" : "login")}
      onBack={() => setPage("landing")}
    />
  );
  if (page === "client")     return <ClientDash     onLogout={() => setPage("landing")} />;
  if (page === "contractor") return <ContractorDash onLogout={() => setPage("landing")} />;
  if (page === "admin")      return <AdminDash      onLogout={() => setPage("landing")} />;
  return null;
}
