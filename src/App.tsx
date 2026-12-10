import { useEffect, useState, type ReactNode } from "react";

type Screen =
  | "home"
  | "create"
  | "invite"
  | "pay"
  | "instructions"
  | "success"
  | "dues"
  | "expense"
  | "approval"
  | "approved"
  | "report";

type IconName =
  | "home"
  | "receipt"
  | "check"
  | "chart"
  | "back"
  | "bell"
  | "chevron"
  | "wallet"
  | "arrowUp"
  | "arrowDown"
  | "copy"
  | "upload"
  | "share"
  | "plus"
  | "building"
  | "clock"
  | "users";

function Icon({ name, size = 20, className = "" }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    back: <><path d="m15 18-6-6 6-6" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    wallet: <><path d="M3 6h16a2 2 0 0 1 2 2v11H3V6Z" /><path d="M3 6V4h14v2M16 12h5" /></>,
    arrowUp: <><path d="m18 15-6-6-6 6" /><path d="M12 9v10" /></>,
    arrowDown: <><path d="m6 9 6 6 6-6" /><path d="M12 5v10" /></>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></>,
    upload: <><path d="M12 16V4m0 0L7 9m5-5 5 5" /><path d="M5 14v6h14v-6" /></>,
    share: <><circle cx="18" cy="5" r="2" /><circle cx="6" cy="12" r="2" /><circle cx="18" cy="19" r="2" /><path d="m8 11 8-5M8 13l8 5" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    building: <><path d="M4 21h16M6 21V7l6-4 6 4v14" /><path d="M9 10h1m4 0h1M9 14h1m4 0h1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  };
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

function Button({ children, variant = "primary", onClick, disabled = false, icon }: { children: ReactNode; variant?: "primary" | "secondary" | "danger"; onClick?: () => void; disabled?: boolean; icon?: IconName }) {
  return <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>{icon && <Icon name={icon} size={18} />}{children}</button>;
}

function Card({ children, className = "", onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return <div className={`card ${onClick ? "card-clickable" : ""} ${className}`} onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}>{children}</div>;
}

function Chip({ status }: { status: "Lunas" | "Menunggu" | "Terlambat" | "Disetujui" | "Pengaju" }) {
  const key = status.toLowerCase();
  return <span className={`chip chip-${key}`}>{status}</span>;
}

function Progress({ value, max }: { value: number; max: number }) {
  return <div className="progress"><span style={{ width: `${(value / max) * 100}%` }} /></div>;
}

const navItems: { label: string; icon: IconName; screen: Screen }[] = [
  { label: "Beranda", icon: "home", screen: "home" },
  { label: "Tagihan", icon: "receipt", screen: "dues" },
  { label: "Persetujuan", icon: "check", screen: "approval" },
  { label: "Laporan", icon: "chart", screen: "report" },
];

function BottomNav({ active, go }: { active: string; go: (s: Screen) => void }) {
  return <nav className="bottom-nav">{navItems.map((item) => <button key={item.label} className={active === item.label.toLowerCase() ? "active" : ""} onClick={() => go(item.screen)}><Icon name={item.icon} size={21} /><span>{item.label}</span></button>)}</nav>;
}

function Header({ title, subtitle, back, action }: { title: string; subtitle?: string; back?: () => void; action?: ReactNode }) {
  return <header className="page-header">
    <div className="header-row">
      {back ? <button className="icon-button light" onClick={back} aria-label="Kembali"><Icon name="back" /></button> : <div className="mini-mark">KB</div>}
      <div className="header-title"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      {action || <span className="header-spacer" />}
    </div>
  </header>;
}

function Field({ label, placeholder, prefix, type = "text" }: { label: string; placeholder: string; prefix?: string; type?: string }) {
  return <label className="field"><span>{label}</span><div className="input-wrap">{prefix && <b>{prefix}</b>}<input type={type} placeholder={placeholder} /></div></label>;
}

function Home({ go }: { go: (s: Screen) => void }) {
  const [menu, setMenu] = useState(false);
  const transactions = [
    { icon: "arrowDown" as IconName, label: "Iuran Rani", meta: "Hari ini · BCA", amount: "+Rp 25.000", positive: true },
    { icon: "arrowDown" as IconName, label: "Iuran Dimas", meta: "Hari ini · QRIS", amount: "+Rp 25.000", positive: true },
    { icon: "arrowUp" as IconName, label: "Konsumsi rapat", meta: "Kemarin · BI-FAST", amount: "-Rp 850.000", positive: false },
  ];
  return <>
    <header className="home-header">
      <div className="brand-row"><span className="logo">KasBareng</span><button className="notification" aria-label="Notifikasi"><Icon name="bell" size={19} /><i /></button></div>
      <button className="kas-switcher" onClick={() => setMenu(!menu)}><span className="org-icon"><Icon name="users" size={18} /></span><span><small>Kas aktif</small><strong>HIMA TI - Kas Bersama</strong></span><Icon name="chevron" size={18} className={menu ? "rotate" : ""} /></button>
      {menu && <div className="kas-menu"><button onClick={() => go("create")}><Icon name="plus" size={18} /> Buat kas baru</button></div>}
    </header>
    <main className="content home-content">
      <Card className="balance-card">
        <div className="balance-top"><span>Total saldo</span><span className="live-dot">Aktif</span></div>
        <div className="balance">Rp 12.450.000</div>
        <div className="bank-source">BCA · Mandiri · BRI · BNI · QRIS</div>
        <div className="balance-actions"><button onClick={() => go("dues")}><span><Icon name="receipt" /></span>Tagih</button><button onClick={() => go("expense")}><span><Icon name="arrowUp" /></span>Ajukan Keluar</button></div>
      </Card>
      <button className="pending-banner" onClick={() => go("approval")}><span className="pending-icon"><Icon name="clock" size={18} /></span><span><b>Menunggu persetujuan (1)</b><small>Pengeluaran perlu ditinjau</small></span><Icon name="chevron" size={18} /></button>
      <section className="section-block">
        <div className="section-heading"><div><p className="eyebrow">IURAN BULAN INI</p><h2>Oktober 2026</h2></div><button onClick={() => go("dues")}>Lihat detail</button></div>
        <Card className="dues-card" onClick={() => go("pay")}>
          <div className="dues-row"><span><b>38 dari 45</b><small>anggota sudah lunas</small></span><strong>84%</strong></div>
          <Progress value={38} max={45} />
          <div className="dues-footer"><span>Jatuh tempo 25 Okt</span><span>Bayar iuran <Icon name="chevron" size={15} /></span></div>
        </Card>
      </section>
      <section className="section-block">
        <div className="section-heading"><h2>Transaksi terbaru</h2><button onClick={() => go("report")}>Lihat semua</button></div>
        <Card className="transaction-card">{transactions.map((tx) => <div className="transaction" key={tx.label}><span className={`tx-icon ${tx.positive ? "in" : "out"}`}><Icon name={tx.icon} size={17} /></span><span className="tx-copy"><b>{tx.label}</b><small>{tx.meta}</small></span><strong className={tx.positive ? "money-in" : ""}>{tx.amount}</strong></div>)}</Card>
      </section>
    </main>
  </>;
}

function CreateKas({ go }: { go: (s: Screen) => void }) {
  const types = ["Ormawa", "Kos", "RT/RW", "Panitia", "Arisan"];
  const [selected, setSelected] = useState("Ormawa");
  return <><Header title="Buat Kas Baru" subtitle="Mulai kelola kas bersama" back={() => go("home")} /><main className="content">
    <div className="form-intro"><span className="step">1 dari 2</span><h2>Informasi kas</h2><p>Isi detail dasar kas yang akan dikelola bersama.</p></div>
    <Field label="Nama kas" placeholder="HIMA TI - Kas Bersama" />
    <div className="field"><span>Jenis kas</span><div className="type-grid">{types.map((type) => <button key={type} className={selected === type ? "selected" : ""} onClick={() => setSelected(type)}>{type}</button>)}</div></div>
    <Field label="Nominal iuran" placeholder="25.000" prefix="Rp" />
    <Field label="Tanggal jatuh tempo setiap bulan" placeholder="Tanggal 25" />
    <div className="info-note">Pengaturan iuran dapat diubah kapan saja oleh pengurus.</div>
    <Button onClick={() => go("invite")}>Buat Kas</Button>
  </main></>;
}

function Invite({ go }: { go: (s: Screen) => void }) {
  const members = [["RA", "Rani Anggraini", "Bendahara"], ["DP", "Dimas Pratama", "Anggota"], ["NS", "Nadia Salsabila", "Anggota"]];
  return <><Header title="Undang Anggota" subtitle="HIMA TI - Kas Bersama" back={() => go("create")} /><main className="content">
    <div className="form-intro"><span className="step">2 dari 2</span><h2>Ajak anggota bergabung</h2><p>Bagikan tautan atau kode undangan berikut.</p></div>
    <Card className="invite-card"><span className="invite-label">TAUTAN UNDANGAN</span><div className="invite-link"><b>kasbareng.id/gabung/HIMATI26</b><button aria-label="Salin tautan"><Icon name="copy" size={18} /></button></div><div className="or"><span />atau gunakan kode<span /></div><strong className="invite-code">HIMA-TI26</strong><Button variant="secondary" icon="share">Bagikan Undangan</Button></Card>
    <div className="section-heading invite-heading"><h2>Terundang <span>3</span></h2><span className="muted">Maks. 50 anggota</span></div>
    <Card className="member-list">{members.map((m, i) => <div className="member" key={m[1]}><span className={`avatar av-${i}`}>{m[0]}</span><span><b>{m[1]}</b><small>{m[2]}</small></span><span className="joined">Bergabung</span></div>)}</Card>
    <Button onClick={() => go("home")}>Lanjut ke Beranda</Button>
  </main></>;
}

function Pay({ go }: { go: (s: Screen) => void }) {
  const methods = [{ name: "BCA Virtual Account", short: "BCA", color: "#1266ad" }, { name: "Mandiri Virtual Account", short: "MDR", color: "#e6a900" }, { name: "BRI Virtual Account", short: "BRI", color: "#1261a6" }, { name: "BNI Virtual Account", short: "BNI", color: "#e96920" }, { name: "QRIS", short: "QR", color: "#222" }];
  const [selected, setSelected] = useState("BCA Virtual Account");
  return <><Header title="Bayar Iuran" subtitle="Oktober 2026" back={() => go("home")} /><main className="content">
    <Card className="bill-summary"><div><span>Iuran Oktober</span><b>Rp 25.000</b></div><div><span>Biaya layanan</span><b>Rp 1.500</b></div><hr /><div className="total"><span>Total pembayaran</span><strong>Rp 26.500</strong></div></Card>
    <div className="section-title"><h2>Bayar dari bank mana saja</h2><p>Pilih metode pembayaran yang Anda inginkan.</p></div>
    <Card className="payment-list">{methods.map((method) => <button className={selected === method.name ? "selected" : ""} key={method.name} onClick={() => setSelected(method.name)}><span className="bank-logo" style={{ color: method.color }}>{method.short}</span><span><b>{method.name}</b><small>Konfirmasi otomatis</small></span><i /></button>)}</Card>
    <Button onClick={() => go("instructions")}>Bayar Sekarang</Button>
    <p className="secure-note"><Icon name="check" size={15} /> Konfirmasi otomatis setelah bayar</p>
  </main></>;
}

function Instructions({ go }: { go: (s: Screen) => void }) {
  const [seconds, setSeconds] = useState(14 * 60 + 52);
  const [copied, setCopied] = useState(false);
  useEffect(() => { const timer = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000); return () => window.clearInterval(timer); }, []);
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return <><Header title="Instruksi Pembayaran" subtitle="BCA Virtual Account" back={() => go("pay")} /><main className="content">
    <div className="timer-box"><Icon name="clock" size={18} /><span>Selesaikan pembayaran dalam</span><strong>{mins}:{secs}</strong></div>
    <Card className="va-card"><span className="bank-logo big" style={{ color: "#1266ad" }}>BCA</span><p>Nomor Virtual Account</p><div className="va-number"><strong>8801 0821 4567 900</strong><button onClick={() => { navigator.clipboard?.writeText("880108214567900"); setCopied(true); }}><Icon name="copy" size={18} />{copied ? "Tersalin" : "Salin"}</button></div><hr /><div className="va-total"><span>Total pembayaran</span><strong>Rp 26.500</strong></div></Card>
    <Card className="steps-card"><h2>Cara membayar</h2>{["Buka aplikasi m-BCA dan pilih m-Transfer.", "Pilih BCA Virtual Account.", "Masukkan nomor VA di atas.", "Pastikan nominal sesuai, lalu konfirmasi."].map((step, i) => <div className="instruction-step" key={step}><span>{i + 1}</span><p>{step}</p></div>)}</Card>
    <div className="auto-confirm"><Icon name="check" size={18} /><span><b>Tidak perlu kirim bukti</b><small>Pembayaran akan terkonfirmasi otomatis.</small></span></div>
    <Button onClick={() => go("success")}>Saya Sudah Bayar</Button>
  </main></>;
}

