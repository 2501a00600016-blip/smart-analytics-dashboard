// Smart Analytics Dashboard - sample interactive data
document.addEventListener('DOMContentLoaded', function () {
  var menuToggle = document.getElementById('menuToggle');
  var sidebar = document.getElementById('sidebar');
  var themeToggle = document.getElementById('themeToggle');
  var reportButton = document.getElementById('reportButton');
  var periodSelect = document.getElementById('periodSelect');

  menuToggle.addEventListener('click', function () {
    sidebar.classList.toggle('open');
  });

  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark');
  });

  reportButton.addEventListener('click', function () {
    alert('Demo report generated! You can connect real report data in a future version.');
  });

  var yearlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var yearlyUsers = [32, 45, 39, 58, 51, 67, 62, 75, 69, 84, 78, 96];
  var yearlyRevenue = [22, 31, 28, 40, 38, 49, 46, 57, 53, 66, 62, 78];

  if (window.Chart) {
    var performanceCanvas = document.getElementById('performanceChart');
    var performanceChart = new Chart(performanceCanvas, {
      type: 'line',
      data: {
        labels: yearlyLabels,
        datasets: [
          { label: 'Users', data: yearlyUsers, borderColor: '#7969e9', backgroundColor: 'rgba(121,105,233,.10)', fill: true, tension: .38, borderWidth: 2, pointRadius: 2 },
          { label: 'Revenue', data: yearlyRevenue, borderColor: '#49b997', backgroundColor: 'transparent', fill: false, tension: .38, borderWidth: 2, pointRadius: 2 }
        ]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 6, padding: 18, font: { size: 10 } } } },
        scales: {
          y: { beginAtZero: true, grid: { color: 'rgba(130,145,165,.12)' }, ticks: { font: { size: 9 } } },
          x: { grid: { display: false }, ticks: { font: { size: 9 } } }
        }
      }
    });

    new Chart(document.getElementById('distributionChart'), {
      type: 'doughnut',
      data: {
        labels: ['New users', 'Returning', 'Other'],
        datasets: [{ data: [45, 35, 20], backgroundColor: ['#7969e9', '#55a1e9', '#45c39a'], borderWidth: 0, hoverOffset: 5 }]
      },
      options: { responsive: true, maintainAspectRatio: false, cutout: '72%', plugins: { legend: { display: false } } }
    });

    periodSelect.addEventListener('change', function () {
      var lastSix = this.value === 'half';
      performanceChart.data.labels = lastSix ? yearlyLabels.slice(6) : yearlyLabels;
      performanceChart.data.datasets[0].data = lastSix ? yearlyUsers.slice(6) : yearlyUsers;
      performanceChart.data.datasets[1].data = lastSix ? yearlyRevenue.slice(6) : yearlyRevenue;
      performanceChart.update();
    });
  } else {
    document.querySelector('.chart-wrap').innerHTML = '<p class="text-muted">Charts need an internet connection to load Chart.js.</p>';
    document.querySelector('.donut-wrap').innerHTML = '<p class="text-muted">Charts need an internet connection to load Chart.js.</p>';
  }
});
