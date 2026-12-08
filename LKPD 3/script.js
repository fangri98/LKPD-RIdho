let berat = Number(prompt("Masukkan jumlah berat(Kg): "))

function hargaBarang(berat){
    const gram = berat * 10
    const harga = gram * 500
    const discon = harga * 0.05
    const hasil = harga - discon
    alert(`
        Total Harga buah: ${harga}
        Total discon: ${discon}
        Total setelah diskon ${hasil}
        `)
        return hasil
    }
try{
    hargaBarang(berat)
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

let bilangan = Number(prompt("Masukkan nilai bulat:"))
function pembagianAngka(a){
    let satuan = a % 10
    let puluhan = Math.floor(a / 10) % 10
    let ratusan = Math.floor(a / 100) % 10
    let ribu = Math.floor(a / 1000) % 10
    let puluhribu = Math.floor(a / 10000) % 10
    let ratusribu = Math.floor(a / 100000) % 10
    let jutaan = Math.floor(a / 1000000)% 10

    alert(`
        satuan: ${satuan}
        puluhan: ${puluhan}
        ratusan: ${ratusan}
        ribu: ${ribu}
        puluh ribu: ${puluhribu}
        ratus ribu: ${ratusribu}
        jutaan: ${jutaan}
        `)
}
try{
    pembagianAngka(bilangan)
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

function suhu(){
    let suhu = parseFloat(prompt("Masukkan suhu dalam Fahrenheit:"))
    let celcius = (suhu - 32) * 5 / 9
    let saha
    if(suhu >= 300){
        saha = "panas"
    }else if(suhu < 250){
        saha = "dingin"
    }else {
        saha = "Normal"
    }

    alert(`
        hasil dari konservasi suhu : (fahrenhiet - celsius): ${celcius.toFixed(1)}
        Keadaan : ${saha}
        `)
}
try{
    suhu()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}
