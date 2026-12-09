const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const tableBody = document.getElementById("serviceTable");
const filter = document.getElementById("filter");

function getBadgeClass(status) {
  switch (status) {
    case "Operational":
      return "green";
    case "Degraded":
      return "orange";
    case "Outage":
      return "red";
  }
}

function renderTable(selected = "All") {
  tableBody.innerHTML = "";

  const filtered =
    selected === "All"
      ? services
      : services.filter(service => service.status === selected);

  filtered.forEach(service => {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${service.name}</td>
        <td>
          <span class="badge ${getBadgeClass(service.status)}">
            ${service.status}
          </span>
        </td>
        <td>${service.update}</td>
      `;

    tableBody.appendChild(row);
  });
}

renderTable();

filter.addEventListener("change", () => {
  renderTable(filter.value);
});

/* Character Count */

const summary = document.getElementById("summary");
const count = document.getElementById("count");

summary.addEventListener("input", () => {
  count.textContent = summary.value.length;
});

/* Form Validation */

const form = document.getElementById("incidentForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const service = document.getElementById("service").value;
  const text = summary.value.trim();

  document.getElementById("serviceError").textContent = "";
  document.getElementById("summaryError").textContent = "";
  document.getElementById("successMsg").textContent = "";

  let valid = true;

  if (!service) {
    document.getElementById("serviceError").textContent =
      "Please select a service.";
    valid = false;
  }

  if (text.length < 10 || text.length > 120) {
    document.getElementById("summaryError").textContent =
      "Summary must be between 10 and 120 characters.";
    valid = false;
  }

  if (valid) {
    document.getElementById(
      "successMsg"
    ).textContent = `Demo report accepted for ${service}.`;

    form.reset();
    count.textContent = "0";
  }
});