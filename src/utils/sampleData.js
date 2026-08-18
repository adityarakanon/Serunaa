/**
 * Default sample data for Seruna Wedding Planner
 * Exact match with user's Excel Spreadsheet "LIST MAHAR"
 */

export const SAMPLE_NOTIFICATIONS = [
  {
    id: 'notif_demo_1',
    type: 'deadline',
    category: 'Deadline',
    title: 'Pembayaran DP Catering J-2',
    desc: 'Batas akhir pelunasan DP 30% katering Royal Gourmet.',
    time: 'Hari ini',
    isUnread: true,
    link: '/budget'
  },
  {
    id: 'notif_demo_2',
    type: 'rsvp',
    category: 'RSVP',
    title: 'Konfirmasi RSVP Baru',
    desc: 'Drs. H. Ahmad Subarkah mengonfirmasi HADIR (2 Orang).',
    time: '1 jam yang lalu',
    isUnread: true,
    link: '/guests'
  },
  {
    id: 'notif_demo_3',
    type: 'vendor',
    category: 'Vendor',
    title: 'Update Kontrak Vendor WO',
    desc: 'Starlight Wedding Organizer memperbarui info paket.',
    time: '3 jam yang lalu',
    isUnread: false,
    link: '/vendors'
  },
  {
    id: 'notif_demo_4',
    type: 'pasangan',
    category: 'Aktivitas',
    title: 'Aktivitas Rencana Nikah',
    desc: 'Memperbarui daftar persiapan Mahar & Seserahan.',
    time: 'Kemarin',
    isUnread: false,
    link: '/seserahan'
  }
];

export const SAMPLE_MAHAR = [
  {
    id: 'excel-mahar-1',
    item: 'Emas 10gr',
    status: 'SUDAH',
    harga: 30000000,
    keterangan: 'Emas Logam Mulia Antam 10 gram'
  },
  {
    id: 'excel-mahar-2',
    item: 'Cincin',
    status: 'SUDAH',
    harga: 12900000,
    keterangan: 'Cincin Kawin Platinum / Emas Putih'
  },
  {
    id: 'excel-mahar-3',
    item: 'Seserahan',
    status: 'BELUM',
    harga: 5000000,
    keterangan: 'Paket Perlengkapan Seserahan'
  }
];

