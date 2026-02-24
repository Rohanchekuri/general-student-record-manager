let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.branch}</td>
        <td>
          <button onclick="deleteStudent(${index})">❌ Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

document.getElementById("studentForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const branch = document.getElementById("branch").value.trim();

  if (!name || !roll || !email || !phone || !branch) return;

  students.push({ name, roll, email, phone, branch });
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  this.reset();

  showAlert("✅ Student added successfully!");
});

function showAlert(message) {
  const alertBox = document.getElementById("alertBox");
  alertBox.textContent = message;
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, 2000);
}

displayStudents();
