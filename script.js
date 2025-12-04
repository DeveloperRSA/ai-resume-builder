/* --- Reusable function to add new inputs dynamically --- */
function addField(sectionId) {
  const container = document.getElementById(sectionId);
  const input = document.createElement("input");

  input.type = "text";
  input.className = "w-full p-2 border rounded-lg dynamic-field";
  input.placeholder = "Enter text";

  // Make Enter add a new row
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addField(sectionId);
    }
  });

  container.appendChild(input);
  input.focus();
}

/* --- Preview image --- */
function previewImage(event) {
  const img = document.getElementById("previewImg");
  img.src = URL.createObjectURL(event.target.files[0]);
  img.classList.remove("hidden");
}

/* --- Update Resume Preview --- */
function updatePreview() {
  document.getElementById("p_name").innerText = document.getElementById("name").value;
  document.getElementById("p_email").innerText = document.getElementById("email").value;
  document.getElementById("p_phone").innerText = document.getElementById("phone").value;
  document.getElementById("p_summary").innerText = document.getElementById("summary").value;

  // Update dynamic list sections
  updateList("skillsContainer", "p_skills");
  updateList("experienceContainer", "p_experience");
  updateList("educationContainer", "p_education");
  updateList("certificatesContainer", "p_certificates");
}

/* --- Convert multiple inputs into bullet list --- */
function updateList(containerId, listId) {
  const container = document.getElementById(containerId);
  const list = document.getElementById(listId);

  list.innerHTML = "";

  container.querySelectorAll("input").forEach(input => {
    if (input.value.trim() !== "") {
      const li = document.createElement("li");
      li.textContent = input.value.trim();
      list.appendChild(li);
    }
  });
}

/* --- Template Switcher (unchanged) --- */
function switchTemplate() {
  const preview = document.getElementById('resumePreview');
  const style = document.getElementById('templateSelect').value;

  if (style === 'classic') {
    preview.className = 'template-classic bg-white p-6 rounded-xl shadow-lg font-serif';
  } else if (style === 'modern') {
    preview.className = 'template-modern bg-gray-50 p-6 rounded-xl shadow-lg font-sans';
  } else if (style === 'elegant') {
    preview.className = 'template-elegant bg-white p-6 rounded-xl shadow-lg font-serif text-gray-700';
  }

  updatePreview();
}

/* --- Download PDF --- */
async function downloadPDF() {
  const resume = document.getElementById('resumePreview');
  const canvas = await html2canvas(resume);
  const imgData = canvas.toDataURL('image/png');
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF('p', 'mm', 'a4');

  const imgProps = pdf.getImageProperties(imgData);
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('resume.pdf');
}

/* --- Enable Enter key for FIRST inputs --- */
document.querySelector(".skill-input").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    addField("skillsContainer");
  }
});
