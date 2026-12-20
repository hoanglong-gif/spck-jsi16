const duLieu = sessionStorage.getItem("ketQuaBaiLam");

const diemElement = document.getElementById("diem");
const nhanXetElement = document.getElementById("nhanXet");
const chiTietElement = document.getElementById("chiTiet");

if (duLieu === null) {
    diemElement.textContent = "Chưa có kết quả";
    nhanXetElement.textContent = "Bạn hãy làm bài trước nhé.";
} else {
    const ketQua = JSON.parse(duLieu);

    diemElement.textContent = ketQua.diem + "/10 điểm";
    nhanXetElement.textContent =
        "Bạn trả lời đúng " + ketQua.soCauDung +
        "/" + ketQua.tongSoCau + " câu.";

    if (ketQua.soCauDung >= 8) {
        nhanXetElement.textContent += " Làm tốt lắm!";
    } else if (ketQua.soCauDung >= 5) {
        nhanXetElement.textContent += " Hãy tiếp tục cố gắng!";
    } else {
        nhanXetElement.textContent += " Bạn nên ôn tập thêm nhé!";
    }

    const chuCai = ["A", "B", "C", "D"];

    ketQua.chiTiet.forEach(function (cauHoi) {
        const khung = document.createElement("div");
        khung.className = "answer";

        const tieuDe = document.createElement("h3");
        tieuDe.textContent = "Câu " + cauHoi.cau;

        const dapAnNguoiDung = document.createElement("p");

        if (cauHoi.daChon === -1) {
            dapAnNguoiDung.textContent = "Bạn chưa chọn đáp án.";
        } else {
            dapAnNguoiDung.textContent =
                "Bạn chọn: " + chuCai[cauHoi.daChon];
        }

        const dapAnDungElement = document.createElement("p");
        dapAnDungElement.textContent =
            "Đáp án đúng: " + chuCai[cauHoi.dapAnDung];

        const trangThai = document.createElement("p");
        trangThai.className = cauHoi.dung ? "dung" : "sai";

        if (cauHoi.dung) {
            trangThai.textContent = "Chính xác!";
        } else {
            trangThai.textContent = "Chưa chính xác.";
        }

        khung.appendChild(tieuDe);
        khung.appendChild(dapAnNguoiDung);
        khung.appendChild(dapAnDungElement);
        khung.appendChild(trangThai);

        chiTietElement.appendChild(khung);
    });
}

function lamLai() {
    sessionStorage.removeItem("ketQuaBaiLam");
    window.location.href = "lambai.html";
}