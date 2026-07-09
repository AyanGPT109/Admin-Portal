document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('patients-tbody');
  if (!tbody) return;

  tbody.innerHTML = APP_DATA.patients.map(p => `
    <tr data-id="${p.id}" data-status="${p.status.toLowerCase().replace(/ /g, '-')}">
      <td style="font-weight:500">${p.id}</td>
      <td>${p.assignedDoctor}</td>
      <td><span class="badge ${getStatusBadgeClass(p.status)}">${p.status}</span></td>
      <td style="color:var(--slate-500)">${p.lastUpdated}</td>
      <td style="color:var(--slate-500)">${p.registrationDate}</td>
    </tr>
  `).join('');

  const search = document.getElementById('patient-search');
  const status = document.getElementById('patient-status');

  function filterPatients() {
    const q = search.value.toLowerCase();
    const s = status.value;
    let visible = 0;

    tbody.querySelectorAll('tr').forEach(row => {
      const matchQ = row.dataset.id.toLowerCase().includes(q);
      const matchS = s === 'all' || row.dataset.status === s;
      const show = matchQ && matchS;
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    document.getElementById('patient-count').textContent = visible;
    document.getElementById('patient-showing').textContent = visible;
  }

  search.addEventListener('input', filterPatients);
  status.addEventListener('change', filterPatients);
});
