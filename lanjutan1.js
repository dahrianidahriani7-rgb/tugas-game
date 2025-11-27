function pemain(nama, energi) { 
    let player = {};
    player.nama = nama;
    player.energi = energi;

    // Inventaris
    player.senjata = [
        { nama: "tangan kosong", damage: 2 },
        { nama: "pedang", damage: 5 },
        { nama: "pistol", damage: 7 }
    ];

    player.makanan = [
        { nama: "roti", heal: 3 },
        { nama: "nasi", heal: 5 },
        { nama: "daging", heal: 8 }
    ];

    player.senjataAktif = player.senjata[0]; // default tangan kosong

    // Makan
    player.makan = function(indexMakanan) {
        let item = this.makanan[indexMakanan];
        if (!item) {
            console.log(`${this.nama} tidak punya makanan itu`);
            return;
        }

        this.energi += item.heal;
        console.log(`${this.nama} makan ${item.nama} (+${item.heal} energi)`);
    }

    // Ganti senjata
    player.gantiSenjata = function(indexSenjata) {
        let item = this.senjata[indexSenjata];
        if (!item) {
            console.log(`Senjata tidak ditemukan`);
            return;
        }

        this.senjataAktif = item;
        console.log(`${this.nama} mengganti senjata ke ${item.nama} (Damage: ${item.damage})`);
    }

    // Serang
    player.attack = function(target) {
        target.energi -= this.senjataAktif.damage;
        console.log(`${this.nama} menyerang ${target.nama} dengan ${this.senjataAktif.nama} (-${this.senjataAktif.damage} energi)`);
    }

    return player;
}


// PEMAIN
let pemain1 = pemain('mas rakha', 10);
let pemain2 = pemain('mas kevin', 20);



// ======================
// UPDATE UI
// ======================
function updateUI() {
    document.getElementById("energi1").textContent = pemain1.energi;
    document.getElementById("energi2").textContent = pemain2.energi;

    document.getElementById("senjata1").textContent = pemain1.senjataAktif.nama;
    document.getElementById("senjata2").textContent = pemain2.senjataAktif.nama;
}



// ======================
// FUNGSI TOMBOL PLAYER 1
// ======================
function makan1_roti() { pemain1.makan(0); updateUI(); }
function makan1_nasi() { pemain1.makan(1); updateUI(); }
function makan1_daging() { pemain1.makan(2); updateUI(); }

function senjata1_tangan() { pemain1.gantiSenjata(0); updateUI(); }
function senjata1_pedang() { pemain1.gantiSenjata(1); updateUI(); }
function senjata1_pistol() { pemain1.gantiSenjata(2); updateUI(); }

function attack1() { pemain1.attack(pemain2); updateUI(); }



// ======================
// FUNGSI TOMBOL PLAYER 2
// ======================
function makan2_roti() { pemain2.makan(0); updateUI(); }
function makan2_nasi() { pemain2.makan(1); updateUI(); }
function makan2_daging() { pemain2.makan(2); updateUI(); }

function senjata2_tangan() { pemain2.gantiSenjata(0); updateUI(); }
function senjata2_pedang() { pemain2.gantiSenjata(1); updateUI(); }
function senjata2_pistol() { pemain2.gantiSenjata(2); updateUI(); }

function attack2() { pemain2.attack(pemain1); updateUI(); }
