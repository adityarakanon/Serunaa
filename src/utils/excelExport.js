import * as XLSX from 'xlsx';
import { budgetService } from '../features/budget/services/budgetService';
import { checklistService } from '../features/checklist/services/checklistService';
import { seserahanService } from '../features/seserahan/services/seserahanService';
import { maharService } from '../features/mahar/services/maharService';
import { guestService } from '../features/guest/services/guestService';
import { vendorService } from '../features/vendor/services/vendorService';

export async function exportAllToExcel(userId = 'default') {
  try {
    // 1. Fetch all data from services (Supabase with localStorage fallback)
    const [checklists, budgets, seserahan, mahar, guests, vendors] = await Promise.all([
      checklistService.getAll(userId),
      budgetService.getAll(userId),
      seserahanService.getAll(userId),
      maharService.getAll(userId),
      guestService.getAll(userId),
      vendorService.getAll(userId)
    ]);

    // Create a new workbook
    const wb = XLSX.utils.book_new();

    // ==========================================
    // SHEET 1: CHECKLIST PERSIAPAN
    // ==========================================
    const checklistData = checklists.map((item, idx) => ({
      'NO': idx + 1,
      'PERIODE': item.period,
      'TUGAS / CHECKLIST': item.task,
      'STATUS': item.isCompleted ? 'SUDAH' : 'BELUM'
    }));

    const wsChecklist = XLSX.utils.json_to_sheet(checklistData);
    wsChecklist['!cols'] = [{ wch: 6 }, { wch: 15 }, { wch: 65 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(wb, wsChecklist, 'CHECKLIST PERSIAPAN');

    // ==========================================
    // SHEET 2: WEDDING BUDGETING
    // ==========================================
    let totalEstimasi = 0;
    let totalAktual = 0;
    let totalSudah = 0;
    let totalSisa = 0;

    const budgetData = budgets.map((b) => {
      const est = parseFloat(b.estimasiBudget) || 0;
      const akt = parseFloat(b.aktualBudget) || 0;
      const sdh = parseFloat(b.sudahDibayarkan) || 0;
      const ssa = parseFloat(b.sisaPembayaran) || 0;

      totalEstimasi += est;
      totalAktual += akt;
      totalSudah += sdh;
      totalSisa += ssa;

      const payerLabel = b.paidBy === 'PRIA' ? 'Pengantin Pria' : b.paidBy === 'WANITA' ? 'Pengantin Cewe' : 'Bersama';

      return {
        'NO': b.itemNumber || 0,
        'ITEM BUDGET': b.itemName,
        'DITANGGUNG OLEH': payerLabel,
        'ESTIMASI (RP)': est,
        'AKTUAL (RP)': akt,
        'SUDAH DIBAYAR (RP)': sdh,
        'SISA (RP)': ssa,
        'STATUS': b.status || 'BELUM',
        'REMARKS': b.remarks || ''
      };
    });

    // Add Summary Row
    budgetData.push({
      'NO': '',
      'ITEM BUDGET': 'TOTAL',
      'DITANGGUNG OLEH': '',
      'ESTIMASI (RP)': totalEstimasi,
      'AKTUAL (RP)': totalAktual,
      'SUDAH DIBAYAR (RP)': totalSudah,
      'SISA (RP)': totalSisa,
      'STATUS': '',
      'REMARKS': ''
    });

    const wsBudget = XLSX.utils.json_to_sheet(budgetData);
    wsBudget['!cols'] = [
      { wch: 6 },
      { wch: 45 },
      { wch: 20 },
      { wch: 18 },
      { wch: 18 },
      { wch: 20 },
      { wch: 18 },
      { wch: 12 },
      { wch: 30 }
    ];
    XLSX.utils.book_append_sheet(wb, wsBudget, 'WEDDING BUDGETING');

    // ==========================================
    // SHEET 3: LIST SESERAHAN
    // ==========================================
    let totalBudgetSeserahan = 0;
    let totalAktualSeserahan = 0;

    const seserahanData = seserahan.map((s, idx) => {
      const bdg = parseFloat(s.budget) || 0;
      const akt = parseFloat(s.aktual) || 0;
      const sls = bdg - akt;

      totalBudgetSeserahan += bdg;
      totalAktualSeserahan += akt;

      return {
        'NO': idx + 1,
        'PENGANTIN': s.pihak === 'PRIA' ? 'Pengantin Pria' : 'Pengantin Cewe',
        'KATEGORI': s.kategori,
        'ITEM': s.item,
        'STATUS': s.status || 'BELUM',
        'BUDGET (RP)': bdg,
        'AKTUAL (RP)': akt,
        'SELISIH (RP)': sls,
        'BRAND': s.brand || '',
        'LINK': s.link || ''
      };
    });

    seserahanData.push({
      'NO': '',
      'PENGANTIN': '',
      'KATEGORI': '',
      'ITEM': 'TOTAL GABUNGAN',
      'STATUS': '',
      'BUDGET (RP)': totalBudgetSeserahan,
      'AKTUAL (RP)': totalAktualSeserahan,
      'SELISIH (RP)': totalBudgetSeserahan - totalAktualSeserahan,
      'BRAND': '',
      'LINK': ''
    });

    const wsSeserahan = XLSX.utils.json_to_sheet(seserahanData);
    wsSeserahan['!cols'] = [
      { wch: 6 },
      { wch: 18 },
      { wch: 18 },
      { wch: 30 },
      { wch: 12 },
      { wch: 18 },
      { wch: 18 },
      { wch: 18 },
      { wch: 20 },
      { wch: 30 }
    ];
    XLSX.utils.book_append_sheet(wb, wsSeserahan, 'LIST SESERAHAN');

    // ==========================================
    // SHEET 4: LIST MAHAR
    // ==========================================
    let totalHargaMahar = 0;

    const maharData = mahar.map((m, idx) => {
      const hrg = parseFloat(m.harga) || 0;
      totalHargaMahar += hrg;

      return {
        'NO': idx + 1,
        'ITEM MAHAR': m.item,
        'STATUS': m.status || 'BELUM',
        'HARGA (RP)': hrg,
        'KETERANGAN': m.keterangan || ''
      };
    });

    maharData.push({
      'NO': '',
      'ITEM MAHAR': 'TOTAL',
      'STATUS': '',
      'HARGA (RP)': totalHargaMahar,
      'KETERANGAN': ''
    });

    const wsMahar = XLSX.utils.json_to_sheet(maharData);
    wsMahar['!cols'] = [{ wch: 6 }, { wch: 30 }, { wch: 12 }, { wch: 18 }, { wch: 35 }];
    XLSX.utils.book_append_sheet(wb, wsMahar, 'LIST MAHAR');

    // ==========================================
    // SHEET 5: DAFTAR TAMU
    // ==========================================
    const guestData = guests.map((g, idx) => ({
      'NO': idx + 1,
      'NAMA LENGKAP': g.namaLengkap,
      'JUMLAH ORANG': g.jumlahAnak || 1,
      'RELASI': g.relasi || 'CPW',
      'STATUS RELASI': g.statusRelasi || 'Teman',
      'KONFIRMASI KEHADIRAN': g.attendance || 'Belum Tahu',
      'CATATAN': g.catatan || ''
    }));

    const wsGuest = XLSX.utils.json_to_sheet(guestData);
    wsGuest['!cols'] = [
      { wch: 6 },
      { wch: 35 },
      { wch: 15 },
      { wch: 15 },
      { wch: 20 },
      { wch: 22 },
      { wch: 30 }
    ];
    XLSX.utils.book_append_sheet(wb, wsGuest, 'DAFTAR TAMU');

    // ==========================================
    // SHEET 6: DAFTAR VENDOR
    // ==========================================
    const vendorData = vendors.map((v, idx) => ({
      'NO': idx + 1,
      'NAMA VENDOR': v.namaVendor,
      'KATEGORI': v.kategori,
      'ALAMAT': v.alamat || '',
      'NO HP': v.noHP || '',
      'HARGA PAKET 1 (RP)': parseFloat(v.hargaPaket1) || 0,
      'HARGA PAKET 2 (RP)': parseFloat(v.hargaPaket2) || 0,
      'STATUS PILIHAN': v.isSelected ? 'DIPILIH' : 'KANDIDAT',
      'KETERANGAN': v.keterangan || ''
    }));

    const wsVendor = XLSX.utils.json_to_sheet(vendorData);
    wsVendor['!cols'] = [
      { wch: 6 },
      { wch: 35 },
      { wch: 20 },
      { wch: 35 },
      { wch: 18 },
      { wch: 20 },
      { wch: 20 },
      { wch: 16 },
      { wch: 35 }
    ];
    XLSX.utils.book_append_sheet(wb, wsVendor, 'DAFTAR VENDOR');

    // Download the combined multi-sheet workbook
    XLSX.writeFile(wb, 'Seruna_Wedding_Planner_Shiva_Raka.xlsx');
    return true;
  } catch (error) {
    console.error('Error exporting Excel file:', error);
    throw error;
  }
}
