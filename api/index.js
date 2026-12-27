const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public/html/')));

require('dotenv').config(path.join(__dirname, '../.env'));
const MongoURI = process.env.MONGODB_URI;

mongoose.connect(MongoURI)
.then(() => {
console.log('Connected to MongoDB');
})
.catch((err) => {
console.error('Error connecting to MongoDB:', err);
 });
const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
});

const User = mongoose.model('User', UserSchema);
app.get('/api/users', async (req, res) => { 
    res.json({ message: "API is working" });
});


app.post('/api/register', async (req, res) => {
    try {
        // Bước 1: Lấy username và password
        const { username, password } = req.body;

        // Bước 2: Kiểm tra không cho bỏ trống
        if (!username || !password) {
            return res.json({
                success: false,
                message: "Vui lòng nhập đủ tài khoản và mật khẩu!"
            });
        }

        // Bước 3: Kiểm tra tài khoản đã tồn tại chưa
        const existingUser = await User.findOne({
            username: username
        });

        if (existingUser) {
            return res.json({
                success: false,
                message: "Tên tài khoản này đã có người dùng!"
            });
        }

        // Bước 4: Lưu tài khoản mới vào MongoDB
        await User.create({
            username: username,
            password: password
        });

        res.json({
            success: true,
            message: "Đăng ký thành công! Bấm Đăng nhập để vào web"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Lỗi server khi đăng ký!"
        });
    }
});

//4.2 api dang nhap
app.post('/api/login',async(req ,res) =>{ 
    try{
        //b1 lấy username và pwd người dùng nhập
        const{username,password} = req.body;
        //b2 dò tìm trong mongodb xem có ai khớp cả tên lẫn mật khẩu không
        const user = await User.findOne ({username: username,password: password});
        //b3 nếu không tìm thấy (user == null) thì bảo lỗi
        if (!user){
            return res.json({success:false,message:"sai tên đăng nhâp hoặc mật khẩu!"});
        }
        //b4:nếu đúng cho phép log
        res.json({
            success:true,
            message:"Đăng nhập thành công!",
            username: user.username
        })
    } catch(errol){
        res.json({success:false,message:"Lỗi Server khi đăng nhập!"})
    }
});


 if (!process.env.VERCEL){
app.listen(3000, () => {
console.log("Server is running by link: http://localhost:3000/index.html");
})
}
module.exports = app;
