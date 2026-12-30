import React, { useRef } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import profile from './profil.webp'
import scan from './galeri/unjaya.pdf'

const images = import.meta.glob('./galeri/*.png', { eager: true, import: 'default' })
const groups = [
  { name: 'Sertifikat', items: [
    ["itb.png", "ITB · Bronze 2026", "Sertifikat Bronze dari ITB, tanggal 3 Februari 2026", "", "Buka sertifikat ukuran penuh"],
    ["bssn.png", "BSSN VVIP Program 2025", "Sertifikat apresiasi BSSN, tanggal 12 November 2025", "", "Buka sertifikat ukuran penuh"],
    ["tulungagung.png", "Kabupaten Tulungagung · 2024", "Sertifikat apresiasi Pemerintah Kabupaten Tulungagung atas laporan kerentanan", "", "Buka sertifikat ukuran penuh"],
    ["unjaya.png", "Unjaya · 2024", "Sertifikat Unjaya atas temuan dan laporan kerentanan subdomain", "", "Buka sertifikat ukuran penuh"],
  ] },
  { name: 'Bounty', items: [
    ["dashverse.png", "Dashverse Bug Bounty", "Email Dashverse yang mengonfirmasi pembayaran bounty sebesar 50 USD kepada Sylncereyes", "https://dashverse.ai/bug-bounty", "Buka halaman resmi Dashverse Bug Bounty"],
    ["astrill.png", "Astrill Bug Bounty", "Email Astrill Bug Bounty yang mengonfirmasi pengiriman pembayaran", "https://www.astrill.com/bug-bounty", "Buka halaman resmi Astrill Bug Bounty"],
    ["codepolitan.png", "CodePolitan Hall of Fame", "Entri AnonCyberTeam dengan label Low di Hall of Fame CodePolitan", "https://www.codepolitan.com/p/hall-of-fame", "Buka halaman resmi CodePolitan"],
  ] },
  { name: 'Laporan keamanan', items: [
    ["teknokrat.png", "CSIRT Teknokrat · Hall of Fame", "Email CSIRT Teknokrat tanggal 8 April 2025 yang mengonfirmasi penghargaan Hall of Fame atas laporan keamanan", "https://csirt.teknokrat.ac.id/our-heroes/", "Buka Hall of Fame CSIRT Teknokrat"],
    ["anteraja.png", "Anteraja · Duplikat", "Email Anteraja yang menyatakan laporan Reflected XSS sudah pernah disampaikan peneliti lain", "https://anteraja.id/id/privacy-policies", "Buka kebijakan privasi Anteraja"],
    ["gifty.png", "Gifty · Duplikat", "Email Gifty yang menyatakan laporan duplikat, akses tidak terkonfirmasi di produksi, dan laporan tidak memenuhi syarat bounty", "https://gifty.nl/en/security/vulnerability-reward-program", "Buka program pelaporan kerentanan Gifty"],
  ] },
  { name: 'Sertifikat pelatihan', items: [
    ["ehe.png", "EC-Council · Ethical Hacking Essentials", "Sertifikat Ethical Hacking Essentials dari EC-Council", "", "Buka sertifikat ukuran penuh"],
    ["top-5-tools.png", "EC-Council · Top 5 Tools & Tricks for Ethical Hacking & Bug Bounties", "Sertifikat Top 5 Tools & Tricks for Ethical Hacking & Bug Bounties dari EC-Council", "", "Buka sertifikat ukuran penuh"],
    ["jr-pentest.png", "TryHackMe · Jr Penetration Tester", "Sertifikat penyelesaian Jr Penetration Tester Learning Path dari TryHackMe", "", "Buka sertifikat ukuran penuh"],
    ["web-fundamentals.png", "TryHackMe · Web Fundamentals", "Sertifikat penyelesaian Web Fundamentals Learning Path dari TryHackMe", "", "Buka sertifikat ukuran penuh"],
    ["it-security.png", "WIMI-SEC · Fundamental IT Security", "Sertifikat pelatihan Fundamental IT Security dari WIMI-SEC", "", "Buka sertifikat ukuran penuh"],
    ["gps-tracking.png", "WIMI-SEC · GPS Tracking Tools", "Sertifikat pelatihan GPS Tracking Tools dari WIMI-SEC", "", "Buka sertifikat ukuran penuh"],
  ] },
]

function GalleryItem({ item, category, description, record }) {
  const [file, title, alt, url, label] = item
  const image = images[`./galeri/${file}`]
  const dialog = useRef(null)
  return (
    <>
      <div className={category ? "card" : "thumbnail"}>
        <button aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
          {category && <small>{category}</small>}
          <strong>{title}</strong>
          {category ? <>
            <p>{description}</p>
            <code>{record}</code>
          </> : <img src={image} loading="lazy" alt="" />}
          {category && <span>Lihat bukti ↗</span>}
        </button>
      </div>
      <dialog ref={dialog} aria-label={title} onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close()
      }}>
        <button aria-label="Tutup" onClick={() => dialog.current.close()}>×</button>
        <a href={url || image}>
          <img src={image} loading="lazy" alt={alt} />
          {label}
        </a>
        {file === 'unjaya.png' && <a href={scan}>Buka hasil pindai PDF</a>}
      </dialog>
    </>
  )
}

