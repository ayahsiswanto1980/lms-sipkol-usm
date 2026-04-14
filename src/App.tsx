/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, CheckCircle2, Terminal, Store, FileText, Info, Wrench, ExternalLink, Code2, Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const marketplacePrompts = [
  {
    step: 1,
    title: "Setup Proyek & Layout Dasar",
    description: "Inisialisasi aplikasi dengan navigasi dan struktur halaman.",
    prompt: "Buatkan aplikasi web Marketplace dan Point of Sale (PoS) untuk UMKM menggunakan React, Vite, dan Tailwind CSS. Buat struktur layout utama yang responsif dengan Sidebar navigasi (menu: Dashboard, Kelola Produk, Kasir/PoS, Riwayat Transaksi) dan Header atas. Gunakan lucide-react untuk ikon."
  },
  {
    step: 2,
    title: "Setup IndexedDB",
    description: "Membuat service database lokal menggunakan IndexedDB.",
    prompt: "Implementasikan penyimpanan lokal menggunakan IndexedDB (bisa gunakan library 'idb' atau native). Buat file service database terpisah yang memiliki dua store: 'products' (id, nama, harga, stok, kategori, urlGambar) dan 'transactions' (id, tanggal, totalHarga, itemDibeli). Buat fungsi CRUD lengkap untuk kedua store tersebut."
  },
  {
    step: 3,
    title: "Modul Kelola Produk",
    description: "Halaman untuk CRUD data produk.",
    prompt: "Buat halaman 'Kelola Produk'. Tampilkan daftar produk dari IndexedDB dalam bentuk tabel yang rapi. Sediakan tombol 'Tambah Produk' yang membuka Modal Form (input: nama, harga, stok, kategori, URL gambar). Implementasikan fitur Edit dan Hapus produk. Pastikan tabel otomatis update setelah data diubah."
  },
  {
    step: 4,
    title: "Modul Kasir (PoS)",
    description: "Halaman transaksi kasir dengan keranjang belanja.",
    prompt: "Buat halaman 'Kasir'. Bagi layar menjadi 2 bagian: Kiri (Daftar Produk dalam bentuk Grid Card, ada fitur pencarian) dan Kanan (Keranjang Belanja/Cart). Jika produk di-klik, masuk ke keranjang. Di keranjang, user bisa tambah/kurangi kuantitas atau hapus item. Tampilkan Total Harga. Buat tombol 'Proses Pembayaran' yang akan menyimpan data transaksi ke IndexedDB store 'transactions' dan mengosongkan keranjang."
  },
  {
    step: 5,
    title: "Dashboard & Riwayat",
    description: "Halaman ringkasan dan laporan transaksi.",
    prompt: "Buat halaman 'Dashboard' yang menampilkan Card Ringkasan: Total Pendapatan, Jumlah Transaksi, dan Total Produk Aktif (ambil data dari IndexedDB). Buat juga halaman 'Riwayat Transaksi' yang menampilkan tabel daftar transaksi yang pernah dilakukan beserta detail item yang dibeli."
  }
];

const cvPrompts = [
  {
    step: 1,
    title: "Setup Proyek & Layout Dasar",
    description: "Inisialisasi landing page CV dengan struktur modern.",
    prompt: "Buatkan landing page CV/Portofolio pribadi menggunakan React, Vite, dan Tailwind CSS. Buat layout Single Page Application dengan Navbar lengket (sticky) yang memiliki menu navigasi (Beranda, Tentang, Pengalaman, Portofolio, Kontak). Buat Hero section yang menarik dengan foto profil, nama, role, dan tombol 'Download CV'."
  },
  {
    step: 2,
    title: "Struktur Data & Section Tentang",
    description: "Membuat data terpusat dan bagian profil.",
    prompt: "Buat file data terpisah (misal cvData.ts) untuk menyimpan seluruh informasi CV (info pribadi, sosial media, pengalaman, skill) agar mudah diubah. Buat section 'Tentang Saya' yang mengambil data dari file tersebut, tampilkan deskripsi singkat dan informasi kontak dasar dalam bentuk grid."
  },
  {
    step: 3,
    title: "Section Pengalaman & Pendidikan",
    description: "Menampilkan riwayat dalam bentuk timeline.",
    prompt: "Buat section 'Pengalaman Kerja' dan 'Pendidikan'. Gunakan desain Timeline vertikal modern untuk menampilkan riwayat. Setiap item timeline harus menampilkan tahun, posisi/gelar, nama institusi/perusahaan, dan deskripsi singkat. Ambil datanya dari file cvData.ts."
  },
  {
    step: 4,
    title: "Section Keahlian & Portofolio",
    description: "Menampilkan skill dan proyek.",
    prompt: "Buat section 'Keahlian' menggunakan tampilan badge/tag atau progress bar untuk berbagai skill (Teknis & Soft Skill). Buat section 'Portofolio' menggunakan Grid Layout untuk menampilkan kartu proyek. Setiap kartu proyek memiliki gambar thumbnail, judul, deskripsi singkat, dan teknologi yang digunakan."
  },
  {
    step: 5,
    title: "Footer, Kontak & Dark Mode",
    description: "Penyempurnaan fitur dan tampilan akhir.",
    prompt: "Tambahkan fitur Dark Mode toggle di Navbar. Buat section 'Kontak' dengan form sederhana (Nama, Email, Pesan) dan tautan ke sosial media (LinkedIn, GitHub). Terakhir, buat Footer yang rapi. Pastikan seluruh halaman responsif dan terlihat bagus di perangkat mobile."
  }
];