function Success({ go }: { go: (s: Screen) => void }) {
  return <><Header title="Pembayaran" /><main className="content success-screen">
    <div className="success-icon"><Icon name="check" size={38} /></div><h2>Pembayaran berhasil</h2><p>Iuran Oktober Anda sudah tercatat lunas.</p>
    <Card className="success-receipt"><div><span>Jumlah</span><b>Rp 26.500</b></div><div><span>Metode</span><b>BCA Virtual Account</b></div><div><span>Waktu</span><b>24 Okt 2026, 10.42</b></div><hr /><div><span>Status</span><Chip status="Lunas" /></div></Card>
    <Button onClick={() => go("home")}>Kembali ke Beranda</Button>
  </main></>;
}

function Dues({ go, showToast }: { go: (s: Screen) => void; showToast: () => void }) {
  const members: { name: string; initials: string; status: "Lunas" | "Menunggu" | "Terlambat"; meta: string }[] = [
    { name: "Rani Anggraini", initials: "RA", status: "Lunas", meta: "BCA · 20 Okt" },
    { name: "Dimas Pratama", initials: "DP", status: "Lunas", meta: "QRIS · 21 Okt" },
    { name: "Nadia Salsabila", initials: "NS", status: "Menunggu", meta: "Belum dibayar" },
    { name: "Fajar Ramadhan", initials: "FR", status: "Terlambat", meta: "Jatuh tempo 25 Okt" },
    { name: "Siti Aulia", initials: "SA", status: "Menunggu", meta: "Belum dibayar" },
  ];
  return <><Header title="Status Iuran" subtitle="Oktober 2026" back={() => go("home")} /><main className="content">
    <div className="stats-grid"><div><strong>38</strong><span className="green">Lunas</span></div><div><strong>4</strong><span className="amber">Menunggu</span></div><div><strong>3</strong><span className="red">Terlambat</span></div></div>
    <Card className="collection-card"><div><span>Terkumpul</span><strong>Rp 950.000 <small>dari Rp 1.125.000</small></strong></div><Progress value={38} max={45} /></Card>
    <div className="section-heading"><h2>Daftar anggota</h2><span className="muted">45 anggota</span></div>
    <Card className="member-list dues-members">{members.map((m, i) => <div className="member" key={m.name}><span className={`avatar av-${i % 3}`}>{m.initials}</span><span><b>{m.name}</b><small>{m.meta}</small></span><Chip status={m.status} /></div>)}</Card>
    <p className="reminder-note"><Icon name="clock" size={16} /> Pengingat otomatis H-3, H, dan H+2</p>
    <Button onClick={showToast} icon="bell">Kirim Pengingat (7)</Button>
  </main></>;
}

