document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const container = document.getElementById('doctor-detail-content');
  if (!container) return;

  const doctor = APP_DATA.doctorDetails[id];
  if (!doctor) {
    container.innerHTML = `
      <div class="not-found">
        <div>
          <h1>404</h1>
          <h2>Doctor Not Found</h2>
          <p>The doctor you're looking for doesn't exist.</p>
          <a href="doctors.html" class="btn btn-primary">${ICONS.arrowLeft} Back to Doctors</a>
        </div>
      </div>
    `;
    return;
  }

  document.title = `${doctor.name} — Healthcare Admin Portal`;

  container.innerHTML = `
    <div class="space-y">
      <div class="page-header">
        <div class="page-title">
          <h1>${doctor.name}</h1>
          <p>${doctor.specialty} · ${id}</p>
        </div>
        <a href="doctors.html" class="btn btn-outline">${ICONS.arrowLeft} Back to Doctors</a>
      </div>
      <div class="grid-4">
        <div class="card stat-card"><div class="card-body"><div class="stat-label">Assigned Cases</div><div class="stat-value">${doctor.assignedCases}</div></div></div>
        <div class="card stat-card"><div class="card-body"><div class="stat-label">Completed Reviews</div><div class="stat-value">${doctor.completedReviews}</div></div></div>
        <div class="card stat-card"><div class="card-body"><div class="stat-label">Avg Turnaround</div><div class="stat-value">${doctor.avgTurnaround}</div></div></div>
        <div class="card stat-card"><div class="card-body"><div class="stat-label">Status</div><div class="stat-value" style="font-size:1.25rem"><span class="badge ${getStatusBadgeClass(doctor.status)}">${doctor.status}</span></div></div></div>
      </div>
      <div class="tabs">
        <button class="tab-btn active" data-tab="overview" type="button">Overview</button>
        <button class="tab-btn" data-tab="performance" type="button">Performance</button>
        <button class="tab-btn" data-tab="notes" type="button">Notes</button>
      </div>
      <div id="tab-overview" class="tab-content active">
        <div class="card"><div class="card-header"><h3>Doctor Information</h3></div>
          <div class="card-body">
            <div class="form-grid-2">
              <div><label class="small">Email</label><p>${doctor.email}</p></div>
              <div><label class="small">Phone</label><p>${doctor.phone}</p></div>
              <div><label class="small">License Number</label><p>${doctor.license}</p></div>
              <div><label class="small">Licensing Authority</label><p>${doctor.licensingAuthority}</p></div>
              <div><label class="small">Years of Experience</label><p>${doctor.yearsExperience}</p></div>
              <div><label class="small">Location</label><p>${doctor.location}</p></div>
              <div><label class="small">Join Date</label><p>${doctor.joinDate}</p></div>
            </div>
          </div>
        </div>
      </div>
      <div id="tab-performance" class="tab-content">
        <div class="grid-3">
          <div class="card"><div class="card-body summary-stat"><div class="label">Approval Rate</div><div class="value">${doctor.performance.approvalRate}</div><div class="text-green">↑ Improved</div></div></div>
          <div class="card"><div class="card-body summary-stat"><div class="label">SLA Compliance</div><div class="value">${doctor.performance.slaCompliance}</div><div class="text-green">↑ On track</div></div></div>
          <div class="card"><div class="card-body summary-stat"><div class="label">Patient Satisfaction</div><div class="value">${doctor.performance.patientSatisfaction}</div><div class="text-muted">— Consistent</div></div></div>
        </div>
      </div>
      <div id="tab-notes" class="tab-content">
        <div class="card"><div class="card-header"><h3>Internal Administrative Notes</h3></div>
          <div class="card-body">
            <div style="background:var(--slate-50);padding:1rem;border-radius:8px">
              <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
                <span style="font-weight:500;font-size:0.875rem">Admin User</span>
                <span style="font-size:0.75rem;color:var(--slate-500)">Feb 5, 2026</span>
              </div>
              <p style="font-size:0.875rem;color:var(--slate-600)">${doctor.name} consistently delivers thorough reviews with excellent turnaround times. Recommended for complex cases requiring detailed analysis.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  initTabs(container);
});
