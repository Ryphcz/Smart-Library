# Smart Library

Hệ thống quản lý thư viện: Node.js (Express) + SQL Server + Bootstrap 5.

## Chức năng

- **Sinh viên**: đăng ký, đăng nhập, xem danh mục sách (có ảnh bìa), tìm kiếm, lọc danh mục, mượn sách (14 ngày), trả sách, xem thông báo.
- **Thủ thư (Staff)**: xem sách, xem độc giả, lập phiếu mượn, trả sách, xem sách quá hạn, dashboard.
- **Admin**: toàn bộ quyền của Staff, thêm / sửa / xóa sách (xóa mềm).
- Quy tắc mượn: tối đa 5 cuốn cùng lúc, không được mượn khi đang có sách quá hạn.

## Cài đặt

1. **Cài** Node.js 18+ và SQL Server (bật SQL Server Authentication, TCP/IP port 1433).
2. **Chạy 3 file SQL trong SSMS theo thứ tự**:
   1. `sql/CauTrucSmartLibraryDB.sql`
   2. `sql/DuLieuMau.sql`
   3. `sql/BoSung.sql`
3. **Cài thư viện**: `npm install`
4. **Tạo file `.env`**: sao chép `.env.example` thành `.env`, điền `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`.
5. **Tạo tài khoản mẫu**: `npm run seed`
6. **Chạy**: `npm start`, mở http://localhost:3000

## Tài khoản mẫu

| Tài khoản | Mật khẩu | Vai trò |
|---|---|---|
| admin (hoặc `ADMIN_USERNAME` trong `.env`) | admin123 (hoặc `ADMIN_PASSWORD` trong `.env`) | Admin |
| thuthu | staff123 | Staff |
| SV001, SV002, SV003 | 123456 | Student |

## Ảnh bìa sách

Mỗi sách có trường **URL ảnh bìa**. Có thể dán link ảnh trên mạng, hoặc đặt file vào `public/img/books/` rồi nhập `/img/books/ten-file.jpg`. Sách chưa có ảnh (hoặc ảnh lỗi) sẽ hiện khung màu kèm tên sách.

## Cấu trúc

Mã nguồn tổ chức theo mẫu phân lớp (Layered) và MVC: lớp trên chỉ gọi lớp ngay bên dưới.

```
public/              View: các trang HTML, css, js (giao diện)
routes/              Nối đường dẫn + middleware với controller
controllers/         Controller: kiểm tra đầu vào, gọi Model, trả phản hồi HTTP
models/              Model: toàn bộ truy vấn SQL và quy tắc nghiệp vụ (không biết gì về HTTP)
middleware/auth.js   JWT + phân quyền theo vai trò
utils/               validators (kiểm tra dữ liệu), errors (lỗi nghiệp vụ), http (xử lý lỗi chung)
config/database.js   Kết nối SQL Server
app.js               Lắp ráp ứng dụng Express từ các Model
server.js            Điểm khởi động (ghép Model thật + lắng nghe cổng)
sql/                 Cấu trúc, dữ liệu mẫu, bổ sung (view, procedure, index)
scripts/seed.js      Tạo dữ liệu mẫu
tests/               Kiểm thử đơn vị và tích hợp
```

## Kiểm thử

```
npm test                 # chạy toàn bộ kiểm thử (không cần SQL Server)
npm run test:coverage    # kèm độ phủ câu lệnh / nhánh / hàm
```

- Kiểm thử đơn vị (UT01–UT43): validators, errors, middleware, các Model (dùng pool/bcrypt/jwt giả), hàm tiện ích giao diện.
- Kiểm thử tích hợp (IT01–IT13): middleware + validators + controller + bộ xử lý lỗi, Model được thay bằng stub.
- Kiểm thử chức năng/hệ thống trên SQL Server thật được thực hiện thủ công theo danh sách ca kiểm thử trong báo cáo.