function Expense({ go }: { go: (s: Screen) => void }) {
  const [uploaded, setUploaded] = useState(false);
  return <><Header title="Ajukan Pengeluaran" subtitle="HIMA TI - Kas Bersama" back={() => go("home")} /><main className="content">
    <div className="form-intro compact"><h2>Detail pengeluaran</h2><p>Pengajuan akan ditinjau oleh pengurus.</p></div>
    <Field label="Nominal" placeholder="850.000" prefix="Rp" />
    <Field label="Tujuan pengeluaran" placeholder="Konsumsi rapat kerja" />
    <label className="field"><span>Rekening tujuan</span><select defaultValue=""><option value="" disabled>Pilih bank dan masukkan rekening</option><option>BRI · 6421 00 4821 · Katering Sari</option><option>BCA · Rekening bank lain</option></select></label>
    <label className="field"><span>Kategori</span><select defaultValue="Konsumsi"><option>Konsumsi</option><option>ATK</option><option>Transport</option><option>Lainnya</option></select></label>
    <div className="field"><span>Struk atau bukti</span><button className={`upload-box ${uploaded ? "uploaded" : ""}`} onClick={() => setUploaded(true)}>{uploaded ? <><span className="upload-success"><Icon name="check" /></span><span><b>struk-katering.jpg</b><small>1,2 MB · Siap diunggah</small></span></> : <><Icon name="upload" /><span><b>Unggah struk</b><small>JPG, PNG, atau PDF · Maks. 5 MB</small></span></>}</button></div>
    <Button onClick={() => go("approval")}>Ajukan Pengeluaran</Button>
  </main></>;
}