interface AITool {
  name: string;
  description: string;
  features: string[];
  link: string;
  icon: React.ReactNode;
  examplePrompt?: string;
}

const aiTools: AITool[] = [
  {
    name: "Gemini AI",
    description: "Asisten AI cerdas dari Google yang unggul dalam penalaran kompleks. Sangat cocok digunakan sebagai konsultan virtual untuk merancang arsitektur, menyusun blueprint proyek, dan memecah tugas besar menjadi Meta Prompting yang terstruktur.",
    features: ["Penalaran Arsitektur Kompleks", "Pembuatan Blueprint Proyek", "Penyusunan Meta Prompting", "Master List To-Do"],
    link: "https://gemini.google.com",
    icon: <Sparkles className="w-6 h-6 text-blue-600" />,
    examplePrompt: "Bertindaklah sebagai Tech Lead. Saya ingin membangun platform e-learning. Tolong buatkan rancangan arsitektur frontend dan backend (Blue Print), serta buatkan Master List To-Do dan 5 urutan Meta Prompting yang bisa saya gunakan di AI Code Generator untuk membangunnya."
  },
  {
    name: "ChatGPT",
    description: "Asisten AI dan konsultan virtual yang sangat andal untuk brainstorming, merancang Blue Print aplikasi, arsitektur sistem, pembuatan Meta Prompting, serta menyusun Master List To-Do sebelum mulai coding.",
    features: ["Brainstorming Arsitektur", "Pembuatan Meta Prompting", "Penyusunan Master To-Do List", "Konsultasi Logika Bisnis"],
    link: "https://chatgpt.com",
    icon: <MessageSquare className="w-6 h-6 text-emerald-600" />,
    examplePrompt: "Bertindaklah sebagai Software Architect. Saya ingin membuat aplikasi kasir (PoS) UMKM. Buatkan Blue Print sistem, arsitektur database, dan Master List To-Do langkah demi langkah untuk membangunnya dari nol."
  },
  {
    name: "Lovable.dev",
    description: "AI Software Engineer yang dapat membangun aplikasi full-stack dari prompt teks. Sangat cocok untuk mengeksekusi Meta Prompting menjadi prototipe cepat, MVP, hingga aplikasi produksi dengan integrasi GitHub.",
    features: ["Full-stack app generation", "GitHub integration", "One-click deployment", "React & Node.js stack"],
    link: "https://lovable.dev",
    icon: <Sparkles className="w-6 h-6 text-purple-500" />
  },
  {
    name: "v0 by Vercel",
    description: "Generative UI system dari Vercel yang mengubah teks menjadi komponen UI React menggunakan Tailwind CSS dan shadcn/ui. Sangat ideal untuk membangun antarmuka pengguna (frontend) dengan cepat.",
    features: ["Generative UI components", "Tailwind CSS & shadcn/ui", "Copy-paste ready code", "Iterative design prompting"],
    link: "https://v0.dev",
    icon: <Code2 className="w-6 h-6 text-black" />
  },
  {
    name: "Google AI Studio",
    description: "Platform resmi dari Google untuk bereksperimen dengan model Gemini. Memungkinkan developer untuk melakukan prompt engineering, tuning model, dan mengintegrasikan API Gemini ke dalam aplikasi.",
    features: ["Akses model Gemini terbaru", "Multimodal prompting (Teks, Gambar, Video)", "Export ke berbagai bahasa pemrograman", "Gratis tier untuk developer"],
    link: "https://aistudio.google.com/",
    icon: <Terminal className="w-6 h-6 text-blue-500" />
  }
];

