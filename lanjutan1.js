function pemain(nama, energi) {
    let pemain = {};
    pemain.nama = nama;
    pemain.energi = energi;

    pemain.makan = function (porsi) {
        this.energi += porsi;
        console.log(`Halo ${this.nama}, selamat makan!`);
    }

    pemain.demage = function (attack) {
        this.energi -= attack;
        console.log(`Halo ${this.nama}, energi berkurang`);
    }

    return pemain;
}

let pemain1 = pemain('aa', 10);
let pemain2 = pemain('mas', 20);

function updateUI() {
    document.getElementById("energi1").textContent = pemain1.energi;
    document.getElementById("energi2").textContent = pemain2.energi;
}

function makan1() {
    pemain1.makan(5);
    updateUI();
}

function makan2() {
    pemain2.makan(5);
    updateUI();
}

function attack1() {
    pemain2.demage(3);
    updateUI();
}

function attack2() {
    pemain1.demage(3);
    updateUI();
}
