
const form = document.querySelector("#form-peminjaman");
const hasil = document.querySelector("#hasil");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const jam = Number(document.querySelector("#jam").value);
    const menit = Number(document.querySelector("#menit").value);
    const nama = document.querySelector("#nama").value.trim();
    const nis = document.querySelector("#nis").value.trim();
    const rombel = document.querySelector("#rombel").value.trim();
    const laptop = document.querySelector("#laptop").value.trim();
    const jaminan = document.querySelector("#jaminan").value
        .trim()
        .toLowerCase();


    const waktu = (jam * 60) + menit;

    let status;
    let alasan;

    if (waktu >= 480 && waktu <= 900) {


        if (
            nama !== "" &&
            nis !== "" &&
            rombel !== "" &&
            laptop !== ""
        ) {

            if (
                jaminan === "bkp" ||
                jaminan === "kartu pelajar"
            ) {
                status = "DISETUJUI";
                alasan = "Waktu, data, dan jaminan sesuai.";
            } else {
                status = "TIDAK DISETUJUI";
                alasan = "Jaminan tidak sesuai.";
            }

        } else {
            status = "TIDAK DISETUJUI";
            alasan = "Data diri tidak lengkap.";
        }

    } else {
        status = "TIDAK DISETUJUI";
        alasan = "Waktu peminjaman tidak sesuai (08.00–15.00).";
    }


    hasil.textContent = `Status: ${status}\nAlasan: ${alasan}`;


    hasil.className =
        status === "DISETUJUI" ? "disetujui" : "ditolak";
});
