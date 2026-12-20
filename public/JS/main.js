function tao_tai_khoan() { // ghi dữ liệu lên database
    let tenNguoiChoi = document.getElementById("usernamesign").value;
    let diemCuaGame = document.getElementById("pwdsign").value;
    fetch('https://mindx-class-api.vercel.app/api', {
        method: 'POST', // ghi bảng phương thức POST
        headers: {
            'Content-Type': 'application/json' // định dạng dữ liệu gửi đi là JSON
        },
        body: JSON.stringify({
            id_class: 'JSA17-JSA17', // định danh người sử dụng
            name: tenNguoiChoi,
            password: diemCuaGame,
        })
    })
    .then(response => response.json())
    .then(ketQua => {
        alert("Đã tạo tài khoản thành công!");
    })
    .catch(error => {
        alert("Tạo tài khoản thất bại!");
    });
}

function login() {
    let username = document.getElementById("uname").value;
    let password = document.getElementById("pwd").value;
    fetch('https://mindx-class-api.vercel.app/api')
    .then(response => response.json())
    .then(users => {
        let user = users.find(u => u.name === username && u.password === password);
        console.log(users);
        if (user) {
            alert("Đăng nhập thành công!");
            window.location.href = "landinghctap1.html";
        }
        else {
            alert("Tên người dùng hoặc mật khẩu không đúng!");
        }
    })
}
//Dang ky
function dangKy(){
    let fullname = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let username=document.getElementById("usernamesign").value.trim();
    let password = document.getElementById("pwdsign").value;
    let repassword = document.getElementById("repwd").value;
    let agree = document.getElementById("agree").checked;

    if (fullname === "") {
        alert("Vui lòng nhập họ và tên!");
        return;
    }
    if (email === "") {
        alert("Vui lòng nhập email!");
        return;
    }
    if (username === "") {
        alert("Vui lòng nhập tên đăng nhập!");
        return;
    }
    if (password === "") {
        alert("Vui lòng nhập mật khẩu!");
        return;
    }
    if (password !== repassword) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
    }
    if (!agree) {
        alert("Bạn phải đồng ý với điều khoản sử dụng!");
        return;
    }
 fetch("https://mindx-class-api.vercel.app/api", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id_class: "JSA17-JSA17",
            name: username,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log("API trả về:", data);
        alert("Đăng ký tài khoản thành công!");
        window.location.href = "loginhoctap.html";
    })
    .catch(error => {
        console.error("Lỗi:", error);
        alert("Đăng ký thất bại!");
    });
}