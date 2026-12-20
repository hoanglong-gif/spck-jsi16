const dapAnDung = [1, 2, 1, 1, 2, 1, 2, 1, 1, 2];

const nutNopBai = document.getElementById("nopBai");

nutNopBai.addEventListener("click", 
function () {
    let soCauDung = 0;
    let chiTiet = [];

    for (let i = 1; i <= 10; i++) {
        let cacDapAn = document.querySelectorAll(
            'input[name="cau' + i + '"]'
        );

        let daChon = -1;

        // Tim dap an da chon
            for (let j = 0; j < cacDapAn.length; j++) {
                if (cacDapAn[j].checked) {
                    daChon = j;
                    break;
                }
            }

        let dung = daChon === dapAnDung[i - 1];

        if (dung) {
            soCauDung++;
        }

        chiTiet.push({
            cau: i,
            daChon: daChon,
            dapAnDung: dapAnDung[i - 1],
            dung: dung
        });
    }

    const ketQua = {
        soCauDung: soCauDung,
        tongSoCau: 10,
        diem: soCauDung,
        chiTiet: chiTiet
    };

    // Luu ket qua de trang sau doc duoc
    sessionStorage.setItem("ketQuaBaiLam", JSON.stringify(ketQua));

    // Chuyen sang trang ket qua
    window.location.href = "../html/ketqua.html";
});