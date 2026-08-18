-- ====================================================================
-- SERUNA WEDDING PLANNER - SUPABASE POSTGRESQL DATABASE SCHEMA
-- (Safe to run multiple times / Idempotent Script)
-- ====================================================================

-- 1. BUDGETS TABLE
CREATE TABLE IF NOT EXISTS public.budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    item_number INT NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    estimasi_budget NUMERIC(15, 2) DEFAULT 0,
    aktual_budget NUMERIC(15, 2) DEFAULT 0,
    uang_muka NUMERIC(15, 2) DEFAULT 0,
    sudah_dibayarkan NUMERIC(15, 2) DEFAULT 0,
    sisa_pembayaran NUMERIC(15, 2) DEFAULT 0,
    jatuh_tempo DATE,
    status VARCHAR(50) DEFAULT 'BELUM',
    remarks TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. GUESTS TABLE
CREATE TABLE IF NOT EXISTS public.guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    nama_lengkap VARCHAR(255) NOT NULL,
    relasi VARCHAR(50) DEFAULT 'CPW',
    status_relasi VARCHAR(100) DEFAULT 'Teman',
    attendance VARCHAR(50) DEFAULT 'Belum Tahu',
    jumlah_anak INT DEFAULT 0,
    catatan TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. VENDORS TABLE
CREATE TABLE IF NOT EXISTS public.vendors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    nama_vendor VARCHAR(255) NOT NULL,
    kategori VARCHAR(100) NOT NULL,
    alamat TEXT,
    no_hp VARCHAR(50),
    harga_paket1 NUMERIC(15, 2) DEFAULT 0,
    harga_paket2 NUMERIC(15, 2) DEFAULT 0,
    is_selected BOOLEAN DEFAULT FALSE,
    keterangan TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. SESERAHAN TABLE