export const SAMPLE_ADMINISTRASI = [
  // Calon Pengantin Wanita (CPW)
  { id: 'admin-w1', category: 'Wanita', no: 1, syarat: 'Surat pengantar dari Desa/Kelurahan', isCompleted: true },
  { id: 'admin-w2', category: 'Wanita', no: 2, syarat: 'N1 - Surat Keterangan Untuk Nikah (Didapat dari Kelurahan)', isCompleted: true },
  { id: 'admin-w3', category: 'Wanita', no: 3, syarat: 'N2 - Surat Keterangan Asal Usul (Didapat dari Kelurahan)', isCompleted: true },
  { id: 'admin-w4', category: 'Wanita', no: 4, syarat: 'N3 - Surat Persetujuan Mempelai', isCompleted: true },
  { id: 'admin-w5', category: 'Wanita', no: 5, syarat: 'N4 - Surat Keterangan Tentang Orang Tua', isCompleted: true },
  { id: 'admin-w6', category: 'Wanita', no: 6, syarat: 'N5 - Surat Izin Orang Tua (Jika calon pengantin umumnya dibawah 21 tahun)', isCompleted: true },
  { id: 'admin-w7', category: 'Wanita', no: 7, syarat: 'Fotocopy Identitas Diri (KTP) Calon Pengantin Wanita', isCompleted: true },
  { id: 'admin-w8', category: 'Wanita', no: 8, syarat: 'Fotocopy Identitas Diri (KTP) Orang tua', isCompleted: true },
  { id: 'admin-w9', category: 'Wanita', no: 9, syarat: 'Fotocopy Identitas Diri (KTP) Saksi 1', isCompleted: true },
  { id: 'admin-w10', category: 'Wanita', no: 10, syarat: 'Fotocopy Identitas Diri (KTP) Saksi 2', isCompleted: true },
  { id: 'admin-w11', category: 'Wanita', no: 11, syarat: 'Fotocopy Kartu Keluarga', isCompleted: true },
  { id: 'admin-w12', category: 'Wanita', no: 12, syarat: 'Fotocopy Akta Lahir', isCompleted: true },
  { id: 'admin-w13', category: 'Wanita', no: 13, syarat: 'Surat keterangan sehat calon suami/imunisasi calon istri', isCompleted: false },
  { id: 'admin-w14', category: 'Wanita', no: 14, syarat: 'Surat pernyataan belum pernah kawin disertai 2 orang saksi bermaterai 6000', isCompleted: true },
  { id: 'admin-w15', category: 'Wanita', no: 15, syarat: 'Pas photo 2 x 3 5 lembar, 4x6 4 lembar', isCompleted: true },

  // Calon Pengantin Pria (CPP)
  { id: 'admin-p1', category: 'Pria', no: 1, syarat: 'Surat pengantar dari Desa/Kelurahan', isCompleted: true },
  { id: 'admin-p2', category: 'Pria', no: 2, syarat: 'N1 - Surat Keterangan Untuk Nikah (Didapat dari Kelurahan)', isCompleted: true },
  { id: 'admin-p3', category: 'Pria', no: 3, syarat: 'N2 - Surat Keterangan Asal Usul (Didapat dari Kelurahan)', isCompleted: true },
  { id: 'admin-p4', category: 'Pria', no: 4, syarat: 'N3 - Surat Persetujuan Mempelai', isCompleted: true },
  { id: 'admin-p5', category: 'Pria', no: 5, syarat: 'N4 - Surat Keterangan Tentang Orang Tua', isCompleted: false },
  { id: 'admin-p6', category: 'Pria', no: 6, syarat: 'N5 - Surat Izin Orang Tua (Jika calon pengantin umumnya dibawah 21 tahun)', isCompleted: true },
  { id: 'admin-p7', category: 'Pria', no: 7, syarat: 'Fotocopy Identitas Diri (KTP) Calon Pengantin Pria', isCompleted: false },
  { id: 'admin-p8', category: 'Pria', no: 8, syarat: 'Fotocopy Identitas Diri (KTP) Saksi 1', isCompleted: false },
  { id: 'admin-p9', category: 'Pria', no: 9, syarat: 'Fotocopy Identitas Diri (KTP) Orang tua', isCompleted: true },
  { id: 'admin-p10', category: 'Pria', no: 10, syarat: 'Fotocopy Identitas Diri (KTP) Saksi 2', isCompleted: true },
  { id: 'admin-p11', category: 'Pria', no: 11, syarat: 'Fotocopy Kartu Keluarga', isCompleted: true },
  { id: 'admin-p12', category: 'Pria', no: 12, syarat: 'Fotocopy Akta Lahir', isCompleted: false },
  { id: 'admin-p13', category: 'Pria', no: 13, syarat: 'Surat keterangan sehat calon suami/imunisasi calon istri', isCompleted: false },
  { id: 'admin-p14', category: 'Pria', no: 14, syarat: 'Surat pernyataan belum pernah kawin disertai 2 orang saksi bermaterai 6000', isCompleted: false },
  { id: 'admin-p15', category: 'Pria', no: 15, syarat: 'Pas photo 2 x 3 5 lembar, 4x6 4 lembar', isCompleted: false },
];

