import { supabase, isSupabaseConfigured } from '../../../services/supabaseClient';
import { SAMPLE_BUDGETS, getCleanTemplateBudgets } from '../../../utils/sampleData';

const isFullSampleUser = (userId) => {
  if (!userId || userId === 'default' || userId === 'dummy-user-shivaraka-123' || userId.includes('shivaraka')) {
    return true;
  }
  return false;
};

const encodeRemarks = (remarksText, paidBy, jumlahTermin, terminList) => {
  return JSON.stringify({
    text: remarksText || '',
    paidBy: paidBy || 'BERSAMA',
    jumlahTermin: jumlahTermin || 1,
    terminList: Array.isArray(terminList) ? terminList : []
  });
};

const decodeRemarks = (rawRemarks) => {
  if (!rawRemarks) return { text: '', paidBy: 'BERSAMA', jumlahTermin: 1, terminList: [] };
  if (typeof rawRemarks === 'object') return rawRemarks;
  try {
    const parsed = JSON.parse(rawRemarks);
    if (parsed && typeof parsed === 'object' && ('paidBy' in parsed || 'text' in parsed || 'terminList' in parsed)) {
      return {
        text: parsed.text || '',
        paidBy: parsed.paidBy || 'BERSAMA',
        jumlahTermin: parsed.jumlahTermin || (Array.isArray(parsed.terminList) ? parsed.terminList.length : 1),
        terminList: Array.isArray(parsed.terminList) ? parsed.terminList : []
      };
    }
  } catch (e) {}
  return { text: String(rawRemarks), paidBy: 'BERSAMA', jumlahTermin: 1, terminList: [] };
};