function Approval({ go, approved = false }: { go: (s: Screen) => void; approved?: boolean }) {
  return <><Header title={approved ? "Pengeluaran Disetujui" : "Persetujuan"} subtitle="Pengajuan #KB-1026-018" back={() => go("home")} /><main className="content">
    {approved ? <div className="approved-banner"><span><Icon name="check" /></span><div><b>Disetujui 2/2</b><p>Dana dikirim via BI-FAST</p></div></div> : <div className="rule-banner"><Icon name="users" size={18} /><span><b>Perlu 2 dari 3 pengurus</b><small>Pengeluaran di atas Rp 500.000</small></span></div>}
    <Card className="approval-card"><span className="category-pill">Konsumsi</span><p>Konsumsi rapat kerja</p><strong>Rp 850.000</strong><hr /><div className="destination"><span className="bank-logo" style={{ color: "#1261a6" }}>BRI</span><span><small>Dikirim ke</small><b>•••• 4821 · Katering Sari</b></span></div></Card>
    <div className="section-heading"><h2>Status persetujuan</h2><span className="muted">{approved ? "Selesai" : "1 dari 2"}</span></div>
    <Card className="member-list approvers">
      <div className="member"><span className="avatar av-0">AR</span><span><b>Ardi Rahman</b><small>Ketua</small></span><Chip status="Disetujui" /></div>
      <div className="member"><span className="avatar av-1">RA</span><span><b>Rani Anggraini</b><small>Bendahara · Pengaju</small></span><Chip status="Pengaju" /></div>
      <div className="member"><span className="avatar av-2">NS</span><span><b>Nadia Salsabila</b><small>Sekretaris</small></span>{approved ? <Chip status="Disetujui" /> : <Chip status="Menunggu" />}</div>
    </Card>
    <div className="section-heading"><h2>Struk terlampir</h2></div>
    <button className="receipt-preview"><div className="receipt-paper"><span>SR</span><i /><i /><i /></div><span><b>struk-katering.jpg</b><small>1,2 MB · Ketuk untuk lihat</small></span><Icon name="chevron" size={18} /></button>
    {approved ? <Button onClick={() => go("home")}>Kembali ke Beranda</Button> : <div className="dual-buttons"><Button variant="danger">Tolak</Button><Button onClick={() => go("approved")}>Setujui</Button></div>}
  </main></>;
}

