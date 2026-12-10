require('dotenv').config();
const { getPool } = require('./config/database');
const { createRealModels } = require('./models');
const { createApp } = require('./app');

// Điểm khởi động: ghép Model thật (SQL Server) vào ứng dụng rồi lắng nghe cổng
const app = createApp(createRealModels());
const port = Number(process.env.PORT || 3000);

app.listen(port, async () => {
    console.log(`Smart Library đang chạy tại http://localhost:${port}`);

    // Kiểm tra kết nối SQL Server
    try {
        await getPool();
        console.log('Đã kết nối SQL Server.');
    } catch (e) {
        console.error('Chưa kết nối được SQL Server:', e.message);
    }
});