function Gallery() {
  return (
    <>
      <div className="featured">
        <GalleryItem item={groups[0].items[0]} category="Sertifikat"
          description="ITB memberi penghargaan atas laporan kerentanan di sistem informasi kampus."
          record={'Instansi : ITB\nKategori : Bronze\nTanggal  : 03 Feb 2026'} />
        <GalleryItem item={groups[1].items[0]} category="Bug bounty"
          description="Dashverse mengonfirmasi pembayaran bounty untuk laporan keamanan saya."
          record={'Program  : Dashverse\nBounty   : USD 50\nBukti    : Email pembayaran'} />
        <GalleryItem item={groups[2].items[0]} category="Laporan keamanan"
          description="CSIRT Universitas Teknokrat Indonesia mencantumkan laporan saya di Hall of Fame."
          record={'Tim      : CSIRT Teknokrat\nApresiasi: Hall of Fame\nTanggal  : 08 Apr 2025'} />
      </div>
      <details>
        <summary>Semua dokumentasi (16)</summary>
        {groups.map(({ name, items }) => (
          <div key={name} className="work">
            <h3>{name}</h3>
            {items.map(item => <GalleryItem key={item[0]} item={item} />)}
          </div>
        ))}
      </details>
    </>
  )
}

function Portfolio() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#beranda"><span>[~]$</span> sylncereyes</a>
          <small className="status">● Bug hunter</small>
          <nav aria-label="Navigasi utama">
            <a href="#beranda">Profil</a>
            <a href="#galeri">Galeri</a>
            <a href="#pengalaman">Pengalaman</a>
            <a href="#fokus">Fokus</a>
            <a href="#kontak">Kontak</a>
          </nav>
        </div>
      </header>
      <main className="wrap">
        <section className="intro">
          <div>
            <p className="role">Security Researcher / VAPT Engineer</p>
            <h1>Muhammad<br />Ramdhani Sopyan</h1>
            <p>Saya bug bounty hunter dari Indonesia. Saya menguji keamanan web dan API, terutama untuk memastikan pengguna tidak bisa mengakses data milik akun lain.</p>
            <div className="tags"><span>Web Security</span><span>API Security</span><span>BOLA</span><span>VAPT</span></div>
            <div className="actions">
              <a href="#galeri">Lihat galeri ↓</a>
              <a href="https://hackerone.com/sylncereyes">HackerOne</a>
              <a href="https://github.com/sylncereyes">GitHub</a>
            </div>
          </div>
          <figure>
            <figcaption>● Profil // @sylncereyes</figcaption>
            <img className="portrait" src={profile} width="800" height="800" alt="Foto Muhammad Ramdhani Sopyan" />
            <small>Web &amp; API Security</small>
          </figure>
        </section>
        <section id="galeri">
          <h2><span>02.</span> Penghargaan &amp; bug bounty</h2>
          <Gallery />
        </section>
        <section className="columns">
          <div id="pengalaman">
          <h2><span>03.</span> Pengalaman</h2>
          <article>
            <small>Saat ini</small>
            <div><h3>Bug bounty hunter</h3>
            <p>Saya mengikuti program di HackerOne, HackenProof, dan OOOSec.</p></div>
          </article>
          <article>
            <small>Sebelumnya</small>
            <div><h3>VAPT Engineer</h3>
            <p>Saya memeriksa hasil pemindaian, menguji dampak temuan, dan menulis langkah perbaikan untuk tim pengembang.</p></div>
          </article>
          </div>
          <div id="fokus">
            <h2><span>04.</span> Fokus pengujian</h2>
            <div className="tags">API <span>BOLA</span><span>Otorisasi objek</span></div>
            <div className="tags">Web <span>Validasi input</span><span>Injeksi</span></div>
            <div className="tags">Pelatihan <span>EC-Council</span><span>TryHackMe</span></div>
          </div>
        </section>
      </main>
      <footer id="kontak">
        <div className="wrap">
          <p>Hubungi saya lewat <a href="https://www.linkedin.com/in/mrsopyan">LinkedIn</a>.</p>
          <div className="bottom">
            <small>© 2026 Muhammad Ramdhani Sopyan</small>
            <nav aria-label="Profil dan navigasi footer">
              <a href="https://github.com/sylncereyes">GitHub</a>
              <a href="https://hackerone.com/sylncereyes">HackerOne</a>
              <a href="#beranda">Ke atas ↑</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<Portfolio />)
