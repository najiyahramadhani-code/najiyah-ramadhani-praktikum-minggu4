document.addEventListener("DOMContentLoaded", function () {

const darkToggleBtn = document.querySelector('#dark-toggle');
const body = document.body;

if(localStorage.getItem("darkMode") === "enabled"){
    body.classList.add("dark-mode");
    darkToggleBtn.textContent = "☀️";
}

darkToggleBtn.addEventListener('click', function() {

    body.classList.toggle('dark-mode');

    if(body.classList.contains('dark-mode')){
        darkToggleBtn.textContent = "☀️";
        localStorage.setItem("darkMode","enabled");
    } else {
        darkToggleBtn.textContent = "🌙";
        localStorage.setItem("darkMode","disabled");
    }

});

});

console.log("tombol diklik");

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

if(window.scrollY > 50){
navbar.classList.add("navbar-scrolled");
}else{
navbar.classList.remove("navbar-scrolled");
}

});

const navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(function(link){

link.addEventListener("click", function(e){

e.preventDefault();

const targetId = this.getAttribute("href");

const targetSection = document.querySelector(targetId);

targetSection.scrollIntoView({
behavior: "smooth"
});

});

});

let count = 0; 

const angkaDisplay = document.getElementById('angka-counter');
const pesanDisplay = document.getElementById('counter-pesan');

function updateTampilan() {
    angkaDisplay.textContent = count;
    
    if (count === 0) {
        angkaDisplay.style.color = '#3498db'; 
        pesanDisplay.textContent = 'Yuk mulai minum air!';
    } else if (count < 4) {
        angkaDisplay.style.color = '#e74c3c'; 
        pesanDisplay.textContent = 'Kurang minum nih...';
    } else if (count < 8) {
        angkaDisplay.style.color = '#f1c40f'; 
        pesanDisplay.textContent = 'Lumayan, terus tambah! 💧';
    } else {
        angkaDisplay.style.color = '#2ecc71'; 
        pesanDisplay.textContent = 'Keren! Sudah cukup minum air hari ini! 🥳';
    }
}

function tambahCounter() {
    count++;
    updateTampilan();
}

function kurangCounter() {
    if (count > 0) {
        count--;
        updateTampilan();
    }
}

function resetCounter() {
    count = 0;
    updateTampilan();
}

const btnKirim = document.querySelector('#btn-kirim');
const inputNama = document.querySelector('#input-name'); 
const inputEmail = document.querySelector('#input-email');
const inputPesan = document.querySelector('#input-pesan');
const formFeedback = document.querySelector('#form-feedback');

function tampilkanPesan(teks, tipe) {
    if (formFeedback) {
        formFeedback.textContent = teks;
        formFeedback.className = 'feedback ' + tipe;
        formFeedback.classList.remove('hidden');
    }
}

if (btnKirim) {
    btnKirim.addEventListener('click', function () {
        const nama = inputNama ? inputNama.value.trim() : "";
        const email = inputEmail ? inputEmail.value.trim() : "";
        const pesan = inputPesan ? inputPesan.value.trim() : "";

        if (nama === '' || email === '' || pesan === '') {
            tampilkanPesan('⚠️ Semua field harus diisi!', 'error');
            return;
        }

        if (!(email.includes('@') && email.includes('.'))) {
            tampilkanPesan('⚠️ Format email tidak valid!', 'error');
            return;
        }

        tampilkanPesan('✅ Pesan berhasil dikirim! Terima kasih, ' + nama + '!', 'success');

        if (inputNama) inputNama.value = '';
        if (inputEmail) inputEmail.value = '';
        if (inputPesan) inputPesan.value = '';
    });
}