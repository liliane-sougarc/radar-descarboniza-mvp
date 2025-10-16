const form = document.getElementById("carbonForm");
const resultsSection = document.getElementById("results");
const resultsList = document.getElementById("resultsList");
const totalEmission = document.getElementById("totalEmission");
const clearBtn = document.getElementById("clearBtn");
const exportBtn = document.getElementById("exportBtn");

let chart;

// Fatores de emissão
const factors = {
  energy: 0.000233,
  fuel: 0.00231,
  travel: 0.00018,
  waste: 0.0019,
  water: 0.000344,
};

// Calcular
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const energy = +document.getElementById("energy").value || 0;
  const fuel = +document.getElementById("fuel").value || 0;
  const travel = +document.getElementById("travel").value || 0;
  const waste = +document.getElementById("waste").value || 0;
  const water = +document.getElementById("water").value || 0;

  const emissions = {
    energy: energy * factors.energy,
    fuel: fuel * factors.fuel,
    travel: travel * factors.travel,
    waste: waste * factors.waste,
    water: water * factors.water,
  };

  const total = Object.values(emissions).reduce((a, b) => a + b, 0);

  resultsList.innerHTML = `
    <li>Energia: ${emissions.energy.toFixed(3)} tCO₂e</li>
    <li>Combustível: ${emissions.fuel.toFixed(3)} tCO₂e</li>
    <li>Viagens: ${emissions.travel.toFixed(3)} tCO₂e</li>
    <li>Resíduos: ${emissions.waste.toFixed(3)} tCO₂e</li>
    <li>Água: ${emissions.water.toFixed(3)} tCO₂e</li>
  `;

  totalEmission.textContent = `Total: ${total.toFixed(3)} tCO₂e/mês`;
  resultsSection.classList.remove("hidden");

  // Gráfico
  const ctx = document.getElementById("emissionChart").getContext("2d");
  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Energia", "Combustível", "Viagens", "Resíduos", "Água"],
      datasets: [{
        label: "Emissões (tCO₂e)",
        data: Object.values(emissions),
        backgroundColor: ["#00795c","#00a878","#5bc995","#82e6b0","#a3d9b1"]
      }]
    },
    options: { scales: { y: { beginAtZero: true } } }
  });

  // Salva dados atuais
  localStorage.setItem("emissions", JSON.stringify(emissions));
  localStorage.setItem("total", total.toFixed(3));

  // Salva histórico automático
  const history = JSON.parse(localStorage.getItem("history") || "[]");
  const date = new Date().toLocaleDateString("pt-BR");
  history.push({ date, total: total.toFixed(3) });
  localStorage.setItem("history", JSON.stringify(history));
});

// Limpar
clearBtn.addEventListener("click", () => {
  form.reset();
  resultsSection.classList.add("hidden");
  if (chart) chart.destroy();
  localStorage.removeItem("emissions");
  localStorage.removeItem("total");
});

// Gerar PDF
exportBtn.addEventListener("click", () => {
  const emissions = JSON.parse(localStorage.getItem("emissions"));
  const total = localStorage.getItem("total");
  if (!emissions) return alert("Calcule antes de gerar o PDF!");

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("Relatório - Radar Descarboniza", 20, 20);
  doc.setFontSize(12);
  let y = 40;
  for (const [k, v] of Object.entries(emissions)) {
    doc.text(`${k}: ${v.toFixed(3)} tCO₂e`, 20, y);
    y += 10;
  }
  doc.text(`Total: ${total} tCO₂e/mês`, 20, y + 10);
  doc.save("relatorio_carbono.pdf");
});

// Acessar o Dashboard ESG
const dashboardBtn = document.getElementById("dashboardBtn");
if (dashboardBtn) {
  dashboardBtn.addEventListener("click", () => {
    window.location.href = "dashboard.html";
  });
}
