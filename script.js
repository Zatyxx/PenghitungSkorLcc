//tambah

const tambah50A = document.getElementById('plus50A');
const tambah100A = document.getElementById('plus100A');
const tambah50B = document.getElementById('plus50B');
const tambah100B = document.getElementById('plus100B');
const tambah50C = document.getElementById('plus50C');
const tambah100C = document.getElementById('plus100C');
const tambah50D = document.getElementById('plus50D');
const tambah100D = document.getElementById('plus100D');

//kurang

const kurang50A = document.getElementById('min50A');
const kurang100A = document.getElementById('min100A');
const kurang50B = document.getElementById('min50B');
const kurang100B = document.getElementById('min100B');
const kurang50C = document.getElementById('min50C');
const kurang100C = document.getElementById('min100C');
const kurang50D = document.getElementById('min50D');
const kurang100D = document.getElementById('min100D');

//reset

const resetA = document.getElementById('resetA');
const resetB = document.getElementById('resetB');
const resetC = document.getElementById('resetC');
const resetD = document.getElementById('resetD');

//display

const displayA = document.getElementById('displayA');
const displayB = document.getElementById('displayB');
const displayC = document.getElementById('displayC');
const displayD = document.getElementById('displayD');

//skor

let skorA = 0;
let skorB = 0;
let skorC = 0;
let skorD = 0;

//Penambahan

//A

tambah50A.addEventListener('click', function() {
    skorA = skorA + 50;
    displayA.textContent = skorA;
});

tambah100A.addEventListener('click', function() {
    skorA = skorA + 100;
    displayA.textContent = skorA;
});

//B

tambah50B.addEventListener('click', function() {
    skorB = skorB + 50;
    displayB.textContent = skorB;
});

tambah100B.addEventListener('click', function() {
    skorB = skorB + 100;
    displayB.textContent = skorB;
});

//C

tambah50C.addEventListener('click', function() {
    skorC = skorC + 50;
    displayC.textContent = skorC;
});

tambah100C.addEventListener('click', function() {
    skorC = skorC + 100;
    displayC.textContent = skorC;
});

//D

tambah50D.addEventListener('click', function() {
    skorD = skorD + 50;
    displayD.textContent = skorD;
});

tambah100D.addEventListener('click', function() {
    skorD = skorD + 100;
    displayD.textContent = skorD;
});

//Pengurangan

//A

kurang50A.addEventListener('click', function() {
    skorA = skorA - 50;
    displayA.textContent = skorA;
});

kurang100A.addEventListener('click', function() {
    skorA = skorA - 100;
    displayA.textContent = skorA;
});

//B

kurang50B.addEventListener('click', function() {
    skorB = skorB - 50;
    displayB.textContent = skorB;
});

kurang100B.addEventListener('click', function() {
    skorB = skorB - 100;
    displayB.textContent = skorB;
});

//C

kurang50C.addEventListener('click', function() {
    skorC = skorC - 50;
    displayC.textContent = skorC;
});

kurang100C.addEventListener('click', function() {
    skorC = skorC - 100;
    displayC.textContent = skorC;
});

//D

kurang50D.addEventListener('click', function() {
    skorD = skorD - 50;
    displayD.textContent = skorD;
});

kurang100D.addEventListener('click', function() {
    skorD = skorD - 100;
    displayD.textContent = skorD;
});

//reset

resetA.addEventListener('click', function() {
    skorA = 0;
    displayA.textContent = skorA;
});

resetB.addEventListener('click', function() {
    skorB = 0;
    displayB.textContent = skorB;
});

resetC.addEventListener('click', function() {
    skorC = 0;
    displayC.textContent = skorC;
});

resetD.addEventListener('click', function() {
    skorD = 0;
    displayD.textContent = skorD;
});