const getLocalData = (userId = 'default') => {
  try {
    const raw = localStorage.getItem(`seruna_budgets_${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }

    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    if (isSpecialPhase || !isFullSampleUser(userId)) {
      return [];
    }

    localStorage.setItem(`seruna_budgets_${userId}`, JSON.stringify(SAMPLE_BUDGETS));
    return SAMPLE_BUDGETS;
  } catch (e) {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');
    if (isSpecialPhase || !isFullSampleUser(userId)) return [];
    return SAMPLE_BUDGETS;
  }
};

const setLocalData = (userId = 'default', items) => {
  try {
    localStorage.setItem(`seruna_budgets_${userId}`, JSON.stringify(items));
  } catch (e) {}
};

export const budgetService = {
  async getAll(userId = 'default') {
    const isSpecialPhase = userId.includes('_lamaran') || userId.includes('_after_wedding');

    if (isSupabaseConfigured) {
      try {
        const { data, error } = await supabase
          .from('budgets')
          .select('*')
          .eq('user_id', userId)
          .order('item_number', { ascending: true });

        if (!error && data) {
          const localItems = getLocalData(userId);
          const localMap = new Map(localItems.map(item => [String(item.id), item]));

          const formatted = data.map(item => {
            const localMatch = localMap.get(String(item.id));
            const meta = decodeRemarks(item.remarks);

            const paidByVal = item.paid_by || item.paidBy || meta.paidBy || localMatch?.paidBy || 'BERSAMA';
            const remarksText = meta.text !== undefined ? meta.text : (item.remarks || localMatch?.remarks || '');
            const terminList = (meta.terminList && meta.terminList.length > 0) ? meta.terminList : (localMatch?.terminList || []);
            const jumlahTermin = meta.jumlahTermin || localMatch?.jumlahTermin || (terminList.length || 1);

            return {
              id: item.id,
              userId: item.user_id,
              itemNumber: item.item_number,
              itemName: item.item_name,
              estimasiBudget: Number(item.estimasi_budget) || 0,
              aktualBudget: Number(item.aktual_budget) || 0,
              uangMuka: Number(item.uang_muka) || 0,
              sudahDibayarkan: Number(item.sudah_dibayarkan) || 0,
              sisaPembayaran: Number(item.sisa_pembayaran) || 0,
              jatuhTempo: item.jatuh_tempo || '',
              status: item.status || 'BELUM',
              paidBy: paidByVal,
              jumlahTermin: jumlahTermin,
              terminList: terminList,
              remarks: remarksText
            };
          });

          const supabaseIds = new Set(data.map(item => String(item.id)));
          const localOnlyItems = localItems.filter(item => !supabaseIds.has(String(item.id)));
          const finalResult = [...formatted, ...localOnlyItems];

          if (!isSpecialPhase && isFullSampleUser(userId) && finalResult.length === 0) {
            const seedPayload = SAMPLE_BUDGETS.map(item => ({
              user_id: userId,
              item_number: item.itemNumber,
              item_name: item.itemName,
              estimasi_budget: item.estimasiBudget,
              aktual_budget: item.aktualBudget,
              uang_muka: 0,
              sudah_dibayarkan: item.sudahDibayarkan,
              sisa_pembayaran: item.sisaPembayaran,
              status: item.status,
              remarks: encodeRemarks(item.remarks || '', item.paidBy || 'BERSAMA', 1, [])
            }));
            const { data: seededData } = await supabase
              .from('budgets')
              .insert(seedPayload)
              .select();

            if (seededData && seededData.length > 0) {
              const formattedSeeded = seededData.map(item => {
                const meta = decodeRemarks(item.remarks);
                return {
                  id: item.id,
                  userId: item.user_id,
                  itemNumber: item.item_number,
                  itemName: item.item_name,
                  estimasiBudget: Number(item.estimasi_budget) || 0,
                  aktualBudget: Number(item.aktual_budget) || 0,
                  uangMuka: Number(item.uang_muka) || 0,
                  sudahDibayarkan: Number(item.sudah_dibayarkan) || 0,
                  sisaPembayaran: Number(item.sisa_pembayaran) || 0,
                  jatuhTempo: item.jatuh_tempo || '',
                  status: item.status || 'BELUM',
                  paidBy: meta.paidBy || 'BERSAMA',
                  jumlahTermin: meta.jumlahTermin || 1,
                  terminList: meta.terminList || [],
                  remarks: meta.text || ''
                };
              });
              setLocalData(userId, formattedSeeded);
              return formattedSeeded;
            }
          }

          setLocalData(userId, finalResult);
          return finalResult;
        }
      } catch (err) {
        console.warn('Supabase fetch failed for budgets:', err);
      }
    }
    return getLocalData(userId);
  },

  async create(userId = 'default', budgetData) {
    const encodedRemarks = encodeRemarks(
      budgetData.remarks,
      budgetData.paidBy,
      budgetData.jumlahTermin,
      budgetData.terminList
    );

    if (isSupabaseConfigured) {
      try {
        const payload = {
          user_id: userId,
          item_number: parseInt(budgetData.itemNumber, 10) || 1,
          item_name: budgetData.itemName,
          estimasi_budget: parseFloat(budgetData.estimasiBudget) || 0,
          aktual_budget: parseFloat(budgetData.aktualBudget) || 0,
          uang_muka: parseFloat(budgetData.uangMuka) || 0,
          sudah_dibayarkan: parseFloat(budgetData.sudahDibayarkan) || 0,
          sisa_pembayaran: parseFloat(budgetData.sisaPembayaran) || 0,
          jatuh_tempo: budgetData.jatuhTempo || null,
          status: budgetData.status || 'BELUM',
          remarks: encodedRemarks
        };

        const { data, error } = await supabase
          .from('budgets')
          .insert([payload])
          .select();

        if (!error && data && data[0]) {
          const newItem = {
            id: data[0].id,
            userId,
            ...budgetData,
            createdAt: new Date().toISOString()
          };
          const items = getLocalData(userId);
          setLocalData(userId, [...items, newItem]);
          return newItem;
        } else if (error) {
          console.error('Supabase create budget returned error:', error);
        }
      } catch (err) {
        console.error('Supabase create budget failed:', err);
      }
    }

    const items = getLocalData(userId);
    const newItem = {
      id: 'budget_' + Date.now(),
      userId,
      ...budgetData,
      createdAt: new Date().toISOString()
    };
    const updated = [...items, newItem];
    setLocalData(userId, updated);
    return newItem;
  },

  async update(id, budgetData, userId = 'default') {
    const encodedRemarks = encodeRemarks(
      budgetData.remarks,
      budgetData.paidBy,
      budgetData.jumlahTermin,
      budgetData.terminList
    );

    if (isSupabaseConfigured) {
      try {
        const updatePayload = {
          item_number: parseInt(budgetData.itemNumber, 10) || 1,
          item_name: budgetData.itemName,
          estimasi_budget: parseFloat(budgetData.estimasiBudget) || 0,
          aktual_budget: parseFloat(budgetData.aktualBudget) || 0,
          uang_muka: parseFloat(budgetData.uangMuka) || 0,
          sudah_dibayarkan: parseFloat(budgetData.sudahDibayarkan) || 0,
          sisa_pembayaran: parseFloat(budgetData.sisaPembayaran) || 0,
          jatuh_tempo: budgetData.jatuhTempo || null,
          status: budgetData.status || 'BELUM',
          remarks: encodedRemarks
        };

        const { error } = await supabase
          .from('budgets')
          .update(updatePayload)
          .eq('id', id);

        if (error) {
          console.error('Supabase update budget error:', error);
        }
      } catch (err) {
        console.error('Supabase update budget failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.map(item => item.id === id ? { ...item, ...budgetData, updatedAt: new Date().toISOString() } : item);
    setLocalData(userId, updated);
    return { id, ...budgetData };
  },

  async delete(id, userId = 'default') {
    if (isSupabaseConfigured) {
      try {
        const { error } = await supabase.from('budgets').delete().eq('id', id);
        if (error) console.error('Supabase delete budget failed:', error);
      } catch (err) {
        console.error('Supabase delete budget failed:', err);
      }
    }

    const items = getLocalData(userId);
    const updated = items.filter(item => item.id !== id);
    setLocalData(userId, updated);
    return id;
  },

  calculateTotals(budgets) {
    const safeBudgets = budgets || [];
    const totalEstimasi = safeBudgets.reduce((sum, item) => 
      sum + (parseFloat(item.estimasiBudget) || 0), 0
    );
    const totalAktual = safeBudgets.reduce((sum, item) => 
      sum + (parseFloat(item.aktualBudget) || 0), 0
    );
    const totalDibayar = safeBudgets.reduce((sum, item) => 
      sum + (parseFloat(item.sudahDibayarkan) || 0), 0
    );
    const totalSisa = safeBudgets.reduce((sum, item) => 
      sum + (parseFloat(item.sisaPembayaran) || 0), 0
    );

    const totalByPayer = {
      PRIA: { estimasi: 0, me: 0, sisa: 0 },
      WANITA: { estimasi: 0, me: 0, sisa: 0 },
      BERSAMA: { estimasi: 0, me: 0, sisa: 0 }
    };

    safeBudgets.forEach(item => {
      const payer = item.paidBy || 'BERSAMA';
      if (!totalByPayer[payer]) {
        totalByPayer[payer] = { estimasi: 0, me: 0, sisa: 0 };
      }
      const est = parseFloat(item.estimasiBudget) || 0;
      const akt = parseFloat(item.aktualBudget) || 0;
      const sisa = parseFloat(item.sisaPembayaran) || 0;
      totalByPayer[payer].estimasi += est;
      totalByPayer[payer].me += (akt > 0 ? akt : est);
      totalByPayer[payer].sisa += sisa;
    });
    
    return {
      totalEstimasi,
      totalAktual,
      totalDibayar,
      totalSisa,
      selisih: totalEstimasi - totalAktual,
      totalByPayer
    };
  }
};

