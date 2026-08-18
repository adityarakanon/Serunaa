---
name: graphify
description: Reorganize codebase into a modular feature-first (graphified) architecture where components, hooks, services, and pages are grouped per domain feature.
---

# Graphify / Feature-First Architecture Skill

Skill ini memandu proses restrukturisasi dan pengorganisasian kode menjadi arsitektur modular berbasis fitur (**Feature-First / Graphified Architecture**).

## Kapan Gunakan Skill Ini
Skill ini terpicu ketika pengguna meminta untuk:
- Memakai `/graphify` atau merapikan struktur folder fitur.
- Mengubah struktur *layer-first* (komponen, hooks, services terpisah) menjadi *feature-first* (`src/features/<feature>/`).
- Menata proyek agar komponen, hooks, services, dan page terkelompokkan per domain fitur.

## Standar Struktur Feature-First

```
src/
├── features/
│   ├── [nama-fitur]/
│   │   ├── components/      # Komponen khusus fitur ini
│   │   ├── hooks/           # Custom hooks khusus fitur ini
│   │   ├── services/        # Service API / Supabase khusus fitur ini
│   │   └── [Feature]Page.jsx # Halaman utama fitur
├── components/              # Shared UI components (Layout, Common)
├── context/                 # Global React Context
├── services/                # Global API / Database Client (Supabase, Firebase)
└── utils/                   # Shared utility helpers
```

## Alur Kerja Restrukturisasi

1. **Analisis Domain Fitur**: Identifikasi semua domain bisnis (contoh: `budget`, `guest`, `checklist`, `vendor`, `mahar`, `seserahan`, `auth`, `administrasi`).
2. **Buat Direktori Fitur**: `mkdir -p src/features/[feature]/{components,hooks,services}`
3. **Pindahkan Berkas**: Pindahkan berkas komponen, hook, service, dan page dari folder global ke folder fitur terkait.
4. **Perbarui Import Statements**: Sesuaikan semua jalur import yang terpengaruh di berkas komponen, page, layout, dan utilitas.
5. **Verifikasi Build**: Jalankan `npm run build` untuk memastikan tidak ada kesalahan import.
