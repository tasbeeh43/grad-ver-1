const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const uploadBtn = document.getElementById("uploadXrayBtn");
const addPatientBtn = document.getElementById("addPatientBtn");
const uploadModal = document.getElementById("uploadModal");
const closeUploadModal = document.getElementById("closeUploadModal");
const xrayInput = document.getElementById("xrayInput");
const xrayPreview = document.getElementById("xrayPreview");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

if (uploadBtn && uploadModal) {
  uploadBtn.addEventListener("click", () => {
    uploadModal.classList.add("open");
    uploadModal.setAttribute("aria-hidden", "false");
  });
}

if (addPatientBtn) {
  addPatientBtn.addEventListener("click", () => {
    window.location.href = "doctor-add-patient.html";
  });
}

if (closeUploadModal && uploadModal) {
  closeUploadModal.addEventListener("click", () => {
    uploadModal.classList.remove("open");
    uploadModal.setAttribute("aria-hidden", "true");
  });
}

if (uploadModal) {
  uploadModal.addEventListener("click", (event) => {
    if (event.target === uploadModal) {
      uploadModal.classList.remove("open");
      uploadModal.setAttribute("aria-hidden", "true");
    }
  });
}

if (xrayInput && xrayPreview) {
  xrayInput.addEventListener("change", () => {
    const [file] = xrayInput.files || [];
    if (!file) return;

    const fileReader = new FileReader();
    fileReader.onload = (event) => {
      xrayPreview.src = event.target?.result;
      xrayPreview.classList.add("visible");
    };
    fileReader.readAsDataURL(file);
  });
}
