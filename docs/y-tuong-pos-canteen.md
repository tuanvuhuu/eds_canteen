# Edison POS – Ý tưởng mở rộng & định hướng giao diện

> Bổ sung cho bảng 7 nhóm chức năng gốc (Quản lý tài khoản trả trước, Nạp tiền, Thanh toán, Hạn mức, Kiểm soát, Quản lý bán hàng, Quản trị).
> Mockup tương tác: [`mockup/pos-v2.html`](../mockup/pos-v2.html)

## 1. Nhận diện người mua tại quầy (nhanh là sống còn – giờ ra chơi chỉ 15–20 phút)
| Cách | Ghi chú |
|---|---|
| Thẻ học sinh RFID/NFC | Nhanh nhất (<1s). Thẻ mất → khoá ngay trên app phụ huynh. |
| QR động trên app HS/PH | Mã đổi mỗi 30s, chống chụp màn hình dùng lại. |
| Tìm theo tên / lớp / mã HS | Dự phòng khi quên thẻ; hiện ảnh đại diện để thu ngân đối chiếu. |
| Nhận diện khuôn mặt (giai đoạn sau) | Cần sự đồng ý của phụ huynh, cân nhắc quy định bảo vệ dữ liệu cá nhân. |

## 2. Tiền trả trước & nạp tiền (phụ huynh cấp cho học sinh tiểu học, trung học)
- **Phân bổ theo mục đích**: hạn mức trả trước cho *Ăn trưa* (chỉ dùng ở Canteen) và *Mua sắm / Ăn nhẹ* (Coffee/School Shop) → phụ huynh kiểm soát mục đích chi tiêu.
- **Tài khoản trả trước gia đình**: anh chị em dùng chung một nguồn nạp của phụ huynh, hạn mức riêng từng bé.
- **Tự động nạp** khi số dư trả trước < ngưỡng (phụ huynh liên kết ngân hàng / ví điện tử) + cảnh báo số dư thấp.
- **VietQR động** cho mỗi lần nạp (mã tham chiếu = mã HS) → đối soát tự động, không cần kế toán khớp tay.
- Cuối năm: chuyển số dư sang năm học mới hoặc hoàn tiền khi HS nghỉ học.

## 3. Hạn mức & kiểm soát (điểm khác biệt so với POS thông thường)
- Hạn mức theo **ngày / tuần / tháng**, theo **từng shop**, theo **khung giờ** (không cho mua trong giờ học).
- **Chặn theo danh mục**: nước ngọt có ga, đồ chiên, đồ ăn vặt… phụ huynh tự bật/tắt.
- **Dị ứng & dinh dưỡng**: gắn nhãn dị ứng cho món (đậu phộng, sữa, hải sản…); POS cảnh báo đỏ khi HS bị dị ứng chọn món đó.
- **Vượt hạn mức** → 3 lựa chọn tại quầy: bỏ bớt món / trả phần chênh bằng tiền mặt / gửi yêu cầu phụ huynh duyệt ngay trên app.
- Thông báo **realtime** cho phụ huynh mỗi giao dịch + báo cáo tuần (đã ăn gì, ở đâu, bao nhiêu).

## 4. Bán hàng tại quầy (học hỏi KiotViet, Sapo, Square, Toast)
- **Nhiều đơn song song** (tab Đơn 1, Đơn 2…) – phục vụ hàng đợi đông.
- Màn hình cảm ứng: thẻ sản phẩm lớn, chạm là thêm, số lượng hiện ngay trên thẻ.
- Quét mã vạch + phím tắt: F2 nhận diện HS, F3 tìm hàng, F9 thanh toán, Esc huỷ.
- **Thanh toán kết hợp**: Tiền trả trước + Tiền mặt, Tiền trả trước + QR…
- **Treo đơn**, ghi chú món (ít đá, không hành), giảm giá có phân quyền.
- **Màn hình phụ hướng về khách**: HS thấy món, số tiền, số dư trả trước còn lại.
- **Chế độ offline**: mất mạng vẫn bán (giới hạn số tiền offline/HS), có mạng thì đồng bộ.

## 5. Đặt trước & giảm hàng đợi
- HS/PH **đặt trước trên app** (bữa sáng, đồ uống giờ ra chơi), chọn khung giờ nhận → POS có hàng “Đơn đặt trước” để chuẩn bị sẵn.
- **Thực đơn tuần** của Canteen hiển thị trên app; đăng ký suất ăn theo tháng.
- **Kiosk tự phục vụ** cho Coffee Shop: HS quẹt thẻ – chọn món – nhận số thứ tự.

## 6. Đối tượng khác học sinh
- **Giáo viên / nhân viên**: giá nội bộ, **ghi nợ cuối tháng** (trừ lương), hạn mức công nợ.
- **Khách vãng lai / phụ huynh**: tiền mặt, QR, thẻ ngân hàng.

## 7. Quản lý shop & đối soát
- **Mở ca / chốt ca**: tiền đầu ca, tổng thu theo phương thức, chênh lệch tiền mặt.
- Đối soát doanh thu theo shop; nếu shop là **đối tác thuê** → tính phí/hoa hồng, xuất bảng thanh toán định kỳ.
- **Kho**: tồn kho, cảnh báo sắp hết, **hạn sử dụng** (Canteen), nhập hàng, kiểm kê.
- **Hoá đơn điện tử** từ máy tính tiền (bắt buộc với hộ/doanh nghiệp bán lẻ theo quy định hiện hành) – xem lại với kế toán.
- Khuyến mãi: combo, giờ vàng, voucher sự kiện, **điểm thưởng** cho hành vi tốt (ăn lành mạnh, đọc sách).

## 8. Quản trị & an toàn
- Hoàn tiền một phần/toàn phần, **duyệt 2 cấp** khi vượt ngưỡng; nhật ký thao tác (audit log) không xoá được.
- Mã PIN cho giao dịch lớn; khoá thẻ khi mất; phân quyền thu ngân / quản lý shop / kế toán / BGH.
- Tích hợp: hệ thống quản lý học sinh (mã HS), kế toán (MISA…), cổng thanh toán (VNPay, MoMo, VietQR).

## 9. Ánh xạ mockup → `components-ui` có sẵn
| Phần giao diện | Component dùng lại |
|---|---|
| Nút, nút có loading/tooltip | `button` (MyButton – Primer Button) |
| Nhãn dị ứng, “Bán chạy”, loại người mua | `tag` (Tag – variant danger/attention/success) |
| Trạng thái đơn đặt trước | `status-label` / `status-label-small` |
| Hộp thoại thanh toán, nhận diện HS | `modal` (MyModal + ModalActions) |
| Ảnh sản phẩm lazy | `lazy-image`, `image-preview` |
| Avatar HS | `user-avatar-text`, `name-and-avatar` |
| Ô nhập số tiền | `text-input-number` (class `input-align-right`) |
| Giỏ trống / không tìm thấy | `empty-warning`, `place-holder` |
| Tiến trình đơn | `steps` |
| Báo cáo ca, đối soát | `data-grid`, `data-table`, `export-excel-button`, `date-range-quick-input` |

Màu chủ đạo lấy từ `--primary` (tokens.css) – đổi runtime theo `layout.mainColor`, nên mỗi trường/shop có thể có màu riêng.