const ToolCard = ({ tool }: { key?: React.Key, tool: AITool }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (tool.examplePrompt) {
      navigator.clipboard.writeText(tool.examplePrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 transition-all hover:shadow-md flex flex-col h-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
          {tool.icon}
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">{tool.name}</h3>
        </div>
      </div>
      <p className="text-gray-600 mb-6">{tool.description}</p>
      
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">Fitur Utama:</h4>
        <ul className="space-y-2">
          {tool.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-col gap-4">
        {tool.examplePrompt && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Contoh Prompt Konsultasi:
            </h4>
            <div className="bg-slate-900 rounded-lg p-4 relative group">
              <p className="text-gray-300 text-sm italic font-mono leading-relaxed pr-8">"{tool.examplePrompt}"</p>
              <button 
                onClick={handleCopy}
                className="absolute top-2 right-2 p-1.5 bg-slate-800 hover:bg-slate-700 rounded-md text-gray-300 transition-colors"
                title="Salin Prompt"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        <a 
          href={tool.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Kunjungi Website
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

const PromptCard = ({ step, title, description, prompt }: { key?: React.Key, step: number, title: string, description: string, prompt: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="p-5 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white font-bold text-sm shrink-0">
            {step}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-500">{description}</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors shrink-0 ${
            copied 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
        >
          {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Tersalin!' : 'Salin Prompt'}
        </button>
      </div>
      <div className="p-5 bg-slate-900 text-gray-100 font-mono text-sm leading-relaxed overflow-x-auto">
        <div className="flex items-start gap-3">
          <Terminal className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
          <p className="whitespace-pre-wrap">{prompt}</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'cv' | 'tools'>('marketplace');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Materi Pelatihan <span className="text-blue-600">AI Coding</span>
          </h1>
          <p className="mt-2 text-gray-600 max-w-2xl">
            Kumpulan Meta Prompting terstruktur untuk membangun aplikasi web modern menggunakan React, Vite, dan IndexedDB. Siap disalin dan ditempel ke AI Assistant Anda.
          </p>
        </div>
        
        {/* Tabs */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex space-x-8 min-w-max">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'marketplace' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4" />
                Marketplace + PoS (UMKM)
              </div>
              {activeTab === 'marketplace' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('cv')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'cv' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Landing Page CV
              </div>
              {activeTab === 'cv' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className={`pb-4 text-sm font-medium transition-colors relative ${
                activeTab === 'tools' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Wrench className="w-4 h-4" />
                AI Dev Tools
              </div>
              {activeTab === 'tools' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Instructions */}
        {activeTab !== 'tools' && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-10">
            <h3 className="text-blue-900 font-semibold flex items-center gap-2 mb-3">
              <Info className="w-5 h-5" />
              Cara Menggunakan Meta Prompting
            </h3>
            <ol className="list-decimal list-inside text-blue-800 space-y-2 text-sm">
              <li>Buka AI Assistant pilihan Anda (seperti Lovable, v0, atau Google AI Studio).</li>
              <li>Salin prompt <strong>Langkah 1</strong> dan tempelkan ke chat AI.</li>
              <li>Terapkan kode yang diberikan AI ke dalam proyek lokal Anda.</li>
              <li>Lanjutkan ke langkah berikutnya secara berurutan setelah kode sebelumnya berhasil berjalan.</li>
            </ol>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' ? (
            <motion.div
              key="marketplace"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Aplikasi Marketplace & Kasir (PoS)</h2>
                <p className="mt-2 text-gray-600">
                  Panduan langkah demi langkah membuat sistem kasir dan manajemen produk untuk UMKM dengan penyimpanan lokal (IndexedDB).
                </p>
              </div>
              <div className="space-y-6">
                {marketplacePrompts.map(p => <PromptCard key={p.step} step={p.step} title={p.title} description={p.description} prompt={p.prompt} />)}
              </div>
            </motion.div>
          ) : activeTab === 'cv' ? (
            <motion.div
              key="cv"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Landing Page CV / Portofolio</h2>
                <p className="mt-2 text-gray-600">
                  Panduan membuat website CV personal yang persistent online dengan React dan Tailwind CSS.
                </p>
              </div>
              <div className="space-y-6">
                {cvPrompts.map(p => <PromptCard key={p.step} step={p.step} title={p.title} description={p.description} prompt={p.prompt} />)}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-gray-900">AI Dev Tools</h2>
                <p className="mt-2 text-gray-600">
                  Rekomendasi platform AI untuk membantu Anda membangun aplikasi dan antarmuka dengan lebih cepat.
                </p>
              </div>
              <div className="space-y-10">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Konsultan & Arsitek AI</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {aiTools.slice(0, 2).map((tool, idx) => (
                      <ToolCard key={idx} tool={tool} />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">AI Code Generator & Platform</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {aiTools.slice(2).map((tool, idx) => (
                      <ToolCard key={idx} tool={tool} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
