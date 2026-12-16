/* JAVASCRIPT: hanya untuk satu hal, yaitu tombol ganti tema */
var html = document.documentElement;
var tombol = document.getElementById("tombolTema");
var bulatan = document.getElementById("bulatan");

// Cek apakah sekarang gelap (dari pilihan tombol, atau dari pengaturan HP)
function sedangGelap() {
  var pilihan = html.getAttribute("data-theme");
  if (pilihan) return pilihan === "dark";
  return matchMedia("(prefers-color-scheme: dark)").matches;
}

// Geser bulatan toggle: kiri = terang, kanan = gelap
function geserBulatan() {
  bulatan.setAttribute("cx", sedangGelap() ? "16" : "8");
}

// Saat tombol diklik: balik tema, lalu perbarui ikon
tombol.addEventListener("click", function () {
  html.setAttribute("data-theme", sedangGelap() ? "light" : "dark");
  geserBulatan();
});

geserBulatan();
