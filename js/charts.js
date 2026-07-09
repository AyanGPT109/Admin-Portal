/* Chart.js initialization for dashboard and reports */

const Charts = {
  instances: [],

  destroyAll() {
    this.instances.forEach(c => c.destroy());
    this.instances = [];
  },

  create(ctx, config) {
    if (!ctx) return;
    const chart = new Chart(ctx, config);
    this.instances.push(chart);
    return chart;
  },

  initDashboard() {
    this.destroyAll();
    const funnel = document.getElementById('funnel-chart');
    if (!funnel) return;

    const data = APP_DATA.funnelData;
    this.create(funnel, {
      type: 'bar',
      data: {
        labels: data.map(d => d.stage),
        datasets: [{
          data: data.map(d => d.count),
          backgroundColor: data.map(d => d.color),
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 12 } } },
          y: { grid: { color: '#e2e8f0', borderDash: [3, 3] }, ticks: { color: '#64748b', font: { size: 12 } } }
        }
      }
    });
  },

  initReports() {
    this.destroyAll();

    const completion = document.getElementById('completion-chart');
    if (completion) {
      const data = APP_DATA.reports.completionTime;
      this.create(completion, {
        type: 'line',
        data: {
          labels: data.map(d => d.week),
          datasets: [{
            data: data.map(d => d.avgTime),
            borderColor: '#0d9488',
            backgroundColor: 'transparent',
            borderWidth: 2,
            pointBackgroundColor: '#0d9488',
            pointRadius: 4,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { color: '#e2e8f0', borderDash: [3, 3] }, ticks: { color: '#64748b' } },
            y: { grid: { color: '#e2e8f0', borderDash: [3, 3] }, ticks: { color: '#64748b' } }
          }
        }
      });
    }

    const status = document.getElementById('status-chart');
    if (status) {
      const data = APP_DATA.reports.statusDistribution;
      this.create(status, {
        type: 'doughnut',
        data: {
          labels: data.map(d => d.name),
          datasets: [{
            data: data.map(d => d.value),
            backgroundColor: data.map(d => d.color),
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { color: '#64748b', font: { size: 12 } } }
          }
        }
      });
    }

    const turnaround = document.getElementById('turnaround-chart');
    if (turnaround) {
      const data = APP_DATA.reports.doctorTurnaround;
      this.create(turnaround, {
        type: 'bar',
        data: {
          labels: data.map(d => d.doctor),
          datasets: [{
            data: data.map(d => d.turnaround),
            backgroundColor: '#0d9488',
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#64748b' } },
            y: { grid: { color: '#e2e8f0', borderDash: [3, 3] }, ticks: { color: '#64748b' } }
          }
        }
      });
    }

    const dropoff = document.getElementById('dropoff-chart');
    if (dropoff) {
      const data = APP_DATA.reports.dropOff;
      this.create(dropoff, {
        type: 'bar',
        data: {
          labels: data.map(d => d.step),
          datasets: [
            { label: 'Completed', data: data.map(d => d.completed), backgroundColor: '#10b981', borderRadius: 8 },
            { label: 'Dropped Off', data: data.map(d => d.dropOff), backgroundColor: '#ef4444', borderRadius: 8 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: '#64748b' } } },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#64748b', maxRotation: 45 } },
            y: { grid: { color: '#e2e8f0', borderDash: [3, 3] }, ticks: { color: '#64748b' } }
          }
        }
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'dashboard') Charts.initDashboard();
  if (page === 'reports') Charts.initReports();
});
