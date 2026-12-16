const demoResults = {
  SEC2026001: {
    name: "GUNAWAN SIAGIAN",
    dob: "25/05/2008",
    school: "SMAS HKBP 1 TARUTUNG",
    city: "Kab. Tapanuli Utara",
    province: "Sumatera Utara",
    type: "Simulasi SNBP 2026",
    program: "EKONOMI (S1)",
    campus: "Universitas Diponegoro",
    status: "lulus",
    verification: "SEC-SIM-26-001"
  },
  SEC2026002: {
    name: "NADIA PUTRI ANGGRAENI",
    dob: "14/08/2008",
    school: "SMA SMART EDU CLASS",
    city: "Surabaya",
    province: "Jawa Timur",
    type: "Simulasi SNBP 2026",
    program: "—",
    campus: "—",
    status: "belum",
    verification: "SEC-SIM-26-002"
  }
};

const $ = (id) => document.getElementById(id);
const form = $("searchForm");
const resultCard = $("resultCard");
const searchPanel = $("searchPanel");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = $("participantNo").value.trim().toUpperCase();
  const student = demoResults[number];
  $("errorMsg").textContent = "";
  if (!student) {
    $("errorMsg").textContent = "Nomor peserta tidak ditemukan. Periksa kembali nomor yang dimasukkan.";
    resultCard.classList.add("hidden");
    return;
  }
  showResult(number, student);
});

function showResult(number, student) {
  const passed = student.status === "lulus";
  $("resultBanner").classList.toggle("failed", !passed);
  $("resultKicker").textContent = passed ? "PENGUMUMAN HASIL SIMULASI" : "PENGUMUMAN HASIL SIMULASI";
  $("resultHeadline").textContent = passed ? "SELAMAT! ANDA DINYATAKAN LULUS" : "MOHON MAAF, BELUM LULUS";
  $("resultSubhead").textContent = passed
    ? "Anda dinyatakan lulus pada simulasi seleksi SMART EDU CLASS 2026."
    : "Hasil simulasi kali ini belum sesuai harapan. Tetap semangat dan terus belajar.";
  $("verificationTitle").textContent = passed ? "KODE HASIL SIMULASI" : "IDENTITAS PESERTA";
  $("verificationText").textContent = student.verification;
  $("qrCode").style.opacity = passed ? "1" : ".12";
  $("qrCode").style.filter = passed ? "none" : "grayscale(1)";
  $("studentName").textContent = student.name;
  $("studentProgram").textContent = student.program;
  $("studentCampus").textContent = student.campus;
  $("detailNo").textContent = number;
  $("detailDob").textContent = student.dob;
  $("detailSchool").textContent = student.school;
  $("detailCity").textContent = student.city;
  $("detailProvince").textContent = student.province;
  $("detailType").textContent = student.type;
  const encouragement = $("encouragement");
  encouragement.classList.toggle("hidden", passed);
  encouragement.textContent = "Jangan berkecil hati. Satu hasil bukan akhir dari perjalananmu. Jadikan pengalaman ini sebagai bahan evaluasi, perbaiki strategi, dan terus berusaha. SMART EDU CLASS percaya kamu masih punya banyak kesempatan untuk berkembang.";
  searchPanel.classList.add("hidden");
  resultCard.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
}

$("backButton").addEventListener("click", () => {
  resultCard.classList.add("hidden");
  searchPanel.classList.remove("hidden");
  $("participantNo").value = "";
  $("errorMsg").textContent = "";
  window.scrollTo({top: 0, behavior: "smooth"});
});
$("printButton").addEventListener("click", () => window.print());
