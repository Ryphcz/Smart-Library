const path = require('path');
const express = require('express');
const rateLimit = require('express-rate-limit');
const { auth, requireRole, sign } = require('./middleware/auth');
const { createControllers } = require('./controllers');
const { wrap, errorHandler } = require('./utils/http');

// Tạo ứng dụng Express từ các Model (có thể truyền Model giả khi kiểm thử)
function createApp(models) {
    const app = express();
    const c = createControllers({ models, sign });
    const deps = { c, wrap, auth, requireRole };

    app.disable('x-powered-by');
    app.use(express.json({ limit: '1mb' }));
    app.use(express.urlencoded({ extended: true }));

    // Giới hạn số lần đăng nhập
    app.use('/api/auth/login', rateLimit({
        windowMs: 15 * 60 * 1000,
        max: 30,
        standardHeaders: true,
        legacyHeaders: false
    }));

    app.use('/api/auth', require('./routes/auth')(deps));
    app.use('/api/books', require('./routes/books')(deps));
    app.use('/api/categories', require('./routes/categories')(deps));
    app.use('/api/readers', require('./routes/readers')(deps));
    app.use('/api/loans', require('./routes/loans')(deps));
    app.use('/api/dashboard', require('./routes/dashboard')(deps));
    app.use('/api/notifications', require('./routes/notifications')(deps));

    // Giao diện (View)
    app.use(express.static(path.join(__dirname, 'public')));
    app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));

    app.use((req, res) => res.status(404).json({ message: 'Không tìm thấy đường dẫn.' }));
    app.use(errorHandler);
    return app;
}

module.exports = { createApp };
