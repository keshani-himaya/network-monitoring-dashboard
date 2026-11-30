
lucide.createIcons();

// Current date
document.getElementById("currentDate").textContent =
  new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

// Network Traffic Chart
const ctx = document.getElementById("trafficChart");

const trafficChart = new Chart(ctx, {
  type: "line",

  data: {
    labels: ["10:00", "10:05", "10:10", "10:15",
             "10:20", "10:25", "10:30", "10:35"],

    datasets: [
      {
        label: "Download (Mbps)",
        data: [35, 45, 40, 60, 55, 70, 65, 80],
        borderColor: "#a855f7",
        backgroundColor: "rgba(168,85,247,0.12)",
        fill: true,
        tension: 0.4
      },
      {
        label: "Upload (Mbps)",
        data: [15, 20, 18, 25, 22, 30, 28, 35],
        borderColor: "#38bdf8",
        backgroundColor: "rgba(56,189,248,0.08)",
        fill: true,
        tension: 0.4
      }
    ]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: "#ddd6fe"
        }
      }
    },

    scales: {
      x: {
        ticks: { color: "#9993ad" },
        grid: { color: "#29233d" }
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#9993ad" },
        grid: { color: "#29233d" }
      }
    }
  }
});

// Simulated network updates
setInterval(() => {
  const download =
    Math.floor(Math.random() * 70) + 20;

  const upload =
    Math.floor(Math.random() * 30) + 10;

  trafficChart.data.datasets[0].data.push(download);
  trafficChart.data.datasets[1].data.push(upload);

  trafficChart.data.labels.push(
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })
  );

  if (trafficChart.data.labels.length > 8) {
    trafficChart.data.labels.shift();
    trafficChart.data.datasets.forEach(dataset => {
      dataset.data.shift();
    });
  }

  trafficChart.update();

  document.getElementById("latency").textContent =
    Math.floor(Math.random() * 30 + 15) + " ms";

}, 5000);

// Sidebar active links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("nav a").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

console.log("NetPulse Dashboard Loaded Successfully!");