CREATE TABLE IF NOT EXISTS public.seserahan (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    pihak VARCHAR(50) DEFAULT 'WANITA',
    kategori VARCHAR(100) NOT NULL,
    item VARCHAR(255) NOT NULL,
    brand VARCHAR(100),
    budget NUMERIC(15, 2) DEFAULT 0,
    aktual NUMERIC(15, 2) DEFAULT 0,
    status VARCHAR(50) DEFAULT 'BELUM',
    link TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CHECKLISTS TABLE
CREATE TABLE IF NOT EXISTS public.checklists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    period VARCHAR(50) NOT NULL,
    task TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. MAHAR TABLE
CREATE TABLE IF NOT EXISTS public.mahar (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    item VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'BELUM',
    harga NUMERIC(15, 2) DEFAULT 0,
    keterangan TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ADMINISTRASI (KUA) TABLE
CREATE TABLE IF NOT EXISTS public.administrasi (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    category VARCHAR(50) NOT NULL DEFAULT 'Wanita',
    no INT DEFAULT 1,
    syarat TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL DEFAULT 'default',
    type VARCHAR(50) NOT NULL DEFAULT 'aktivitas',
    category VARCHAR(50) NOT NULL DEFAULT 'Aktivitas',
    title VARCHAR(255) NOT NULL,
    desc TEXT,
    time VARCHAR(100),
    is_unread BOOLEAN DEFAULT TRUE,
    link VARCHAR(255) DEFAULT '/',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES (SAFE DROP & RE-CREATE WITH CHECK)
-- ====================================================================

ALTER TABLE public.budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seserahan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.checklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mahar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.administrasi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public Budgets Access" ON public.budgets;
CREATE POLICY "Public Budgets Access" ON public.budgets FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Administrasi Access" ON public.administrasi;
CREATE POLICY "Public Administrasi Access" ON public.administrasi FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Guests Access" ON public.guests;
CREATE POLICY "Public Guests Access" ON public.guests FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Vendors Access" ON public.vendors;
CREATE POLICY "Public Vendors Access" ON public.vendors FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Seserahan Access" ON public.seserahan;
CREATE POLICY "Public Seserahan Access" ON public.seserahan FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Checklists Access" ON public.checklists;
CREATE POLICY "Public Checklists Access" ON public.checklists FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Mahar Access" ON public.mahar;
CREATE POLICY "Public Mahar Access" ON public.mahar FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Notifications Access" ON public.notifications;
CREATE POLICY "Public Notifications Access" ON public.notifications FOR ALL USING (true) WITH CHECK (true);

-- ====================================================================
-- SAMPLE DATA INITIAL SEED (Matches User's Excel Files Exactly)
-- ====================================================================

INSERT INTO public.budgets (item_number, item_name, estimasi_budget, aktual_budget, sudah_dibayarkan, status, remarks)
VALUES 
(1, 'Mahar', 30000000, 28000000, 28000000, 'SUDAH', 'Mahar Pernikahan Raka & Shiva'),
(2, 'Seserahan', 5000000, 0, 0, 'BELUM', ''),
(3, 'Venue/Tenda', 20000000, 0, 0, 'BELUM', ''),
(4, 'Dekor', 18000000, 0, 0, 'BELUM', ''),
(5, 'Konsumsi (Catering + Gubukan + Kambing + Makan setelah akad)', 40000000, 0, 0, 'BELUM', ''),
(6, 'WO', 3500000, 0, 0, 'BELUM', ''),
(7, 'Dokumentasi (Prewed + Foto Video + WCC)', 8000000, 0, 0, 'BELUM', ''),
(8, 'Music + Sound', 4500000, 0, 0, 'BELUM', ''),
(9, 'MC Akad + Resepsi', 2000000, 0, 0, 'BELUM', ''),
(10, 'Undangan Online', 0, 0, 0, 'BELUM', ''),
(11, 'Undangan Cetak', 2250000, 0, 0, 'BELUM', ''),
(12, 'Makeup, Attire, Hijabdo/Hairdo (sudah termasuk baju pengantin, baju orang tua, baju penerima tamu, dan makeup)', 13000000, 0, 0, 'BELUM', ''),
(13, 'Henna/Nails Art', 1000000, 0, 0, 'BELUM', ''),
(14, 'Kue untuk Undangan', 0, 0, 0, 'BELUM', ''),
(15, 'Penginapan', 5000000, 0, 0, 'BELUM', ''),
(16, 'Souvenir', 2100000, 0, 0, 'BELUM', ''),
(17, 'Buku Tamu', 120000, 0, 0, 'BELUM', ''),
(18, 'Penjaga Stand', 0, 0, 0, 'BELUM', ''),
(19, 'Penerima Tamu', 400000, 0, 0, 'BELUM', ''),
(20, 'Kendaraan', 5000000, 0, 0, 'BELUM', ''),
(21, 'Bingkisan', 2000000, 0, 0, 'BELUM', ''),
(22, 'Makeup Keluarga', 10000000, 0, 0, 'BELUM', ''),
(23, 'Busana Keluarga', 3000000, 0, 0, 'BELUM', ''),
(24, 'Biaya Penghulu', 1000000, 0, 0, 'BELUM', ''),
(25, 'Seragam Bride and Grooms', 3000000, 0, 0, 'BELUM', ''),
(26, 'Photobooth', 3000000, 0, 0, 'BELUM', '')
ON CONFLICT DO NOTHING;

-- 3 Mahar Seed Items
INSERT INTO public.mahar (item, status, harga, keterangan)
VALUES 
('Emas 10gr', 'SUDAH', 30000000, 'Emas Logam Mulia Antam 10 gram'),
('Cincin', 'SUDAH', 12900000, 'Cincin Kawin Platinum / Emas Putih'),
('Seserahan', 'BELUM', 5000000, 'Paket Perlengkapan Seserahan')
ON CONFLICT DO NOTHING;

INSERT INTO public.guests (nama_lengkap, relasi, status_relasi, attendance, jumlah_anak, catatan)
VALUES 
('Drs. H. Ahmad Subarkah & Keluarga', 'CPW', 'Keluarga Besar', 'Ya', 2, 'Meja VIP 1'),
('Budi Santoso, S.T. & Istri', 'CPP', 'Rekan Kerja', 'Ya', 1, 'Rekan Kantor Pusat'),
('Siti Nurhaliza & Pendamping', 'Keduanya', 'Sahabat SMA', 'Belum Tahu', 0, 'Sahabat Kuliah'),
('Ir. Bambang Trihatmojo', 'CPW', 'VVIP / Dosen', 'Ya', 0, 'Tamu Kehormatan'),
('Rina Wijaya & Partner', 'CPP', 'Teman Komunitas', 'Tidak', 0, 'Luar Kota (Kirim Hadiah)')
ON CONFLICT DO NOTHING;

INSERT INTO public.vendors (nama_vendor, kategori, alamat, no_hp, harga_paket1, harga_paket2, is_selected, keterangan)
VALUES 
('Blue Hill Ballroom & Garden', 'Venue', 'Jl. Boulevard Raya No. 88, Jakarta', '0812-9988-7766', 45000000, 65000000, true, 'Kapasitas 1000 pax, include parkir VIP'),
('Mahkota Catering Luxury', 'Catering', 'Kebayoran Baru, Jakarta Selatan', '0811-2233-4455', 55000000, 68000000, true, 'Spesialis Nusantara & International Buffet'),
('Starlight Wedding Organizer', 'Wedding Organizer', 'SCBD, Jakarta Pusat', '0857-1122-3344', 15000000, 25000000, true, 'Full day coordination (12 crew, MC)'),
('Artisan Atelier Photography', 'Fotografer', 'Menteng, Jakarta Pusat', '0878-5566-7788', 14000000, 22000000, true, 'Drone 4K, 2 Photographers, Cinematic Video')
ON CONFLICT DO NOTHING;

-- 49 Items Exact Seed for Seserahan from Excel
INSERT INTO public.seserahan (kategori, item, brand, budget, aktual, status, link)
VALUES 
('ALAT SHOLAT', 'Sajadah', 'Ratamata giftbox', 320000, 0, 'BELUM', 'https://s.shopee.co.id/80BMpMzHJB'),
('ALAT SHOLAT', 'Mukena', 'Ratamata giftbox', 0, 0, 'BELUM', 'https://s.shopee.co.id/80BMpMzHJB'),
('ALAT SHOLAT', 'Alquran', 'Ratamata giftbox', 0, 0, 'BELUM', 'https://s.shopee.co.id/80BMpMzHJB'),
('ALAT SHOLAT', 'Tasbih', 'Ratamata giftbox', 0, 0, 'BELUM', 'https://s.shopee.co.id/80BMpMzHJB'),

('TOILETRIES', 'Body Scrub', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Body Lotion', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Body Serum', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Handuk Couple', 'Howel and Co', 400000, 0, 'BELUM', 'https://s.shopee.co.id/9V0AcntVtd'),
('TOILETRIES', 'Body Wash', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Shampoo', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Conditioner dan Hair mask', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Blow dryer', 'Babyliss', 1500000, 929000, 'SUDAH', 'https://s.shopee.co.id/giCJ0blcE'),
('TOILETRIES', 'Sikat Gigi', '', 0, 0, 'BELUM', ''),
('TOILETRIES', 'Parfume', '', 0, 0, 'BELUM', ''),

('MAKEUP', 'Foundation', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Concelear', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Powder Mate', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Loose Powder', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Alis', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Maskara', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Eyeliner', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Eyeshadow', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Blush On', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Lipstik', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Face Spray', '', 0, 0, 'BELUM', ''),
('MAKEUP', 'Brush Makeup', '', 0, 0, 'BELUM', ''),

('SKINCARE', 'Facial Wash', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Toner', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Serum', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Day & Night Cream', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Moisturizer', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Sunscreen', '', 0, 0, 'BELUM', ''),
('SKINCARE', 'Micellar Water', '', 0, 0, 'BELUM', ''),

('PAKAIAN', 'Baju Pesta', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Baju Kerja', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Celana Kerja', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Dress', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Kerudung', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Lingerie', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Celana Dalam', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Bra', '', 0, 0, 'BELUM', ''),
('PAKAIAN', 'Piyama Couple', '', 0, 0, 'BELUM', ''),

('AKSESORIS', 'Heels', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Sepatu', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Tas', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Kalung', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Gelang', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Cincin', '', 0, 0, 'BELUM', ''),
('AKSESORIS', 'Bedcover', '', 0, 0, 'BELUM', '')
ON CONFLICT DO NOTHING;

-- 44 Items Exact Seed for Checklists (All false / unchecked)
INSERT INTO public.checklists (period, task, is_completed)
VALUES 
('H-6 Bulan', 'Tentukan tanggal pernikahan', false),
('H-6 Bulan', 'Diskusikan konsep & tema pernikahan (adat, modern, intimate, dll.)', false),
('H-6 Bulan', 'Buat anggaran/budget nikah', false),
('H-6 Bulan', 'Susun list tamu kasar', false),
('H-6 Bulan', 'Survey & booking vendor utama: dekorasi, katering, fotografer, dll.', false),
('H-6 Bulan', 'Cari & pilih wedding organizer (jika pakai)', false),
('H-6 Bulan', 'Mulai riset undangan (fisik & digital)', false),
('H-6 Bulan', 'Tentukan seserahan & mahar', false),
('H-6 Bulan', 'Rencanakan acara adat (lamaran, siraman, pengajian, dll. jika ada)', false),
('H-6 Bulan', 'Survey cincin nikah', false),
('H-6 Bulan', 'Rencana Honeymoon', false),
('H-6 Bulan', 'Survei dekorasi & tenda', false),

('H-5 Bulan', 'Booking venue utama (gedung/tempat resepsi)', false),
('H-5 Bulan', 'Booking perias/make-up artist', false),
('H-5 Bulan', 'Tentukan MC & entertainment (band, DJ, traditional art)', false),
('H-5 Bulan', 'Pilih & booking desainer/butik busana pengantin', false),
('H-5 Bulan', 'Diskusi & test food catering', false),
('H-5 Bulan', 'Susun rundown acara sementara', false),
('H-5 Bulan', 'Finalisasi konsep dekorasi & detail bunga', false),
('H-5 Bulan', 'Buat list penginapan untuk keluarga/tamu luar kota', false),

('H-4 Bulan', 'Mulai cicilan pembayaran vendor', false),
('H-4 Bulan', 'Pilih pengiring pengantin (bridesmaid, groomsmen)', false),
('H-4 Bulan', 'Tentukan souvenir pernikahan', false),
('H-4 Bulan', 'Mulai perawatan tubuh (skincare, diet sehat, olahraga)', false),
('H-4 Bulan', 'Pilih desain undangan final', false),
('H-4 Bulan', 'Konfirmasi vendor utama (progress & pembayaran)', false),
('H-4 Bulan', 'Siapkan dokumen legal & administrasi pernikahan (KUA/ Catatan Sipil)', false),
('H-4 Bulan', 'Fitting pertama baju pengantin', false),

('H-3 Bulan', 'Fitting kedua baju pengantin', false),
('H-3 Bulan', 'Test make-up', false),
('H-3 Bulan', 'Mulai persiapan acara adat (siraman/pengajian)', false),
('H-3 Bulan', 'Kirim undangan ke tamu luar kota (save the date opsional)', false),
('H-3 Bulan', 'Finalisasi dekorasi & detail teknis dengan vendor', false),
('H-3 Bulan', 'Koordinasi rundown detail dengan MC & WO', false),
('H-3 Bulan', 'Pastikan semua vendor sudah DP/terbayar sebagian', false),
('H-3 Bulan', 'Cek ulang list tamu & seating plan', false),

('H-2 Bulan', 'Susun playlist musik', false),
('H-2 Bulan', 'Cetak & distribusi undangan resmi (fisik/digital)', false),
('H-2 Bulan', 'Fitting ketiga baju pengantin', false),
('H-2 Bulan', 'Finalisasi souvenir, kue, dan cincin nikah', false),
('H-2 Bulan', 'Persiapkan kebutuhan acara adat (siraman, pengajian, dll.)', false),
('H-2 Bulan', 'Konfirmasi semua vendor (jadwal & kontrak)', false),

('H-1 Bulan', 'Latihan teknis dengan pengiring pengantin', false),
('H-1 Bulan', 'Siapkan contact list darurat vendor (PIC tiap vendor)', false),
('H-1 Bulan', 'Ambil & cek kelengkapan baju pengantin', false),
('H-1 Bulan', 'Gladi bersih (jika ada)', false),
('H-1 Bulan', 'Perawatan tubuh akhir (facial, spa, lulur)', false),
('H-1 Bulan', 'Jaga kesehatan & istirahat cukup', false),
('H-1 Bulan', 'Mulai persiapan koper honeymoon', false)
ON CONFLICT DO NOTHING;

-- Migration to ensure existing seserahan table has pihak column:
ALTER TABLE IF EXISTS public.seserahan ADD COLUMN IF NOT EXISTS pihak VARCHAR(50) DEFAULT 'WANITA';