export const SAMPLE_BUDGETS = [
  {
    id: 'excel-budget-1',
    itemNumber: 1,
    itemName: 'Mahar',
    estimasiBudget: 30000000,
    aktualBudget: 28000000,
    sudahDibayarkan: 28000000,
    sisaPembayaran: 0,
    status: 'SUDAH',
    paidBy: 'PRIA',
    remarks: 'Mahar Pernikahan Raka & Shiva'
  },
  {
    id: 'excel-budget-2',
    itemNumber: 2,
    itemName: 'Seserahan',
    estimasiBudget: 5000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    paidBy: 'PRIA',
    remarks: ''
  },
  {
    id: 'excel-budget-3',
    itemNumber: 3,
    itemName: 'Venue/Tenda',
    estimasiBudget: 20000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-4',
    itemNumber: 4,
    itemName: 'Dekor',
    estimasiBudget: 18000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-5',
    itemNumber: 5,
    itemName: 'Konsumsi (Catering + Gubukan + Kambing + Makan setelah akad)',
    estimasiBudget: 40000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-6',
    itemNumber: 6,
    itemName: 'WO',
    estimasiBudget: 3500000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-7',
    itemNumber: 7,
    itemName: 'Dokumentasi (Prewed + Foto Video + WCC)',
    estimasiBudget: 8000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-8',
    itemNumber: 8,
    itemName: 'Music + Sound',
    estimasiBudget: 4500000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-9',
    itemNumber: 9,
    itemName: 'MC Akad + Resepsi',
    estimasiBudget: 2000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-10',
    itemNumber: 10,
    itemName: 'Undangan Online',
    estimasiBudget: 0,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-11',
    itemNumber: 11,
    itemName: 'Undangan Cetak',
    estimasiBudget: 2250000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-12',
    itemNumber: 12,
    itemName: 'Makeup, Attire, Hijabdo/Hairdo (sudah termasuk baju pengantin, baju orang tua, baju penerima tamu, dan makeup)',
    estimasiBudget: 13000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-13',
    itemNumber: 13,
    itemName: 'Henna/Nails Art',
    estimasiBudget: 1000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-14',
    itemNumber: 14,
    itemName: 'Kue untuk Undangan',
    estimasiBudget: 0,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-15',
    itemNumber: 15,
    itemName: 'Penginapan',
    estimasiBudget: 5000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-16',
    itemNumber: 16,
    itemName: 'Souvenir',
    estimasiBudget: 2100000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-17',
    itemNumber: 17,
    itemName: 'Buku Tamu',
    estimasiBudget: 120000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-18',
    itemNumber: 18,
    itemName: 'Penjaga Stand',
    estimasiBudget: 0,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-19',
    itemNumber: 19,
    itemName: 'Penerima Tamu',
    estimasiBudget: 400000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-20',
    itemNumber: 20,
    itemName: 'Kendaraan',
    estimasiBudget: 5000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-21',
    itemNumber: 21,
    itemName: 'Bingkisan',
    estimasiBudget: 2000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-22',
    itemNumber: 22,
    itemName: 'Makeup Keluarga',
    estimasiBudget: 10000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-23',
    itemNumber: 23,
    itemName: 'Busana Keluarga',
    estimasiBudget: 3000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-24',
    itemNumber: 24,
    itemName: 'Biaya Penghulu',
    estimasiBudget: 1000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-25',
    itemNumber: 25,
    itemName: 'Seragam Bride and Grooms',
    estimasiBudget: 3000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  },
  {
    id: 'excel-budget-26',
    itemNumber: 26,
    itemName: 'Photobooth',
    estimasiBudget: 3000000,
    aktualBudget: 0,
    sudahDibayarkan: 0,
    sisaPembayaran: 0,
    status: 'BELUM',
    remarks: ''
  }
];

export const SAMPLE_GUESTS = [
  {
    id: 'guest-1',
    namaLengkap: 'Drs. H. Ahmad Subarkah & Keluarga',
    relasi: 'CPW',
    statusRelasi: 'Keluarga Besar',
    attendance: 'Ya',
    jumlahAnak: 2,
    catatan: 'Meja VIP 1'
  },
  {
    id: 'guest-2',
    namaLengkap: 'Budi Santoso, S.T. & Istri',
    relasi: 'CPP',
    statusRelasi: 'Rekan Kerja',
    attendance: 'Ya',
    jumlahAnak: 1,
    catatan: 'Rekan Kantor Pusat'
  },
  {
    id: 'guest-3',
    namaLengkap: 'Siti Nurhaliza & Pendamping',
    relasi: 'Keduanya',
    statusRelasi: 'Sahabat SMA',
    attendance: 'Belum Tahu',
    jumlahAnak: 0,
    catatan: 'Sahabat Kuliah'
  },
  {
    id: 'guest-4',
    namaLengkap: 'Ir. Bambang Trihatmojo',
    relasi: 'CPW',
    statusRelasi: 'VVIP / Dosen',
    attendance: 'Ya',
    jumlahAnak: 0,
    catatan: 'Tamu Kehormatan'
  },
  {
    id: 'guest-5',
    namaLengkap: 'Rina Wijaya & Partner',
    relasi: 'CPP',
    statusRelasi: 'Teman Komunitas',
    attendance: 'Tidak',
    jumlahAnak: 0,
    catatan: 'Luar Kota (Kirim Hadiah)'
  }
];

