
function cariJuara() {
    let juara = [];
    let nilaiTertinggi = 0;

    for (let i = 1; i <= 3; i++) {

        let nama = prompt(`Masukkan nama siswa ke-${i}:`);

        let mtk = Number(prompt("Masukkan nilai MTK:"));
        let indo = Number(prompt("Masukkan nilai INDO:"));
        let ingg = Number(prompt("Masukkan nilai INGG:"));
        let dpk = Number(prompt("Masukkan nilai DPK:"));
        let agama = Number(prompt("Masukkan nilai Agama:"));

        let kehadiran = Number(prompt("Masukkan kehadiran (%):"));

        let total = mtk + indo + ingg + dpk + agama;

        if (total >= 475 && kehadiran === 100) {
            juara.push({
                nama: nama,
                total: total
            });

            if (total > nilaiTertinggi) {
                nilaiTertinggi = total;
            }
        }
    }

    if (juara.length > 0) {
        alert("=== DAFTAR SISWA YANG MEMENUHI SYARAT ===");

        for (let i = 0; i < juara.length; i++) {
            alert(
                `${juara[i].nama} - Total Nilai: ${juara[i].total}`
            );
        }

        alert(`Nilai Tertinggi : ${nilaiTertinggi}`);
    } else {
        alert("Tidak ada siswa yang memenuhi syarat juara.");
    }
}

cariJuara();
try{
    cariJuara()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
} 




function penjualanTiket() {
    let vip = Number(prompt("Jumlah tiket VIP terjual:"));
    let eksekutif = Number(prompt("Jumlah tiket Eksekutif terjual:"));
    let ekonomi = Number(prompt("Jumlah tiket Ekonomi terjual:"));

    let hargaVIP = Number(prompt("Harga tiket VIP:"));
    let hargaEksekutif = Number(prompt("Harga tiket Eksekutif:"));
    let hargaEkonomi = Number(prompt("Harga tiket Ekonomi:"));


    let persenVIP;
    let persenEksekutif;

    if (vip >= 35) {
        persenVIP = 0.25;
    } else if (vip >= 20) {
        persenVIP = 0.15;
    } else {
        persenVIP = 0.05;
    }

    if (eksekutif >= 40) {
        persenEksekutif = 0.20;
    } else if (eksekutif >= 20) {
        persenEksekutif = 0.10;
    } else {
        persenEksekutif = 0.02;
    }


    let persenEkonomi = 0.07;

    let pendapatanVIP = vip * hargaVIP;
    let pendapatanEksekutif = eksekutif * hargaEksekutif;
    let pendapatanEkonomi = ekonomi * hargaEkonomi;


    let untungVIP = pendapatanVIP * persenVIP;
    let untungEksekutif = pendapatanEksekutif * persenEksekutif;
    let untungEkonomi = pendapatanEkonomi * persenEkonomi;

    let totalTiket = vip + eksekutif + ekonomi;

    let totalPendapatan =
        pendapatanVIP + pendapatanEksekutif + pendapatanEkonomi;

    let totalKeuntungan =
        untungVIP + untungEksekutif + untungEkonomi;

    alert(
        "===== LAPORAN PENJUALAN =====\n\n" +

        "TIKET VIP\n" +
        "Terjual: " + vip + "\n" +
        "Pendapatan: Rp" + pendapatanVIP.toLocaleString("id-ID") + "\n" +
        "Keuntungan: Rp" + untungVIP.toLocaleString("id-ID") + "\n\n" +

        "TIKET EKSEKUTIF\n" +
        "Terjual: " + eksekutif + "\n" +
        "Pendapatan: Rp" + pendapatanEksekutif.toLocaleString("id-ID") + "\n" +
        "Keuntungan: Rp" + untungEksekutif.toLocaleString("id-ID") + "\n\n" +

        "TIKET EKONOMI\n" +
        "Terjual: " + ekonomi + "\n" +
        "Pendapatan: Rp" + pendapatanEkonomi.toLocaleString("id-ID") + "\n" +
        "Keuntungan: Rp" + untungEkonomi.toLocaleString("id-ID") + "\n\n" +

        "===== TOTAL =====\n" +
        "Total tiket: " + totalTiket + "\n" +
        "Total pendapatan: Rp" + totalPendapatan.toLocaleString("id-ID") + "\n" +
        "Total keuntungan: Rp" + totalKeuntungan.toLocaleString("id-ID")
    );
}
try{
    penjualanTiket()
}catch (err){
    alert("Terjadi kesalahan: " + err.message)
}

