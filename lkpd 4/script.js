let Pai = Number(prompt("masukkan nilai pai"))
let mtk = Number(prompt("masukkan nilai mtk"))
let dpk = Number(prompt("masukkan nilai DPK"))
let rata_rata = (Pai + mtk + dpk) / 3
function nialiakhir(a) {
    let nilai
    if (a >= 80 && a <= 100) {
        nilai = "A"
    } else if (a >= 75 && a < 80) {
        nilai = "B"
    } else if (a >= 65 && a < 75) {
        nilai = "C"
    } else if (a >= 45 && a < 65) {
        nilai = "D"
    } else if (a >= 0 && a < 45) {
        nilai = "E"
    } else {
        nilai = "K"
    }

    alert(`Hasil Nilai: ${nilai}`)
}
try{
    nialiakhir(rata_rata)
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}


function dataPegawai() {
    let kode = prompt("Masukkan kode pegawai:")

    let golongan = Number(kode.substring(0, 1))
    let tanggal = Number(kode.substring(1, 3))
    let bulan = Number(kode.substring(3, 5))
    let tahun = Number(kode.substring(5, 9))
    let nomorUrut = kode.substring(9, 11)

    let namaBulan

    switch (bulan) {
        case 1:
            namaBulan = "JANUARI"
            break
        case 2:
            namaBulan = "FEBRUARI"
            break
        case 3:
            namaBulan = "MARET"
            break
        case 4:
            namaBulan = "APRIL"
            break
        case 5:
            namaBulan = "MEI"
            break
        case 6:
            namaBulan = "JUNI"
            break
        case 7:
            namaBulan = "JULI"
            break
        case 8:
            namaBulan = "AGUSTUS"
            break
        case 9:
            namaBulan = "SEPTEMBER"
            break
        case 10:
            namaBulan = "OKTOBER"
            break
        case 11:
            namaBulan = "NOVEMBER"
            break
        case 12:
            namaBulan = "DESEMBER"
            break
        default:
            namaBulan = "BULAN TIDAK VALID"
    }

    alert(`
        Golongan: ${golongan}
        Tanggal lahir: ${tanggal} ${namaBulan} ${tahun}
        Nomor urut: ${nomorUrut}
    `)
}
try{
    dataPegawai()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}


function tambahWaktu() {
    let waktu = prompt("Masukkan waktu (hh:mm:ss):")

    let data = waktu.split(":")

    let jam = Number(data[0])
    let menit = Number(data[1])
    let detik = Number(data[2])

    detik++

    while (detik >= 60) {
        detik = 0
        menit++
    }

    while (menit >= 60) {
        menit = 0
        jam++
    }

    while (jam >= 24) {
        jam = 0
    }

    let hasil = `${String(jam).padStart(2, "0")}:${String(menit).padStart(2, "0")}:${String(detik).padStart(2, "0")}`

    alert(`
        Waktu awal: ${waktu}
        Waktu setelah ditambah 1 detik: ${hasil}
    `)
}
try{
    tambahWaktu()
} catch (err){
    alert("Terjadi kesalahan: " + err.message)
}
