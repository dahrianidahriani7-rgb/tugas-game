function ucapkanSalam(wkt) {
    return function (nama) {
        console.log(`hi ${nama}, selamat ${wkt} semoga harimu menyenangkan`);
    }
}

let selamatPagi = ucapkanSalam('pagi');
let selamatSiang = ucapkanSalam('siang');
let selamatMalam = ucapkanSalam('malam');

selamatPagi('marwah');