export const SAMPLE_VENDORS = [
  {
    id: 'vendor-1',
    namaVendor: 'Blue Hill Ballroom & Garden',
    kategori: 'Venue',
    alamat: 'Jl. Boulevard Raya No. 88, Jakarta',
    noHP: '0812-9988-7766',
    hargaPaket1: 45000000,
    hargaPaket2: 65000000,
    isSelected: true,
    keterangan: 'Kapasitas 1000 pax, include parkir VIP & ruang rias'
  },
  {
    id: 'vendor-2',
    namaVendor: 'Mahkota Catering Luxury',
    kategori: 'Catering',
    alamat: 'Kebayoran Baru, Jakarta Selatan',
    noHP: '0811-2233-4455',
    hargaPaket1: 55000000,
    hargaPaket2: 68000000,
    isSelected: true,
    keterangan: 'Spesialis Nusantara & International Buffet'
  },
  {
    id: 'vendor-3',
    namaVendor: 'Starlight Wedding Organizer',
    kategori: 'Wedding Organizer',
    alamat: 'Sudirman Central Business District',
    noHP: '0857-1122-3344',
    hargaPaket1: 15000000,
    hargaPaket2: 25000000,
    isSelected: true,
    keterangan: 'Full day coordination (12 crew, rundown & MC)'
  },
  {
    id: 'vendor-4',
    namaVendor: 'Artisan Atelier Photography',
    kategori: 'Fotografer',
    alamat: 'Menteng, Jakarta Pusat',
    noHP: '0878-5566-7788',
    hargaPaket1: 14000000,
    hargaPaket2: 22000000,
    isSelected: true,
    keterangan: 'Drone 4K, 2 Photographers, Cinematic Video'
  }
];

