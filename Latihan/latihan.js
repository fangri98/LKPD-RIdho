// No 3
Saklar = kondisi => {
    try {
        let Saklar;

        if (kondisi === 1){
            Saklar = "ON"
        }else if (kondisi === 0) {
            Saklar = "OFF"
        }else {
            throw new Error("Kondisi saklar harus 0 atau 1")
        }
        alert(`Kondisi Saklar ${Saklar}`)
    } catch (error) {
        alert(`Terjadi kesalahan: ${error.message}`)
    }
}
try {
    Saklar(1)
} catch (error) {
    alert(`Terjadi kesalahan: ${error.message}`)
}
// No 4
hargaBarang = haragbarang =>{
    try {
        let total = 0
        let harga_akhir = 0 
        for(let i = 1; i <= 3; i++){
            haragbarang = Number(prompt(`Masukkan harga barang ${i} `))
            if (!Number.isFinite(haragbarang) || haragbarang < 0) {
                throw new Error(`Harga barang ${i} tidak valid`)
            }
            total += haragbarang
        }
        let diskon = total * 0.1

        if(total > 100000){
            harga_akhir += total - diskon
        }else{
            harga_akhir += total
        }
        
        alert(`Total harga yang harus di bayar ${harga_akhir}`)
    } catch (error) {
        alert(`Terjadi kesalahan: ${error.message}`)
    }
}
try {
    hargaBarang()
} catch (error) {
    alert(`Terjadi kesalahan: ${error.message}`)
}

// No 5
Lembur = jamLembur =>{
    try {
        jamLembur = Number(jamLembur)
        if (!Number.isFinite(jamLembur) || jamLembur < 0) {
            throw new Error("Jumlah jam lembur tidak valid")
        }

        let waktu = jamLembur * 60

        if (waktu < 360){
            alert("Gaji Lembur = Rp100.000")
        }else if (waktu === 360){
            alert("Gaji Lembur = Rp200.000")
        }else if (waktu > 360){
            alert("Gaji Lembur = Rp300.000")
        }
    } catch (error) {
        alert(`Terjadi kesalahan: ${error.message}`)
    }
}
try {
    let jamLembur = Number(prompt("Masukkan jumlah jam lembur"))
    Lembur(jamLembur)
} catch (error) {
    alert(`Terjadi kesalahan: ${error.message}`)
}

// No 6

DoorWater = tinggi_air =>{
    try {
        tinggi_air = Number(tinggi_air)
        if (!Number.isFinite(tinggi_air) || tinggi_air < 0) {
            throw new Error("Tinggi air tidak valid")
        }

        let kondisi 
        if (tinggi_air <= 500.0){
            kondisi = "AMAN"
        }else if(tinggi_air >= 500.1 && tinggi_air <= 600.0){
            kondisi = "WASPADA"
        }else if (tinggi_air >= 600.1 && tinggi_air <= 650.0){
            kondisi = "SIAGA"
        }else {
            kondisi = "SIAGA 1"
        }
        
        alert(`Status Pintu air Kondisi ${kondisi}`)
    } catch (error) {
        alert(`Terjadi kesalahan: ${error.message}`)
    }
}
try {
    let tinggiAir = Number(prompt("Masukkan tinggi air"))
    DoorWater(tinggiAir)
} catch (error) {
    alert(`Terjadi kesalahan: ${error.message}`)
}