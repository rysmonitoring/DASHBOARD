// ============================================================================
// MODUL APPROVAL VIP, 32 ATURAN PORTAL VIP, REL KERETA U-TURN TOP-DOWN (1-32),
// KONTAK WA PIC PLN & VENDOR, + NOTIF TELEGRAM & WHATSAPP
// ============================================================================

window.dataMasterApproval = [];
window.dataPICPLN = [];
window.dataPICVendor = [];
let indexCheckpointAktif = 0;
let tabApprovalAktif = 'PLN';

const WA_GATEWAY_TOKEN = '';

const ATURAN_32_PORTAL_VIP = [
  { no: 1, update: "Hardcopy Belum diterima di KU", latest: "Persetujuan User Sudah Disetujui", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 2, update: "Hardcopy Belum diterima di KU", latest: "Rekomendasi Pembayaran Sudah Diverifikasi", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 3, update: "Menunggu Pembayaran", latest: "Tagihan sudah Diverifikasi di Keuangan Pusat", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 4, update: "Menunggu Pembayaran", latest: "Rekomendasi Pembayaran Sudah Disetujui", hardcopy: "Hardcopy Tagihan Sudah Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 5, update: "Menunggu Pembayaran", latest: "Rekomendasi Pembayaran Sudah Disetujui", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 6, update: "Menunggu Persetujuan Harcopy (User TL Keu)", latest: "Rekomendasi Pembayaran Sudah Disetujui", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 7, update: "Menunggu Persetujuan MUP3", latest: "Persetujuan User Sudah Diverifikasi", hardcopy: "-", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 8, update: "Menunggu Verifikasi PLN Pusat", latest: "Persetujuan User Sudah Disetujui", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 9, update: "Pengajuan Tagihan Oleh Vendor", latest: "Dokumen Tagihan Sudah Disubmit", hardcopy: "-", tax: "-" },
  { no: 10, update: "Pengajuan Tagihan Oleh Vendor", latest: "Dokumen Tagihan Sedang Didraf", hardcopy: "-", tax: "-" },
  { no: 11, update: "Persetujuan User Perlu Di periksa kembali", latest: "Persetujuan User Perlu Diperiksa Kembali", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 12, update: "Persetujuan User Sedang di Draft (User TL - Berkas tagihan baru)", latest: "Persetujuan User Sedang Didraf", hardcopy: "-", tax: "-" },
  { no: 13, update: "Persetujuan User Sedang di Draft (User TL - Berkas tagihan baru)", latest: "Persetujuan User Sedang Didraf", hardcopy: "-", tax: "Informasi Pajak Belum Diverifikasi" },
  { no: 14, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Persetujuan User Perlu Diperbaharui", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Ditolak" },
  { no: 15, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Persetujuan User Sedang Didraf", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 16, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Persetujuan User Perlu Diperbaharui", hardcopy: "-", tax: "Informasi Pajak Ditolak" },
  { no: 17, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Tagihan Ditolak di Keuangan Pusat", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 18, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Persetujuan User Perlu Diperbaharui", hardcopy: "-", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 19, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Dokumen Tagihan Perlu Diperbaharui", hardcopy: "-", tax: "-" },
  { no: 20, update: "Persetujuan User Sudah Didraf (Menunggu Approve Asman Terkait)", latest: "Persetujuan User Sudah Didraf", hardcopy: "-", tax: "Informasi Pajak Belum Diverifikasi" },
  { no: 21, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Dokumen Tagihan Ditolak", hardcopy: "-", tax: "-" },
  { no: 22, update: "Tagihan Ditolak keuangan Pusat", latest: "Tagihan Ditolak di Keuangan Pusat", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 23, update: "Tagihan Ditolak keuangan Unit", latest: "Tagihan Ditolak di Keuangan Pusat", hardcopy: "Hardcopy Tagihan Ditolak", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 24, update: "Persetujuan Asman KU", latest: "Persetujuan User Sudah Disetujui", hardcopy: "Hardcopy Tagihan Sudah Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 25, update: "Menunggu Approval UID", latest: "Rekomendasi Pembayaran Sudah Didraf", hardcopy: "Hardcopy Tagihan Belum Diterima di Loket", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 26, update: "Persetujuan User Sedang di Draft (User TL - Pembaharuan berkas yang di tolak)", latest: "Persetujuan User Perlu Diperiksa Kembali", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 27, update: "Verifikasi TAX Admin (KU)", latest: "Persetujuan User Sudah Diverifikasi", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Belum Diverifikasi" },
  { no: 28, update: "Dokumen Tagihan Dibatalkan", latest: "Dokumen Tagihan Dibatalkan", hardcopy: "-", tax: "-" },
  { no: 29, update: "Terbayar", latest: "Pembayaran Lunas", hardcopy: "Hardcopy Tagihan Sudah Diverifikasi", tax: "Informasi Pajak Sudah Diverifikasi" },
  { no: 30, update: "Terbayar", latest: "Pembayaran Lunas", hardcopy: "-", tax: "-" },
  { no: 31, update: "Verifikasi TAX Admin (KU)", latest: "Persetujuan User Sudah Diverifikasi", hardcopy: "-", tax: "Informasi Pajak Belum Diverifikasi" },
  { no: 32, update: "Verifikasi TAX Admin (KU)", latest: "Persetujuan User Sudah Diverifikasi", hardcopy: "-", tax: "Informasi Pajak Sedang Diverifikasi" }
];

function normalisasiNomorWA(no) {
  let digits = String(no || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (digits.startsWith('8')) digits = '62' + digits;
  return digits;
}

function tentukanRanahNotifVIP(updateStatus) {
  const st = String(updateStatus || '').toLowerCase();
  const isRanahVendor =
    st.includes('pengajuan tagihan oleh vendor') ||
    st.includes('ditolak keuangan unit') ||
    st.includes('ditolak keuangan pusat') ||
    st.includes('hardcopy belum diterima di ku') ||
    st.includes('perlu diperbaharui') ||
    st.includes('dibatalkan');
  return isRanahVendor ? 'VENDOR' : 'PLN';
}

async function muatDataPIC() {
  const [resPln, resVen] = await Promise.all([
    db.from('master_pic_pln').select('*').order('nama_pln', { ascending: true }),
    db.from('master_pic_vendor').select('*').order('vendor_name', { ascending: true })
  ]);
  if (!resPln.error) window.dataPICPLN = resPln.data || [];
  if (!resVen.error) window.dataPICVendor = resVen.data || [];
  renderMasterApprovalAktif();
}

async function sinkronkanMasterDariVIP() {
  const existingPln = new Set((window.dataPICPLN || []).map(p => normalisasiNamaVendor(p.nama_pln)));
  const kandidatPln = new Set();

  (window.dataMasterApproval || []).forEach(m => {
    [m.requestor_user, m.status_approval].forEach(n => {
      const clean = String(n || '').trim().toUpperCase();
      if (clean && !clean.includes('TERBAYAR') && !clean.includes('VENDOR') && !clean.includes('PUSAT') && !clean.includes('UID')) {
        kandidatPln.add(clean);
      }
    });
  });

  const rowsPlnBaru = [...kandidatPln]
    .filter(nama => !existingPln.has(nama))
    .map(nama_pln => ({ nama_pln, jabatan_unit: 'Approver / Requestor VIP', no_wa: '' }));

  if (rowsPlnBaru.length > 0) {
    const { error } = await db.from('master_pic_pln').upsert(rowsPlnBaru, { onConflict: 'nama_pln' });
    if (error) { alert('Gagal sync PIC PLN: ' + error.message); return; }
  }

  const existingVen = new Set((window.dataPICVendor || []).map(v => normalisasiNamaVendor(v.vendor_name)));
  const kandidatVen = new Set(
    (window.dataVIP || []).map(r => normalisasiNamaVendor(r.vendor_name)).filter(Boolean)
  );

  const rowsVenBaru = [...kandidatVen]
    .filter(v => !existingVen.has(v))
    .map(vendor_name => ({ vendor_name, nama_pic: '-', no_wa: '' }));

  if (rowsVenBaru.length > 0) {
    const { error } = await db.from('master_pic_vendor').upsert(rowsVenBaru, { onConflict: 'vendor_name' });
    if (error) { alert('Gagal sync PIC Vendor: ' + error.message); return; }
  }

  await muatDataPIC();
  alert(`Sinkronisasi selesai: +${rowsPlnBaru.length} PIC PLN, +${rowsVenBaru.length} PIC Vendor.`);
}

function switchTabApproval(tab) {
  tabApprovalAktif = tab === 'VENDOR' ? 'VENDOR' : 'PLN';
  const isVendor = tabApprovalAktif === 'VENDOR';
  document.getElementById('panel-pic-pln')?.classList.toggle('hidden', isVendor);
  document.getElementById('panel-pic-vendor')?.classList.toggle('hidden', !isVendor);

  const btnPln = document.getElementById('tab-pic-pln');
  const btnVen = document.getElementById('tab-pic-vendor');
  if (btnPln) {
    btnPln.className = isVendor
      ? 'rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-bold text-zinc-300'
      : 'rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-bold text-white';
  }
  if (btnVen) {
    btnVen.className = isVendor
      ? 'rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white'
      : 'rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-1.5 text-xs font-bold text-zinc-300';
  }
  renderMasterApprovalAktif();
}

function bukaModalTambahPIC() {
  if (tabApprovalAktif === 'VENDOR') bukaModalEditPICVendor(null);
  else bukaModalEditPICPLN(null);
}

function renderMasterApprovalAktif() {
  renderTabelPICPLN();
  renderTabelPICVendor();
  renderTabelMasterApproval();
}

function renderTabelPICPLN() {
  const tbody = document.getElementById('tbody-pic-pln');
  if (!tbody) return;
  const kw = (document.getElementById('search-master-approval')?.value || '').toLowerCase();
  const list = (window.dataPICPLN || []).filter(p => !kw || `${p.nama_pln} ${p.jabatan_unit} ${p.no_wa}`.toLowerCase().includes(kw));
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="p-4 text-center text-zinc-500">Belum ada data PIC PLN. Klik "Sync Nama PLN & Vendor" atau "+ Tambah PIC PLN".</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(p => {
    const waClean = normalisasiNomorWA(p.no_wa);
    return `
      <tr class="hover:bg-zinc-900/80">
        <td class="p-2.5 font-semibold text-white">${p.nama_pln}</td>
        <td class="p-2.5 text-zinc-300">${p.jabatan_unit || '-'}</td>
        <td class="p-2.5 font-mono ${waClean ? 'text-emerald-400' : 'text-zinc-500'}">${p.no_wa || '-'}</td>
        <td class="p-2.5 flex gap-1.5">
          ${waClean ? `<a href="https://wa.me/${waClean}" target="_blank" class="rounded bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-500">WA</a>` : ''}
          <button onclick="bukaModalEditPICPLN(${p.id})" class="rounded bg-amber-600 px-2.5 py-1 text-[10px] font-bold text-white">✏️</button>
          <button onclick="hapusPICPLN(${p.id})" class="rounded bg-rose-700 px-2.5 py-1 text-[10px] font-bold text-white">🗑️</button>
        </td>
      </tr>
    `;
  }).join('');
}

function renderTabelPICVendor() {
  const tbody = document.getElementById('tbody-pic-vendor');
  if (!tbody) return;
  const kw = (document.getElementById('search-master-approval')?.value || '').toLowerCase();
  const list = (window.dataPICVendor || []).filter(v => !kw || `${v.vendor_name} ${v.nama_pic} ${v.no_wa}`.toLowerCase().includes(kw));
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="p-4 text-center text-zinc-500">Belum ada data PIC Vendor. Klik "Sync Nama PLN & Vendor" atau "+ Tambah PIC Vendor".</td></tr>`;
    return;
  }
  tbody.innerHTML = list.map(v => {
    const waClean = normalisasiNomorWA(v.no_wa);
    return `
      <tr class="hover:bg-zinc-900/80">
        <td class="p-2.5 font-semibold text-amber-300">${v.vendor_name}</td>
        <td class="p-2.5 text-white">${v.nama_pic || '-'}</td>
        <td class="p-2.5 font-mono ${waClean ? 'text-emerald-400' : 'text-zinc-500'}">${v.no_wa || '-'}</td>
        <td class="p-2.5 flex gap-1.5">
          ${waClean ? `<a href="https://wa.me/${waClean}" target="_blank" class="rounded bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-emerald-500">WA</a>` : ''}
          <button onclick="bukaModalEditPICVendor(${v.id})" class="rounded bg-amber-600 px-2.5 py-1 text-[10px] font-bold text-white">✏️</button>
          <button onclick="hapusPICVendor(${v.id})" class="rounded bg-rose-700 px-2.5 py-1 text-[10px] font-bold text-white">🗑️</button>
        </td>
      </tr>
    `;
  }).join('');
}

function bukaModalEditPICPLN(id = null) {
  const item = id ? (window.dataPICPLN || []).find(x => x.id === id) : null;
  document.getElementById('edit-modal-title').textContent = item ? 'Edit PIC PLN' : 'Tambah PIC PLN';
  const form = document.getElementById('edit-modal-form');
  form.innerHTML = `
    <div class="space-y-3">
      <div><label class="text-zinc-400 text-xs">Nama Pegawai / Approver PLN *</label><input type="text" id="pic-pln-nama" required value="${item ? item.nama_pln : ''}" placeholder="Contoh: MULIYA DEWI" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white uppercase" /></div>
      <div><label class="text-zinc-400 text-xs">Jabatan / Unit</label><input type="text" id="pic-pln-jabatan" value="${item ? item.jabatan_unit || '' : ''}" placeholder="Contoh: Asman KU / User TL" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white" /></div>
      <div><label class="text-zinc-400 text-xs">Nomor WhatsApp *</label><input type="text" id="pic-pln-wa" required value="${item ? item.no_wa || '' : ''}" placeholder="Contoh: 081234567890" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white font-mono" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="tutupEditModal()" class="rounded-lg bg-zinc-800 px-4 py-2 text-xs text-zinc-300">Batal</button>
        <button type="submit" class="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white">Simpan PIC PLN</button>
      </div>
    </div>
  `;
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const payload = {
      nama_pln: document.getElementById('pic-pln-nama').value.trim().toUpperCase(),
      jabatan_unit: document.getElementById('pic-pln-jabatan').value.trim(),
      no_wa: normalisasiNomorWA(document.getElementById('pic-pln-wa').value),
      updated_at: new Date().toISOString()
    };
    const res = item ? await db.from('master_pic_pln').update(payload).eq('id', item.id) : await db.from('master_pic_pln').insert([payload]);
    if (res.error) { alert('Gagal menyimpan PIC PLN: ' + res.error.message); return; }
    tutupEditModal();
    await muatDataPIC();
  };
  document.getElementById('edit-modal').classList.remove('hidden');
}

function bukaModalEditPICVendor(id = null) {
  const item = id ? (window.dataPICVendor || []).find(x => x.id === id) : null;
  document.getElementById('edit-modal-title').textContent = item ? 'Edit PIC Vendor' : 'Tambah PIC Vendor';
  const form = document.getElementById('edit-modal-form');
  const daftarVendorUnik = [...new Set((window.dataVIP || []).map(r => (r.vendor_name || '').trim().toUpperCase()).filter(Boolean))].sort();
  form.innerHTML = `
    <div class="space-y-3">
      <div>
        <label class="text-zinc-400 text-xs">Nama Vendor / PT *</label>
        <input type="text" id="pic-ven-pt" list="datalist-vendor-vip" required value="${item ? item.vendor_name : ''}" placeholder="Contoh: PT BANGUN SEJAHTERA ABADIJAYA" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white uppercase" />
        <datalist id="datalist-vendor-vip">${daftarVendorUnik.map(v => `<option value="${v}"></option>`).join('')}</datalist>
      </div>
      <div><label class="text-zinc-400 text-xs">Nama PIC Vendor *</label><input type="text" id="pic-ven-nama" required value="${item ? item.nama_pic || '' : ''}" placeholder="Contoh: Budi Santoso" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white" /></div>
      <div><label class="text-zinc-400 text-xs">Nomor WhatsApp *</label><input type="text" id="pic-ven-wa" required value="${item ? item.no_wa || '' : ''}" placeholder="Contoh: 081234567890" class="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2 text-white font-mono" /></div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="tutupEditModal()" class="rounded-lg bg-zinc-800 px-4 py-2 text-xs text-zinc-300">Batal</button>
        <button type="submit" class="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white">Simpan PIC Vendor</button>
      </div>
    </div>
  `;
  form.onsubmit = async (ev) => {
    ev.preventDefault();
    const payload = {
      vendor_name: document.getElementById('pic-ven-pt').value.trim().toUpperCase(),
      nama_pic: document.getElementById('pic-ven-nama').value.trim(),
      no_wa: normalisasiNomorWA(document.getElementById('pic-ven-wa').value),
      updated_at: new Date().toISOString()
    };
    const res = item ? await db.from('master_pic_vendor').update(payload).eq('id', item.id) : await db.from('master_pic_vendor').insert([payload]);
    if (res.error) { alert('Gagal menyimpan PIC Vendor: ' + res.error.message); return; }
    tutupEditModal();
    await muatDataPIC();
  };
  document.getElementById('edit-modal').classList.remove('hidden');
}

async function hapusPICPLN(id) {
  if (!confirm('Hapus PIC PLN ini?')) return;
  await db.from('master_pic_pln').delete().eq('id', id);
  await muatDataPIC();
}

async function hapusPICVendor(id) {
  if (!confirm('Hapus PIC Vendor ini?')) return;
  await db.from('master_pic_vendor').delete().eq('id', id);
  await muatDataPIC();
}

async function kirimNotifWAPIC(noWa, pesanText) {
  const target = normalisasiNomorWA(noWa);
  if (!target) return;
  if (WA_GATEWAY_TOKEN) {
    try {
      await fetch('https://api.fonnte.com/send', {
        method: 'POST',
        headers: { Authorization: WA_GATEWAY_TOKEN },
        body: new URLSearchParams({ target, message: pesanText })
      });
      return;
    } catch (e) {
      console.warn('WA Gateway gagal, fallback ke wa.me:', e);
    }
  }
  window.open(`https://wa.me/${target}?text=${encodeURIComponent(pesanText)}`, '_blank');
}

function cariPICPLNCerdas(approverTujuan, requestor) {
  const candidates = [approverTujuan, requestor]
    .map(s => normalisasiNamaVendor(s))
    .filter(Boolean);

  for (const key of candidates) {
    const exact = (window.dataPICPLN || []).find(p => normalisasiNamaVendor(p.nama_pln) === key);
    if (exact) return exact;
  }
  for (const key of candidates) {
    const partial = (window.dataPICPLN || []).find(p => {
      const dbName = normalisasiNamaVendor(p.nama_pln);
      return dbName && (dbName.includes(key) || key.includes(dbName));
    });
    if (partial) return partial;
  }
  return null;
}

function cariPICVendorDariPT(vendorName) {
  const key = normalisasiNamaVendor(vendorName);
  if (!key) return null;
  return (window.dataPICVendor || []).find(v => normalisasiNamaVendor(v.vendor_name) === key) || null;
}

function cariIndexCheckpointTerdekat(rowData) {
  const lat = (rowData.latest_submission_status || '').trim().toLowerCase();
  const hc = (rowData.hardcopy_submission_status || '').trim().toLowerCase();
  const tax = (rowData.tax_verification_status || '').trim().toLowerCase();
  const bpm = typeof tentukanStatusBPM === 'function' ? tentukanStatusBPM(rowData) : { updateStatus: '' };
  const upd = (bpm.updateStatus || '').trim().toLowerCase();
  const exactIdx = ATURAN_32_PORTAL_VIP.findIndex(a => a.latest.toLowerCase() === lat && (a.hardcopy || '-').toLowerCase() === (hc || '-') && (a.tax || '-').toLowerCase() === (tax || '-'));
  if (exactIdx !== -1) return exactIdx;
  const updLatIdx = ATURAN_32_PORTAL_VIP.findIndex(a => a.update.toLowerCase() === upd && a.latest.toLowerCase() === lat);
  if (updLatIdx !== -1) return updLatIdx;
  const updIdx = ATURAN_32_PORTAL_VIP.findIndex(a => a.update.toLowerCase() === upd);
  return updIdx !== -1 ? updIdx : 0;
}

function dapatkanAturanCheckpoint(idx) {
  return ATURAN_32_PORTAL_VIP[Math.max(0, Math.min(ATURAN_32_PORTAL_VIP.length - 1, idx))];
}

function cekTahapAksiVendor(updateStatus) {
  const st = (updateStatus || '').trim().toLowerCase();
  if (st.includes('pengajuan tagihan oleh vendor')) return { isAksiVendor: true, kode: 'PENGAJUAN_VENDOR', judulCeklis: 'Saya menyatakan dokumen pengajuan tagihan telah disubmit lengkap di VIP', keterangan: 'Centang kotak ini jika Anda sudah menyelesaikan proses submit pengajuan tagihan pada Portal VIP.' };
  if (st.includes('ditolak keuangan unit')) return { isAksiVendor: true, kode: 'REVISI_KEU_UNIT', judulCeklis: 'Saya menyatakan berkas yang ditolak Keuangan Unit telah diperbaiki & diajukan kembali', keterangan: 'Centang kotak ini setelah perbaikan berkas selesai diunggah ulang.' };
  if (st.includes('ditolak keuangan pusat')) return { isAksiVendor: true, kode: 'REVISI_KEU_PUSAT', judulCeklis: 'Saya menyatakan berkas yang ditolak Keuangan Pusat telah diperbaiki & diajukan kembali', keterangan: 'Centang kotak ini setelah revisi penolakan Keuangan Pusat selesai diajukan kembali.' };
  if (st.includes('hardcopy belum diterima di ku')) return { isAksiVendor: true, kode: 'KIRIM_HARDCOPY', judulCeklis: 'Saya menyatakan berkas hardcopy fisik telah dikirim/diserahkan ke loket KU UP3 Muara Bungo', keterangan: 'Centang kotak ini jika dokumen fisik (hardcopy) sudah diserahkan ke bagian Keuangan Unit.' };
  return { isAksiVendor: false, kode: '', judulCeklis: '', keterangan: '' };
}

function cariNamaStatusApproval(updateStatus, requestor) {
  const st = (updateStatus || '').trim().toLowerCase();
  const req = (requestor || '').trim().toLowerCase();
  if (st.includes('terbayar')) return 'Selesai (Terbayar)';
  if (st.includes('pengajuan tagihan oleh vendor')) return 'Vendor Pelaksana';
  if (st.includes('ditolak keuangan unit')) return 'Vendor (Revisi Keuangan Unit)';
  if (st.includes('ditolak keuangan pusat')) return 'Vendor (Revisi Keuangan Pusat)';
  if (st.includes('verifikasi pln pusat')) return 'PLN Keuangan Pusat';
  if (st.includes('approval uid')) return 'UID S2JB';
  if (st.includes('menunggu pembayaran')) return 'Antrean Pembayaran Pusat';
  if (st.includes('dibatalkan')) return 'Dibatalkan';
  const list = window.dataMasterApproval || [];
  const exactMatch = list.find(m => m.update_status.trim().toLowerCase() === st && m.requestor_user.trim() !== '' && m.requestor_user.trim().toLowerCase() === req);
  if (exactMatch) return exactMatch.status_approval;
  const generalMatch = list.find(m => m.update_status.trim().toLowerCase() === st && m.requestor_user.trim() === '');
  if (generalMatch) return generalMatch.status_approval;
  return requestor ? requestor.trim() : 'Menunggu Tindak Lanjut';
}

function sinkronkanFormDenganCheckpoint(rowAsli, idxCPBaru) {
  indexCheckpointAktif = Math.max(0, Math.min(ATURAN_32_PORTAL_VIP.length - 1, idxCPBaru));
  const aturan = dapatkanAturanCheckpoint(indexCheckpointAktif);
  const elLatest = document.getElementById('ed-vip-latest');
  const elHardcopy = document.getElementById('ed-vip-hardcopy');
  const elTax = document.getElementById('ed-vip-tax');
  const elBerkas = document.getElementById('ed-vip-berkas');
  const elApproval = document.getElementById('ed-vip-approval');
  const reqVal = (document.getElementById('ed-vip-requestor')?.value || rowAsli.requestor || '').trim();
  if (elLatest) elLatest.value = aturan.latest || '-';
  if (elHardcopy) elHardcopy.value = aturan.hardcopy || '-';
  if (elTax) elTax.value = aturan.tax || '-';
  if (elBerkas) elBerkas.value = aturan.update.toLowerCase() === 'terbayar' ? 'Selesai / Terbayar' : aturan.update;
  if (elApproval) elApproval.value = cariNamaStatusApproval(aturan.update, reqVal);
  if (typeof perbaruiPreviewStatusModalVIP === 'function') perbaruiPreviewStatusModalVIP(rowAsli, aturan.update);
  renderGrafikTimelineKontrak(rowAsli.submission_number, rowAsli, aturan);
}

function hitungKoordinat32PetakU() {
  const titik = [], cols = 8, xStart = 72, xStep = 122, yRows = [52, 132, 212, 292];
  for (let i = 0; i < 32; i++) {
    const row = Math.floor(i / cols), colInRow = i % cols;
    const col = row % 2 === 0 ? colInRow : (cols - 1 - colInRow);
    titik.push({ idx: i, no: i + 1, x: xStart + col * xStep, y: yRows[row], row, arah: row % 2 === 0 ? 1 : -1 });
  }
  return titik;
}

function bangunPathRelPetakU(titikList) {
