function is_leap_year() {
    try {
        for (let year = 1600; year < 2404; year+=4) {
            if (year % 400 === 0) {
                console.log(year + " Kabisat");
            } else if (year % 100 === 0) {
                console.log(year + " Bukan Kabisat");
            } else if (year % 4 === 0) {
                console.log(year + " Kabisat");
            } else {
                console.log(year + " Bukan Kabisat");
            }
        }
    } catch (error) {
        console.error("Terjadi kesalahan:", error.message);
    }
}



function leap_year(year){
    try {
        year = Number(year)
        if (!Number.isInteger(year) || year < 1600 || year > 2404) {
            throw new Error("Tahun harus berupa angka antara 1600 dan 2404")
        }

        while(year <2404){
             if (year % 400 === 0) {
                console.log(year + " Kabisat");
            } else if (year % 100 === 0) {
                console.log(year + " Bukan Kabisat");
            } else if (year % 4 === 0) {
                console.log(year + " Kabisat");
            } else {
                console.log(year + " Bukan Kabisat");
            }
            year+=4
        }
    } catch (error) {
        console.error("Terjadi kesalahan:", error.message);
    }
}

function leap_year_do(year){
    try {
        year = Number(year)
        if (!Number.isInteger(year) || year < 1600 || year > 2404) {
            throw new Error("Tahun harus berupa angka antara 1600 dan 2404")
        }

        do {
            if (year % 400 === 0) {
                console.log(year + " Kabisat");
            } else if (year % 100 === 0) {
                console.log(year + " Bukan Kabisat");
            } else if (year % 4 === 0) {
                console.log(year + " Kabisat");
            } else {
                console.log(year + " Bukan Kabisat");
            }
            year+=4

        }while(year <2404)
    } catch (error) {
        console.error("Terjadi kesalahan:", error.message);
    }
}

leap_year(1600)
leap_year_do(1600)