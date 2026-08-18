import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, RotateCcw, Save } from 'lucide-react';
import { usePrivacy } from '../../../context/PrivacyContext';
import { formatCurrency, formatInputCurrency, parseInputCurrency } from '../../../utils/formatters';

export default function BudgetModal({ budget, onSave, onClose }) {
  const { isHidden } = usePrivacy();
  const [isClosing, setIsClosing] = useState(false);

  const isEditMode = Boolean(budget && budget.id);

  const handleClose = () => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 230);
  };

  const [formData, setFormData] = useState({
    itemNumber: 1,
    itemName: '',
    status: 'BELUM',
    paidBy: 'BERSAMA',
    estimasiBudget: '',
    aktualBudget: '',
    jumlahTermin: 1,
    sisaPembayaran: '',
    jatuhTempo: '',
    remarks: ''
  });

  const [terminList, setTerminList] = useState([
    { label: 'Termin 1 (Pelunasan)', nominal: '', status: 'BELUM', tanggal: '' }
  ]);

  const generateDefaultTermins = (count, existing = [], itemStatus = 'BELUM') => {
    const list = [];
    for (let i = 0; i < count; i++) {
      const isFirst = i === 0;
      const isLast = i === count - 1;
      const defaultLabel = count === 1 
        ? 'Termin 1 (Pelunasan)' 
        : isFirst 
        ? 'Termin 1 (DP)' 
        : isLast 
        ? `Termin ${i + 1} (Pelunasan)` 
        : `Termin ${i + 1}`;

      const item = existing[i] || {};
      const defaultStatus = itemStatus === 'LUNAS' ? 'SUDAH' : (item.status || 'BELUM');

      list.push({
        label: item.label || defaultLabel,
        nominal: item.nominal !== undefined ? formatInputCurrency(item.nominal) : '',
        status: defaultStatus,
        tanggal: item.tanggal || ''
      });
    }
    return list;
  };

  useEffect(() => {
    if (isEditMode) {
      const est = parseInputCurrency(budget.estimasiBudget);
      const akt = parseInputCurrency(budget.aktualBudget);
      const baseCost = akt > 0 ? akt : est;

      const count = parseInt(budget.jumlahTermin, 10) || (budget.terminList && budget.terminList.length) || 1;
      
      let loadedTermins = [];
      if (budget.terminList && Array.isArray(budget.terminList) && budget.terminList.length > 0) {
        loadedTermins = generateDefaultTermins(count, budget.terminList, budget.status);
      } else {
        const sudah = parseInputCurrency(budget.sudahDibayarkan);
        const um = parseInputCurrency(budget.uangMuka);
        const initialNominal = (sudah + um) > 0 ? (sudah + um) : '';
        const initialStatus = budget.status === 'LUNAS' || (sudah + um) > 0 ? 'SUDAH' : 'BELUM';
        loadedTermins = generateDefaultTermins(count, [
          { label: count === 1 ? 'Termin 1 (Pelunasan)' : 'Termin 1 (DP)', nominal: initialNominal, status: initialStatus, tanggal: budget.jatuhTempo || '' }
        ], budget.status);
      }

      setTerminList(loadedTermins);

      const paidSum = loadedTermins.reduce((acc, curr) => acc + (curr.status === 'SUDAH' ? parseInputCurrency(curr.nominal) : 0), 0);
      const calculatedSisa = Math.max(0, baseCost - paidSum);

      setFormData({
        itemNumber: budget.itemNumber || 1,
        itemName: budget.itemName || '',
        status: budget.status || 'BELUM',
        paidBy: budget.paidBy || 'BERSAMA',
        estimasiBudget: formatInputCurrency(budget.estimasiBudget),
        aktualBudget: formatInputCurrency(budget.aktualBudget),
        jumlahTermin: count,
        sisaPembayaran: formatInputCurrency(budget.sisaPembayaran !== undefined && budget.sisaPembayaran !== null ? budget.sisaPembayaran : calculatedSisa),
        jatuhTempo: budget.jatuhTempo || '',
        remarks: budget.remarks || ''
      });
    } else {
      // Adding new budget item
      setFormData({
        itemNumber: budget?.itemNumber || 1,
        itemName: '',
        status: 'BELUM',
        paidBy: 'BERSAMA',
        estimasiBudget: '',
        aktualBudget: '',
        jumlahTermin: 1,
        sisaPembayaran: '',
        jatuhTempo: '',
        remarks: ''
      });
      setTerminList([
        { label: 'Termin 1 (Pelunasan)', nominal: '', status: 'BELUM', tanggal: '' }
      ]);
    }
  }, [budget]);

  const recalcSisaAndTotals = (newTermins, currentFormData) => {
    const est = parseInputCurrency(currentFormData.estimasiBudget);
    const akt = parseInputCurrency(currentFormData.aktualBudget);
    const baseCost = akt > 0 ? akt : est;

    const paidSum = newTermins.reduce((acc, curr) => {
      return acc + (curr.status === 'SUDAH' ? parseInputCurrency(curr.nominal) : 0);
    }, 0);

    const autoSisa = Math.max(0, baseCost - paidSum);
    return formatInputCurrency(autoSisa);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'status') {
      let updatedTermins = [...terminList];
      if (value === 'LUNAS') {
        const est = parseInputCurrency(formData.estimasiBudget);
        const akt = parseInputCurrency(formData.aktualBudget);
        const total = akt > 0 ? akt : est;
        if (updatedTermins.length === 1 && total > 0 && !parseInputCurrency(updatedTermins[0].nominal)) {
          updatedTermins[0].nominal = formatInputCurrency(total);
        }
        updatedTermins = updatedTermins.map(t => ({ ...t, status: 'SUDAH' }));
      } else if (value === 'BELUM') {
        updatedTermins = updatedTermins.map(t => ({ ...t, status: 'BELUM' }));
      }
      setTerminList(updatedTermins);
      setFormData(prev => {
        const updated = { ...prev, status: value };
        updated.sisaPembayaran = recalcSisaAndTotals(updatedTermins, updated);
        return updated;
      });
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCurrencyChange = (name, rawVal) => {
    const formattedVal = formatInputCurrency(rawVal);
    setFormData(prev => {
      const updated = { ...prev, [name]: formattedVal };
      updated.sisaPembayaran = recalcSisaAndTotals(terminList, updated);
      return updated;
    });
  };

  const handleTerminCountChange = (newCountStr) => {
    const count = Math.min(6, Math.max(1, parseInt(newCountStr, 10) || 1));
    const newTermins = generateDefaultTermins(count, terminList, formData.status);
    setTerminList(newTermins);
    setFormData(prev => {
      const updated = { ...prev, jumlahTermin: count };
      updated.sisaPembayaran = recalcSisaAndTotals(newTermins, updated);
      return updated;
    });
  };

  const handleTerminItemChange = (index, field, value) => {
    const updatedTermins = [...terminList];
    if (field === 'nominal') {
      updatedTermins[index].nominal = formatInputCurrency(value);
    } else {
      updatedTermins[index][field] = value;
    }
    setTerminList(updatedTermins);

    setFormData(prev => {
      const updatedSisa = recalcSisaAndTotals(updatedTermins, prev);
      const est = parseInputCurrency(prev.estimasiBudget);
      const akt = parseInputCurrency(prev.aktualBudget);
      const baseCost = akt > 0 ? akt : est;
      const totalPaid = updatedTermins.reduce((acc, curr) => acc + (curr.status === 'SUDAH' ? parseInputCurrency(curr.nominal) : 0), 0);
      
      let autoStatus = prev.status;
      if (baseCost > 0 && totalPaid >= baseCost) {
        autoStatus = 'LUNAS';
      } else if (totalPaid > 0) {
        autoStatus = 'DP';
      } else if (totalPaid === 0 && updatedTermins.every(t => t.status === 'BELUM')) {
        autoStatus = 'BELUM';
      }

      return {
        ...prev,
        status: autoStatus,
        sisaPembayaran: updatedSisa
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const parsedTermins = terminList.map(t => ({
      label: t.label,
      nominal: parseInputCurrency(t.nominal),
      status: t.status,
      tanggal: t.tanggal
    }));

    const totalSudahDibayar = parsedTermins.reduce(
      (sum, t) => sum + (t.status === 'SUDAH' ? t.nominal : 0),
      0
    );

    const firstDp = parsedTermins[0] && parsedTermins[0].status === 'SUDAH' ? parsedTermins[0].nominal : 0;
    const estVal = parseInputCurrency(formData.estimasiBudget);
    const aktVal = parseInputCurrency(formData.aktualBudget);
    const sisaVal = parseInputCurrency(formData.sisaPembayaran);

    const savePayload = {
      ...formData,
      itemNumber: parseInt(formData.itemNumber, 10) || 1,
      paidBy: formData.paidBy || 'BERSAMA',
      estimasiBudget: estVal,
      aktualBudget: aktVal,
      uangMuka: firstDp,
      sudahDibayarkan: totalSudahDibayar,
      sisaPembayaran: sisaVal,
      jumlahTermin: parseInt(formData.jumlahTermin, 10) || 1,
      terminList: parsedTermins
    };

    onSave(savePayload);
  };

  const inputType = isHidden ? "password" : "text";

  const totalPaidSum = terminList.reduce((acc, curr) => {
    return acc + (curr.status === 'SUDAH' ? parseInputCurrency(curr.nominal) : 0);
  }, 0);

  return createPortal(
    <div className={`fixed inset-0 w-screen h-[100dvh] bg-white md:bg-slate-900/50 md:backdrop-blur-sm z-[99999] flex flex-col md:items-center md:justify-center md:p-4 overflow-hidden ${isClosing ? 'animate-slide-right' : 'animate-slide-left'}`}>
      <div className="w-full h-full md:max-w-lg md:h-auto md:max-h-[90vh] md:rounded-3xl md:border md:border-emerald-100 md:shadow-2xl md:bg-white flex flex-col overflow-hidden relative">
        {/* Top Header */}
        <div className="w-full px-4 py-3.5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0 shadow-xs z-10">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleClose}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors shrink-0 active:scale-95"
              aria-label="Kembali"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
            <div>
              <h2 className="text-base font-bold text-slate-800 leading-tight">
                {isEditMode ? 'Edit Item Budget' : 'Tambah Item Budget'}
              </h2>
              <p className="text-[11px] font-medium text-slate-400">
                {isEditMode ? 'Ubah rincian anggaran' : 'Masukkan rincian anggaran baru'}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form id="budgetForm" onSubmit={handleSubmit} className="flex-1 overflow-y-auto w-full p-4 sm:p-6 space-y-4 pb-28 sm:pb-8 custom-scrollbar">
          {/* Field 1: Nama Item */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Nama Item *
            </label>
            <input
              type="text"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              required
              className="w-full h-11 box-border min-w-0 px-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
              placeholder="Contoh: Catering Akad & Resepsi 500 Porsi"
            />
          </div>

          {/* Field: Ditanggung Oleh (Penanggung Jawab Pembayaran) */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Ditanggung Oleh (Penanggung Jawab) *
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paidBy: 'PRIA' }))}
                className={`py-2.5 px-2 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 border transition-all active:scale-95 ${
                  formData.paidBy === 'PRIA'
                    ? 'bg-blue-50 text-blue-700 border-blue-300 shadow-xs ring-2 ring-blue-500/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <img src="/icons/pria_3d.png" alt="" className="w-5 h-5 object-contain" />
                <span className="truncate">Pengantin Pria</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paidBy: 'WANITA' }))}
                className={`py-2.5 px-2 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 border transition-all active:scale-95 ${
                  formData.paidBy === 'WANITA'
                    ? 'bg-rose-50 text-rose-700 border-rose-300 shadow-xs ring-2 ring-rose-500/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <img src="/icons/cewe_3d.png" alt="" className="w-5 h-5 object-contain" />
                <span className="truncate">Pengantin Cewe</span>
              </button>

              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, paidBy: 'BERSAMA' }))}
                className={`py-2.5 px-2 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 border transition-all active:scale-95 ${
                  formData.paidBy === 'BERSAMA'
                    ? 'bg-emerald-50 text-[#16a34a] border-emerald-300 shadow-xs ring-2 ring-emerald-500/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <img src="/icons/bersama_3d.png" alt="" className="w-5 h-5 object-contain" />
                <span className="truncate">Bersama</span>
              </button>
            </div>
          </div>

          {/* Estimasi & Aktual Budget Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="min-w-0">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Estimasi Budget (Rp) *
              </label>
              <div className="relative flex items-center min-w-0">
                <span className="absolute left-3.5 text-xs font-bold text-slate-400">
                  Rp
                </span>
                <input
                  type={inputType}
                  inputMode="numeric"
                  name="estimasiBudget"
                  value={formData.estimasiBudget}
                  onChange={(e) => handleCurrencyChange('estimasiBudget', e.target.value)}
                  className="w-full h-11 box-border min-w-0 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
                  placeholder="25.000.000"
                  required
                />
              </div>
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Aktual / Biaya Real (Rp)
              </label>
              <div className="relative flex items-center min-w-0">
                <span className="absolute left-3.5 text-xs font-bold text-slate-400">
                  Rp
                </span>
                <input
                  type={inputType}
                  inputMode="numeric"
                  name="aktualBudget"
                  value={formData.aktualBudget}
                  onChange={(e) => handleCurrencyChange('aktualBudget', e.target.value)}
                  className="w-full h-11 box-border min-w-0 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
                  placeholder="Opsional (harga deal)"
                />
              </div>
            </div>
          </div>

          {/* Status Pembayaran */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Status Pembayaran
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full h-11 box-border min-w-0 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
            >
              <option value="BELUM">BELUM BAYAR</option>
              <option value="DP">DP (Cicilan)</option>
              <option value="LUNAS">LUNAS</option>
            </select>
          </div>

          {/* Skema Pembayaran (Termin) */}
          <div className="bg-slate-50/70 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 space-y-3.5 min-w-0">
            <div className="flex items-center justify-between min-w-0 gap-2">
              <div className="min-w-0 flex-1">
                <label className="block text-xs font-extrabold text-slate-800 uppercase tracking-wide truncate">
                  Skema Pembayaran (Termin)
                </label>
                <p className="text-[11px] text-slate-400 font-medium truncate">
                  Atur cicilan DP atau pelunasan (1–6 Termin)
                </p>
              </div>
              <div className="flex items-center bg-white rounded-xl border border-slate-200 p-0.5 shadow-2xs shrink-0">
                <button
                  type="button"
                  onClick={() => handleTerminCountChange(formData.jumlahTermin - 1)}
                  className="w-7 h-7 rounded-lg text-slate-600 hover:bg-slate-100 active:scale-95 font-extrabold text-sm flex items-center justify-center transition-all"
                  aria-label="Kurangi Termin"
                >
                  -
                </button>
                <span className="text-xs font-extrabold text-slate-800 px-2 text-center select-none">
                  {formData.jumlahTermin}x
                </span>
                <button
                  type="button"
                  onClick={() => handleTerminCountChange(formData.jumlahTermin + 1)}
                  className="w-7 h-7 rounded-lg text-slate-600 hover:bg-slate-100 active:scale-95 font-extrabold text-sm flex items-center justify-center transition-all"
                  aria-label="Tambah Termin"
                >
                  +
                </button>
              </div>
            </div>

            {/* List Termin Items Input Cards */}
            <div className="space-y-3 min-w-0">
              {terminList.map((t, idx) => (
                <div key={idx} className="bg-white p-3 sm:p-3.5 rounded-xl border border-slate-200/80 shadow-xs space-y-3 min-w-0 overflow-hidden">
                  <div className="flex items-center justify-between min-w-0 gap-2">
                    <input
                      type="text"
                      value={t.label}
                      onChange={(e) => handleTerminItemChange(idx, 'label', e.target.value)}
                      className="text-xs font-bold text-slate-800 bg-transparent hover:bg-slate-50 focus:bg-slate-50 focus:outline-none rounded-md px-1.5 py-1 border border-transparent focus:border-slate-200 transition-all min-w-0 flex-1 truncate"
                    />
                    <button
                      type="button"
                      onClick={() => handleTerminItemChange(idx, 'status', t.status === 'SUDAH' ? 'BELUM' : 'SUDAH')}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-all active:scale-95 flex items-center space-x-1.5 shrink-0 ${
                        t.status === 'SUDAH'
                          ? 'bg-emerald-50 text-[#2E8B57] border-emerald-200/80'
                          : 'bg-slate-100 text-slate-500 border-slate-200'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${t.status === 'SUDAH' ? 'bg-[#2E8B57]' : 'bg-slate-400'}`} />
                      <span>{t.status === 'SUDAH' ? 'SUDAH BAYAR' : 'BELUM BAYAR'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0">
                    <div className="min-w-0">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Nominal (Rp)
                      </label>
                      <input
                        type={inputType}
                        inputMode="numeric"
                        value={t.nominal}
                        onChange={(e) => handleTerminItemChange(idx, 'nominal', e.target.value)}
                        placeholder="0"
                        className="w-full h-10 box-border min-w-0 px-3 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[11px] font-bold text-slate-500">
                          Tanggal Bayar
                        </label>
                        {t.tanggal && (
                          <button
                            type="button"
                            onClick={() => handleTerminItemChange(idx, 'tanggal', '')}
                            className="text-[10px] font-bold text-rose-500 hover:underline flex items-center space-x-0.5"
                            title="Hapus Tanggal"
                          >
                            <RotateCcw className="w-2.5 h-2.5" />
                            <span>Reset</span>
                          </button>
                        )}
                      </div>
                      <input
                        type="date"
                        value={t.tanggal}
                        onChange={(e) => handleTerminItemChange(idx, 'tanggal', e.target.value)}
                        className="w-full max-w-full h-10 box-border min-w-0 px-3 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Paid Summary Indicator */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-200/60 px-1 text-xs min-w-0">
              <span className="font-bold text-slate-600">Total Sudah Dibayar:</span>
              <span className="font-extrabold text-[#2E8B57] text-sm">
                {formatCurrency(totalPaidSum, isHidden)}
              </span>
            </div>
          </div>

          {/* Field 5: Sisa Pembayaran */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Sisa Pembayaran Belum Lunas (Rp)
            </label>
            <div className="relative flex items-center min-w-0">
              <span className="absolute left-3.5 text-xs font-bold text-slate-400">
                Rp
              </span>
              <input
                type={inputType}
                inputMode="numeric"
                name="sisaPembayaran"
                value={formData.sisaPembayaran}
                onChange={(e) => handleCurrencyChange('sisaPembayaran', e.target.value)}
                className="w-full h-11 box-border min-w-0 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
                placeholder="Auto-calculated dari termin..."
              />
            </div>
          </div>

          {/* Field 6: Remarks / Notes */}
          <div className="min-w-0">
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Catatan / Info Rekening
            </label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              rows="3"
              className="w-full p-4 bg-slate-50/80 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white focus:border-[#2E8B57] focus:outline-none transition-all"
              placeholder="Catatan nomor rekening, invoice, atau rincian..."
            />
          </div>
        </form>

        {/* Clean Fixed Action Bar (Batal & Simpan) */}
        <div className="w-full bg-white border-t border-slate-100 p-3.5 sm:p-4 shrink-0 shadow-lg z-20">
          <div className="max-w-lg mx-auto flex items-center space-x-3 w-full">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-3 px-4 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 rounded-full font-bold text-xs transition-all text-center"
            >
              Batal
            </button>
            <button
              type="submit"
              form="budgetForm"
              className="flex-1 py-3 px-4 bg-[#2E8B57] hover:bg-[#237346] active:scale-95 text-white rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Simpan</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