function Report({ go }: { go: (s: Screen) => void }) {
  const bars = [400, 900, 650, 500];
  const cats = [{ name: "Konsumsi", amount: "Rp 850.000", pct: 64, color: "#0F766E" }, { name: "ATK", amount: "Rp 270.000", pct: 21, color: "#5EA59D" }, { name: "Transport", amount: "Rp 200.000", pct: 15, color: "#A9D5CC" }];
  return <><Header title="Laporan Kas" subtitle="Oktober 2026" back={() => go("home")} /><main className="content">
    <div className="month-selector"><button><Icon name="back" size={17} /></button><b>Oktober 2026</b><button><Icon name="chevron" size={17} /></button></div>
    <div className="report-stats"><Card><span className="report-icon income"><Icon name="arrowDown" /></span><small>Pemasukan</small><strong>Rp 2.450.000</strong><span className="up">+12% dari Sep</span></Card><Card><span className="report-icon expense"><Icon name="arrowUp" /></span><small>Pengeluaran</small><strong>Rp 1.320.000</strong><span>54% pemasukan</span></Card></div>
    <Card className="chart-card"><div className="chart-heading"><span><h2>Pemasukan</h2><p>Per minggu · dalam ribu</p></span><strong>Rp 2,45 jt</strong></div><div className="bar-chart">{bars.map((bar, i) => <div className="bar-col" key={bar}><span className="bar-value">{bar}</span><i style={{ height: `${(bar / 900) * 112}px` }} /><small>M{i + 1}</small></div>)}</div></Card>
    <Card className="category-card"><h2>Pengeluaran per kategori</h2><div className="stacked-bar">{cats.map((cat) => <i key={cat.name} style={{ width: `${cat.pct}%`, background: cat.color }} />)}</div>{cats.map((cat) => <div className="category-row" key={cat.name}><span><i style={{ background: cat.color }} />{cat.name}</span><b>{cat.amount}</b><small>{cat.pct}%</small></div>)}</Card>
    <Button variant="secondary" icon="share">Bagikan PDF ke Anggota</Button>
  </main></>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [transitionKey, setTransitionKey] = useState(0);
  const [toast, setToast] = useState(false);
  const go = (next: Screen) => { setScreen(next); setTransitionKey((k) => k + 1); };
  const showToast = () => { setToast(true); window.setTimeout(() => setToast(false), 2600); };
  const active = screen === "report" ? "laporan" : screen === "approval" || screen === "approved" ? "persetujuan" : screen === "dues" || screen === "pay" || screen === "instructions" || screen === "success" ? "tagihan" : "beranda";
  let page: ReactNode;
  switch (screen) {
    case "create": page = <CreateKas go={go} />; break;
    case "invite": page = <Invite go={go} />; break;
    case "pay": page = <Pay go={go} />; break;
    case "instructions": page = <Instructions go={go} />; break;
    case "success": page = <Success go={go} />; break;
    case "dues": page = <Dues go={go} showToast={showToast} />; break;
    case "expense": page = <Expense go={go} />; break;
    case "approval": page = <Approval go={go} />; break;
    case "approved": page = <Approval go={go} approved />; break;
    case "report": page = <Report go={go} />; break;
    default: page = <Home go={go} />;
  }
  return <div className="app-shell">
    <div className="phone">
      <div className="screen" key={transitionKey}>{page}</div>
      <BottomNav active={active} go={go} />
      {toast && <div className="toast"><span><Icon name="check" size={17} /></span>Pengingat terkirim</div>}
    </div>
  </div>;
}
