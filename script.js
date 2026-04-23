var nim = "NIM : 15240613";
var nama = "Nama : Veronika Kristina Natalia ";
var usia = "Usia : 22 Tahun";
var arr = ["Badminton", "Bernyanyi", "Tidur"];
var teks =
  "Perkenalkan, nama saya Veronika Kristina Natalia dengan NIM 15240613 Mahasiswa UBSI. Saat ini saya berusia 22 tahun. Saya memiliki beberapa hobi, yaitu bermain badminton, bernyanyi, dan tidur. Badminton saya lakukan untuk menjaga kesehatan, bernyanyi untuk menghibur diri, dan tidur menjadi cara saya untuk beristirahat setelah beraktivitas. Itulah sedikit perkenalan tentang diri saya.";

document.getElementById("nim").innerHTML = nim;
document.getElementById("nama").innerHTML = nama;
document.getElementById("usia").innerHTML = usia;
document.getElementById("hobi").innerHTML = "Hobi : " + arr.join(", ");
document.getElementById("teks").innerHTML = teks;
