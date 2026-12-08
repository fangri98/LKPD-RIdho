
function gaji() {
    const nama = prompt("masukkan nama :")
    const gajipokok = Number(prompt("Masukkan gaji pokok:"))

    let tunjangan = gajipokok * 0.2
    let pajak = gajipokok * 0.15
    let gajibersih = (gajipokok - pajak) + tunjangan

    alert("======GAJI KARYAWAN======" + "\n" +
        `Nama Karyawan: ${nama}` + "\n" +
        `Gaji Bersih: ${gajibersih}` + "\n" +
        `Tunjangan: ${tunjangan}` + "\n" +
        `Pajak: ${pajak}`

    )
}

// no 2
function hitungDetik() {
    const hour = Number(prompt("masukkan waktu jam:"))
    const min = Number(prompt("masukkan waktu menit:"))
    const sec = Number(prompt("masukkan waktu detik:"))

    let totaldetik = (hour * 3600) + (min * 60) + sec

    alert(`Total Detik ${totaldetik}`)
}

// no 3
function jam() {
    const jumlahdetik = Number(prompt("masukkan jumlah detik: "))
    const jam = Math.floor(jumlahdetik / 3600);
    const menit = Math.floor((jumlahdetik % 3600) / 60)
    const detik = jumlahdetik % 60

    alert("======Konversi Waktu======" + "\n" + `Jam: ${jam} Menit: ${menit} Detik: ${detik}`)
}

function belanja() {
    const totalbelanjaan = Number(prompt("Masukkan total belanjaan: "))
    const pembayaran = prompt("Masukkan Jenis pembayara (E-Wallet/Transfer/CC)")


    if (totalbelanjaan >= 300000) {
        jumlahdiskon = totalbelanjaan * 0.2
        totalharga = totalbelanjaan - jumlahdiskon
    } else if (totalbelanjaan < 300000) {

    }
}

try{
    
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}
gaji()
try{
    hitungDetik()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

try{
    jam()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

try{
    belanja()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}
