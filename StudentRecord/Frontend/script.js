const BASE_URL = "https://fullstack-development-pork.onrender.com";

// Load all students
async function loadStudents() {
  const res = await fetch(`${BASE_URL}/students`);
  const data = await res.json();

  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";
  data.forEach(s => {
    const row = `<tr>
      <td>${s.roll_no}</td>
      <td>${s.name}</td>
      <td>${s.course}</td>
      <td>${s.marks.LIC}</td>
      <td>${s.marks.Maths}</td>
      <td>${s.marks.DataStructures}</td>
      <td>${s.marks.OOPS}</td>
      <td>${s.marks.CE}</td>
      <td>${s.marks.MPMC}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

// Fetch topper
async function fetchTopper() {
  const res = await fetch(`${BASE_URL}/students/topper`);
  const topper = await res.json();
  document.getElementById("output").innerText =
    "🏆 Topper: " + topper[0].name + " (Total: " + topper[0].total + ")";
}

// Fetch average marks
async function fetchAverage() {
  const res = await fetch(`${BASE_URL}/students/average`);
  const avg = await res.json();
  const a = avg[0];
  document.getElementById("output").innerText =
    `📊 Average Marks → LIC: ${a.avgLIC.toFixed(2)}, Maths: ${a.avgMaths.toFixed(2)}, DS: ${a.avgDS.toFixed(2)}, OOPS: ${a.avgOOPS.toFixed(2)}, CE: ${a.avgCE.toFixed(2)}, MPMC: ${a.avgMPMC.toFixed(2)}`;
}

// Fetch ranklist
async function fetchRanklist() {
  const res = await fetch(`${BASE_URL}/students/ranklist`);
  const ranklist = await res.json();

  let output = "📑 Rank List:\n";
  ranklist.forEach((s, i) => {
    output += `${i+1}. ${s.name} (Roll: ${s.roll_no}) → Total: ${s.total}\n`;
  });
  document.getElementById("output").innerText = output;
}

// Auto load students
if (document.querySelector("#studentTable")) {
  loadStudents();
}
 