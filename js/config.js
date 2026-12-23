/* ===== EDIT DATA KAMU DI SINI ===== */
const CONFIG = {
  name: "[NAMA KAMU]",
  photo: "assets/images/foto.jpg",   // taruh foto di folder assets/images
  email: "emailkamu@example.com",
  github: "usernamekamu",
  instagram: "usernamekamu",
  whatsapp: "6280000000000"          // format 62..., tanpa + atau spasi
};
// [nama, persen, ikon] — sesuaikan persen dengan kemampuanmu
const SKILLS = [
 ["HTML",85,"code-xml"],["CSS",80,"palette"],["JavaScript",65,"braces"],["Python",60,"terminal"],["PHP",60,"file-code"],
 ["MySQL",65,"database"],["Linux Debian",75,"server"],["MikroTik",75,"router"],["Networking",80,"network"],["Arduino & ESP32",70,"cpu"]
];
// image: "assets/images/nama-file.jpg" (opsional), link: URL proyek (opsional)
const PROJECTS = [
 {title:"RFID Attendance System",icon:"nfc",tech:"ESP32, RFID RC522, PHP, MySQL",desc:"Absensi otomatis dengan kartu RFID yang datanya tersimpan di database.",steps:["Membaca UID kartu dengan RC522","Mengirim data lewat Wi-Fi ke server","Menampilkan rekap kehadiran di web"],image:"",link:""},
 {title:"Website Personal Portfolio",icon:"monitor-smartphone",tech:"HTML, CSS, JavaScript",desc:"Website responsif untuk menampilkan profil, kemampuan, dan proyek.",steps:["Merancang tata letak","Membuat animasi partikel","Menyesuaikan tampilan untuk ponsel"],image:"",link:""},
 {title:"Konfigurasi Jaringan LAN",icon:"network",tech:"UTP, Switch, IP Addressing",desc:"Perancangan dan pemasangan jaringan lokal antarperangkat.",steps:["Crimping kabel UTP","Mengatur alamat IP","Menguji koneksi dengan ping"],image:"",link:""},
 {title:"Konfigurasi MikroTik",icon:"router",tech:"RouterOS, Winbox",desc:"Pengaturan router untuk membagi dan mengelola akses internet.",steps:["Konfigurasi DHCP dan NAT","Membuat hotspot","Membatasi bandwidth dengan queue"],image:"",link:""},
 {title:"Web Server Debian Linux",icon:"server",tech:"Debian, Apache, PHP, MySQL",desc:"Server web mandiri untuk menjalankan aplikasi berbasis PHP.",steps:["Instalasi Debian","Konfigurasi Apache dan database","Mengatur virtual host"],image:"",link:""}
];
// ganti dengan pengalaman aslimu
const EXPERIENCE = [
 ["Pengalaman belajar","SMK jurusan TKJ, [tahun masuk] – sekarang. Mempelajari jaringan komputer, administrasi server, dan dasar pemrograman."],
 ["Pengalaman PKL","[Nama tempat PKL], [periode]. Tuliskan tugas yang kamu kerjakan dan hal yang kamu pelajari."],
 ["Proyek teknologi","Mengerjakan sistem absensi RFID, konfigurasi LAN dan MikroTik, serta web server Debian."]
];