// Complete 49-item seserahan extracted directly from user's Excel file "LIST SESERAHAN"
export const SAMPLE_SESERAHAN = [
  // ALAT SHOLAT
  { id: 'excel-seserahan-1', pihak: 'PRIA', kategori: 'ALAT SHOLAT', item: 'Sajadah', brand: 'Ratamata giftbox', budget: 320000, aktual: 0, status: 'BELUM', link: 'https://s.shopee.co.id/80BMpMzHJB' },
  { id: 'excel-seserahan-2', pihak: 'WANITA', kategori: 'ALAT SHOLAT', item: 'Mukena', brand: 'Ratamata giftbox', budget: 0, aktual: 0, status: 'BELUM', link: 'https://s.shopee.co.id/80BMpMzHJB' },
  { id: 'excel-seserahan-3', pihak: 'WANITA', kategori: 'ALAT SHOLAT', item: 'Alquran', brand: 'Ratamata giftbox', budget: 0, aktual: 0, status: 'BELUM', link: 'https://s.shopee.co.id/80BMpMzHJB' },
  { id: 'excel-seserahan-4', pihak: 'PRIA', kategori: 'ALAT SHOLAT', item: 'Tasbih', brand: 'Ratamata giftbox', budget: 0, aktual: 0, status: 'BELUM', link: 'https://s.shopee.co.id/80BMpMzHJB' },

  // TOILETRIES
  { id: 'excel-seserahan-5', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Body Scrub', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-6', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Body Lotion', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-7', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Body Serum', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-8', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Handuk Couple', brand: 'Howel and Co', budget: 400000, aktual: 0, status: 'BELUM', link: 'https://s.shopee.co.id/9V0AcntVtd' },
  { id: 'excel-seserahan-9', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Body Wash', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-10', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Shampoo', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-11', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Conditioner dan Hair mask', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-12', pihak: 'WANITA', kategori: 'TOILETRIES', item: 'Blow dryer', brand: 'Babyliss', budget: 1500000, aktual: 929000, status: 'SUDAH', link: 'https://s.shopee.co.id/giCJ0blcE' },
  { id: 'excel-seserahan-13', pihak: 'PRIA', kategori: 'TOILETRIES', item: 'Sikat Gigi', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-14', pihak: 'PRIA', kategori: 'TOILETRIES', item: 'Parfume', brand: '', budget: 500000, aktual: 450000, status: 'SUDAH', link: '' },

  // MAKEUP
  { id: 'excel-seserahan-15', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Foundation', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-16', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Concelear', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-17', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Powder Mate', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-18', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Loose Powder', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-19', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Alis', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-20', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Maskara', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-21', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Eyeliner', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-22', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Eyeshadow', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-23', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Blush On', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-24', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Lipstik', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-25', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Face Spray', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-26', pihak: 'WANITA', kategori: 'MAKEUP', item: 'Brush Makeup', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },

  // SKINCARE
  { id: 'excel-seserahan-27', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Facial Wash', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-28', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Toner', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-29', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Serum', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-30', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Day & Night Cream', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-31', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Moisturizer', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-32', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Sunscreen', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-33', pihak: 'WANITA', kategori: 'SKINCARE', item: 'Micellar Water', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },

  // PAKAIAN
  { id: 'excel-seserahan-34', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Baju Pesta', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-35', pihak: 'PRIA', kategori: 'PAKAIAN', item: 'Baju Kerja', brand: '', budget: 350000, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-36', pihak: 'PRIA', kategori: 'PAKAIAN', item: 'Celana Kerja', brand: '', budget: 250000, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-37', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Dress', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-38', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Kerudung', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-39', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Lingerie', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-40', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Celana Dalam', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-41', pihak: 'WANITA', kategori: 'PAKAIAN', item: 'Bra', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-42', pihak: 'PRIA', kategori: 'PAKAIAN', item: 'Piyama Couple', brand: '', budget: 200000, aktual: 0, status: 'BELUM', link: '' },

  // AKSESORIS
  { id: 'excel-seserahan-43', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Heels', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-44', pihak: 'PRIA', kategori: 'AKSESORIS', item: 'Sepatu', brand: '', budget: 800000, aktual: 750000, status: 'SUDAH', link: '' },
  { id: 'excel-seserahan-45', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Tas', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-46', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Kalung', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-47', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Gelang', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-48', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Cincin', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' },
  { id: 'excel-seserahan-49', pihak: 'WANITA', kategori: 'AKSESORIS', item: 'Bedcover', brand: '', budget: 0, aktual: 0, status: 'BELUM', link: '' }
];

// Complete 44-item checklist extracted directly from user's Excel file "Checklist Persiapan Nikah"
export const SAMPLE_CHECKLISTS = [
  // H-6 Bulan
  { id: 'excel-h6-1', period: 'H-6 Bulan', task: 'Tentukan tanggal pernikahan', isCompleted: false },
  { id: 'excel-h6-2', period: 'H-6 Bulan', task: 'Diskusikan konsep & tema pernikahan (adat, modern, intimate, dll.)', isCompleted: false },
  { id: 'excel-h6-3', period: 'H-6 Bulan', task: 'Buat anggaran/budget nikah', isCompleted: false },
  { id: 'excel-h6-4', period: 'H-6 Bulan', task: 'Susun list tamu kasar', isCompleted: false },
  { id: 'excel-h6-5', period: 'H-6 Bulan', task: 'Survey & booking vendor utama: dekorasi, katering, fotografer, dll.', isCompleted: false },
  { id: 'excel-h6-6', period: 'H-6 Bulan', task: 'Cari & pilih wedding organizer (jika pakai)', isCompleted: false },
  { id: 'excel-h6-7', period: 'H-6 Bulan', task: 'Mulai riset undangan (fisik & digital)', isCompleted: false },
  { id: 'excel-h6-8', period: 'H-6 Bulan', task: 'Tentukan seserahan & mahar', isCompleted: false },
  { id: 'excel-h6-9', period: 'H-6 Bulan', task: 'Rencanakan acara adat (lamaran, siraman, pengajian, dll. jika ada)', isCompleted: false },
  { id: 'excel-h6-10', period: 'H-6 Bulan', task: 'Survey cincin nikah', isCompleted: false },
  { id: 'excel-h6-11', period: 'H-6 Bulan', task: 'Rencana Honeymoon', isCompleted: false },
  { id: 'excel-h6-12', period: 'H-6 Bulan', task: 'Survei dekorasi & tenda', isCompleted: false },

  // H-5 Bulan
  { id: 'excel-h5-1', period: 'H-5 Bulan', task: 'Booking venue utama (gedung/tempat resepsi)', isCompleted: false },
  { id: 'excel-h5-2', period: 'H-5 Bulan', task: 'Booking perias/make-up artist', isCompleted: false },
  { id: 'excel-h5-3', period: 'H-5 Bulan', task: 'Tentukan MC & entertainment (band, DJ, traditional art)', isCompleted: false },
  { id: 'excel-h5-4', period: 'H-5 Bulan', task: 'Pilih & booking desainer/butik busana pengantin', isCompleted: false },
  { id: 'excel-h5-5', period: 'H-5 Bulan', task: 'Diskusi & test food catering', isCompleted: false },
  { id: 'excel-h5-6', period: 'H-5 Bulan', task: 'Susun rundown acara sementara', isCompleted: false },
  { id: 'excel-h5-7', period: 'H-5 Bulan', task: 'Finalisasi konsep dekorasi & detail bunga', isCompleted: false },
  { id: 'excel-h5-8', period: 'H-5 Bulan', task: 'Buat list penginapan untuk keluarga/tamu luar kota', isCompleted: false },

  // H-4 Bulan
  { id: 'excel-h4-1', period: 'H-4 Bulan', task: 'Mulai cicilan pembayaran vendor', isCompleted: false },
  { id: 'excel-h4-2', period: 'H-4 Bulan', task: 'Pilih pengiring pengantin (bridesmaid, groomsmen)', isCompleted: false },
  { id: 'excel-h4-3', period: 'H-4 Bulan', task: 'Tentukan souvenir pernikahan', isCompleted: false },
  { id: 'excel-h4-4', period: 'H-4 Bulan', task: 'Mulai perawatan tubuh (skincare, diet sehat, olahraga)', isCompleted: false },
  { id: 'excel-h4-5', period: 'H-4 Bulan', task: 'Pilih desain undangan final', isCompleted: false },
  { id: 'excel-h4-6', period: 'H-4 Bulan', task: 'Konfirmasi vendor utama (progress & pembayaran)', isCompleted: false },
  { id: 'excel-h4-7', period: 'H-4 Bulan', task: 'Siapkan dokumen legal & administrasi pernikahan (KUA/ Catatan Sipil)', isCompleted: false },
  { id: 'excel-h4-8', period: 'H-4 Bulan', task: 'Fitting pertama baju pengantin', isCompleted: false },

  // H-3 Bulan
  { id: 'excel-h3-1', period: 'H-3 Bulan', task: 'Fitting kedua baju pengantin', isCompleted: false },
  { id: 'excel-h3-2', period: 'H-3 Bulan', task: 'Test make-up', isCompleted: false },
  { id: 'excel-h3-3', period: 'H-3 Bulan', task: 'Mulai persiapan acara adat (siraman/pengajian)', isCompleted: false },
  { id: 'excel-h3-4', period: 'H-3 Bulan', task: 'Kirim undangan ke tamu luar kota (save the date opsional)', isCompleted: false },
  { id: 'excel-h3-5', period: 'H-3 Bulan', task: 'Finalisasi dekorasi & detail teknis dengan vendor', isCompleted: false },
  { id: 'excel-h3-6', period: 'H-3 Bulan', task: 'Koordinasi rundown detail dengan MC & WO', isCompleted: false },
  { id: 'excel-h3-7', period: 'H-3 Bulan', task: 'Pastikan semua vendor sudah DP/terbayar sebagian', isCompleted: false },
  { id: 'excel-h3-8', period: 'H-3 Bulan', task: 'Cek ulang list tamu & seating plan', isCompleted: false },

  // H-2 Bulan
  { id: 'excel-h2-1', period: 'H-2 Bulan', task: 'Susun playlist musik', isCompleted: false },
  { id: 'excel-h2-2', period: 'H-2 Bulan', task: 'Cetak & distribusi undangan resmi (fisik/digital)', isCompleted: false },
  { id: 'excel-h2-3', period: 'H-2 Bulan', task: 'Fitting ketiga baju pengantin', isCompleted: false },
  { id: 'excel-h2-4', period: 'H-2 Bulan', task: 'Finalisasi souvenir, kue, dan cincin nikah', isCompleted: false },
  { id: 'excel-h2-5', period: 'H-2 Bulan', task: 'Persiapkan kebutuhan acara adat (siraman, pengajian, dll.)', isCompleted: false },
  { id: 'excel-h2-6', period: 'H-2 Bulan', task: 'Konfirmasi semua vendor (jadwal & kontrak)', isCompleted: false },

  // H-1 Bulan
  { id: 'excel-h1-1', period: 'H-1 Bulan', task: 'Latihan teknis dengan pengiring pengantin', isCompleted: false },
  { id: 'excel-h1-2', period: 'H-1 Bulan', task: 'Siapkan contact list darurat vendor (PIC tiap vendor)', isCompleted: false },
  { id: 'excel-h1-3', period: 'H-1 Bulan', task: 'Ambil & cek kelengkapan baju pengantin', isCompleted: false },
  { id: 'excel-h1-4', period: 'H-1 Bulan', task: 'Gladi bersih (jika ada)', isCompleted: false },
  { id: 'excel-h1-5', period: 'H-1 Bulan', task: 'Perawatan tubuh akhir (facial, spa, lulur)', isCompleted: false },
  { id: 'excel-h1-6', period: 'H-1 Bulan', task: 'Jaga kesehatan & istirahat cukup', isCompleted: false },
  { id: 'excel-h1-7', period: 'H-1 Bulan', task: 'Mulai persiapan koper honeymoon', isCompleted: false }
];

/**
 * Helper generators for new registered users:
 * Provides standard starter templates with 0 Rp nominals and all checkboxes uncompleted (BELUM).
 */
export const getCleanTemplateBudgets = () => SAMPLE_BUDGETS.map((item, idx) => ({
  ...item,
  id: `budget_new_${idx + 1}`,
  estimasiBudget: 0,
  aktualBudget: 0,
  uangMuka: 0,
  sudahDibayarkan: 0,
  sisaPembayaran: 0,
  status: 'BELUM',
  remarks: ''
}));

export const getCleanTemplateMahar = () => SAMPLE_MAHAR.map((item, idx) => ({
  ...item,
  id: `mahar_new_${idx + 1}`,
  harga: 0,
  status: 'BELUM',
  keterangan: ''
}));

export const getCleanTemplateAdministrasi = () => SAMPLE_ADMINISTRASI.map((item, idx) => ({
  ...item,
  id: `admin_new_${idx + 1}`,
  isCompleted: false
}));

export const getCleanTemplateChecklists = () => SAMPLE_CHECKLISTS.map((item, idx) => ({
  ...item,
  id: `check_new_${idx + 1}`,
  isCompleted: false
}));

export const getCleanTemplateSeserahan = () => SAMPLE_SESERAHAN.map((item, idx) => ({
  ...item,
  id: `seserahan_new_${idx + 1}`,
  budget: 0,
  aktual: 0,
  status: 'BELUM',
  link: ''
}));

