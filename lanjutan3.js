function produk(nama) {
    return function (harga, spek) {
        console.log(`Produk: ${nama}, dengan spesifikasi ${spek} dan dijual dengan harga ${harga}`);
    }
}

let LaptopAsus = produk('Asus');
let LaptopAcer = produk('Acer');
let LaptopLenovo = produk('Lenovo');

LaptopAsus('5.000.000', 'Core i3');
LaptopAcer('6.500.000', 'Core i5');
LaptopLenovo('7.200.000', 'Core i7');