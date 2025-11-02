async function fetchPatientData() {
  try {
    const response = await fetch("https://fedskillstest.coalitiontechnologies.workers.dev/");
    const data = await response.json();

    // Get Jessica Taylor’s data
    const patient = data.find(p => p.name === "Jessica Taylor");

    if (!patient) {
      console.error("Jessica Taylor not found in data");
      return;
    }

    // Update patient details
    document.getElementById("patient-name").textContent = patient.name;
    document.getElementById("patient-gender").textContent = patient.gender;
    document.getElementById("patient-dob").textContent = patient.date_of_birth;
    document.getElementById("patient-phone").textContent = patient.phone_number;
    document.getElementById("patient-emergency").textContent = patient.emergency_contact;
    document.getElementById("patient-image").src = patient.profile_picture;

    // Latest diagnosis
    const latest = patient.diagnosis_history[patient.diagnosis_history.length - 1];
    document.getElementById("respiratory").textContent = `${latest.respiratory_rate.value} bpm`;
    document.getElementById("temperature").textContent = `${latest.temperature.value} °F`;
    document.getElementById("heart-rate").textContent = `${latest.heart_rate.value} bpm`;

    // Chart setup
    const ctx = document.getElementById("bpChart").getContext("2d");
    const labels = patient.diagnosis_history.map(d => d.month);
    const systolic = patient.diagnosis_history.map(d => d.blood_pressure.systolic.value);
    const diastolic = patient.diagnosis_history.map(d => d.blood_pressure.diastolic.value);

    new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Systolic",
            data: systolic,
            borderColor: "#c36af7",
            borderWidth: 2,
            fill: false
          },
          {
            label: "Diastolic",
            data: diastolic,
            borderColor: "#72b7f9",
            borderWidth: 2,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true, position: "bottom" }
        },
        scales: {
          y: { beginAtZero: false }
        }
      }
    });
  } catch (error) {
    console.error("Error fetching patient data:", error);
  }
}

fetchPatientData();
