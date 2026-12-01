# BLive Mart — Mã hàng độc quyền
## 1. Hồ sơ địa bàn trong Admin
- Một hồ sơ gồm một SKU, người quản lý, người giới thiệu, gói xã/phường và địa chỉ nhận hàng. Chọn tỉnh/thành trước rồi chọn xã/phường, áp dụng cho hồ sơ, đề cử NPP, mô phỏng đơn và bộ lọc ví. Khi đổi tỉnh/thành, xóa xã/phường đã chọn và chỉ hiện xã/phường thuộc tỉnh/thành đó. Các ô chọn và lọc mã hàng dùng dropdown có ô tìm bên trong, tìm theo SKU hoặc tên sản phẩm.
- Đổi trường GĐPTKH trực tiếp thành Người giới thiệu. Chọn vai trò GĐPTKH hoặc GĐ cộng đồng rồi chọn tài khoản. Nếu chọn GĐPTKH, hiển thị GĐ cộng đồng theo tuyến. Nếu chọn GĐ cộng đồng, kết thúc tại tài khoản đã chọn.
- Gói mặc định gồm 1 xã/phường giá 5.000.000đ, 5 xã/phường giá 15.000.000đ và 10 xã/phường giá 30.000.000đ. Trong Cấu hình thưởng và xã/phường, Admin có nút Thêm gói để nhập số xã/phường, giá và thưởng của gói mới. Không lưu hai gói có cùng số xã/phường. Gói mới hiện trong danh sách chọn gói trên hồ sơ sau khi lưu. Hồ sơ đã duyệt vẫn đổi được gói. Khi chọn gói nhỏ hơn, hệ thống giảm các địa bàn còn trống trước. Địa bàn đã có người phụ trách hoặc đề cử cần Admin thu hồi nếu vượt giới hạn gói. Lưu gói mới khi đã chọn đủ số xã/phường. Khoản hoa hồng đã ghi vẫn giữ theo từng đơn.
- Giới hạn chọn, điều kiện đủ địa bàn khi duyệt, tiến độ phân công và điều kiện mở đăng ký mã mới đều lấy số xã/phường từ gói. Địa chỉ nhận phải thuộc phạm vi được chọn. Khi chọn xã/phường nhận hàng, tra Tổng kho từ dữ liệu phân tuyến có sẵn và hiển thị trên hồ sơ. Thưởng Tổng kho của đơn đầu lấy theo địa chỉ nhận hàng trên đơn.
- Trạng thái hồ sơ gồm Nháp, Chờ duyệt và Đã duyệt. Mỗi cặp SKU và xã/phường chỉ thuộc một hồ sơ đang được áp dụng. Cho đổi người phụ trách hoặc thu hồi địa bàn có xác nhận. Giữ lịch sử thay đổi và người hưởng của các khoản đã ghi nhận.
- Bộ lọc hồ sơ gồm ID, số điện thoại, SKU, tỉnh/thành và xã/phường. Khi gán, từ chối trùng SKU và xã/phường.

## 2. Đề cử người phụ trách
- Người quản lý mở Đề cử người phụ trách, chọn mã hàng độc quyền và xã/phường còn trống, nhập ID NPP và SĐT rồi gửi duyệt. Bỏ số tiền bàn giao khỏi màn hình này.
- Danh sách hiển thị ngày gửi, mã hàng, xã/phường, ID NPP, SĐT và trạng thái Chờ duyệt, Đã duyệt hoặc Từ chối. Lọc theo trạng thái và tìm theo SKU, địa bàn, ID hoặc SĐT.
- Admin mở Duyệt đề cử. Khi duyệt, kiểm tra lại hồ sơ, mã hàng, địa bàn và ID NPP, sau đó gán NPP vào đúng địa bàn được đề cử. Nếu từ chối, nhập lý do và trả địa bàn về trạng thái còn trống. Người dùng xem trạng thái và lý do trong danh sách.

## 3. Ví hoa hồng và thông báo
- Mỗi dòng ghi nhận gồm mã đơn, mã hàng, địa bàn giao, người hưởng, vai trò, số lượng, giá niêm yết, tỷ lệ và số tiền được cộng. Hoa hồng dòng hàng bằng số lượng đủ điều kiện × giá niêm yết mỗi sản phẩm × tỷ lệ.
- Tỷ lệ mặc định GĐPTKH 1%, quản lý mã hàng 2%, người phụ trách 3%. GĐ cộng đồng được chọn làm người giới thiệu thì không tạo thêm tầng GĐ cộng đồng. Thưởng đơn đầu được cấu hình theo từng gói, tách khỏi hoa hồng doanh số. Mức chưa chốt để trống.
- Ví hiển thị Lịch sử giao dịch gần đây. Bấm Bộ lọc & Xem tất cả để lọc theo mã đơn, mã hoặc tên sản phẩm, xã/phường, loại khoản nhận và ngày ghi nhận. Thông báo có mã đơn, mã hàng, xã/phường và số tiền đã cộng. Chi tiết cộng ví hiện công thức. Xem đơn mở chi tiết đúng đơn và dòng hàng phát sinh. Ví dụ 2 chai × 235.000đ × 3% = 14.100đ.
- Bản mẫu cho ghi nhận đơn thử vào ví để kiểm tra thông báo. Khi triển khai thật, dùng sự kiện đơn đủ điều kiện, chống cộng trùng theo đơn/dòng hàng và vai trò, đồng thời giữ dữ liệu đã ghi nhận nếu đổi người hưởng. Chốt riêng quy tắc cộng ví, hủy/hoàn và mức thưởng còn trống.
