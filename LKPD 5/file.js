// no 1
function hitungFor() {
    for (let i = 0; i <= 50; i++) {
        console.log(i)
    }
}
try{
    hitungFor()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}


// no 2
function ganjilFor() {
    for (let j = 1; j <= 50; j++) {
        if (j % 2 != 0) {
            console.log(j)
        }

    }

}
try{
    ganjilFor()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

// no 3 
function genapfor() {
    for (let u = 1; u <= 50; u++) {
        if (u % 2 === 0) {
            console.log(u)
        }

    }

}
try{
    genapfor() 
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}



// no 4 

function ganjilGenapfor() {
    for (let o = 1; o <= 50; o++) {
        if (o % 2 != 0) {
            console.log(`Bilangan ganjil ${o}`)
        } else {
            console.log(`Bilangan Genap ${o}`)
        }

    }

}
try{
    ganjilGenapfor()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}


// no 5


function hitungBilangan() {
    let terbesar = -Infinity;
    let terkecil = Infinity;
    let total = 0;

    for (let i = 1; i <= 20; i++) {
        let angka = Number(prompt(`Masukkan bilangan ke-${i}:`));

        if (angka > terbesar) {
            terbesar = angka;
        }

        if (angka < terkecil) {
            terkecil = angka;
        }

        total += angka;
    }

    let rataRata = total / 20;

    alert(`
Bilangan terbesar: ${terbesar}
Bilangan terkecil: ${terkecil}
Rata-rata: ${rataRata}
    `);
}
try{
    hitungBilangan()  
} catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

