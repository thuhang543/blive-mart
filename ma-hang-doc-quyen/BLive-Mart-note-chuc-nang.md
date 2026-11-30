# BLive Mart — Mã hàng độc quyền
## Note chức năng gửi đội code

### 1. Admin
- **Vị trí menu.** Khách hàng → Mã hàng độc quyền, ngay dưới Vị trí & Bổ nhiệm. Dùng thanh điều hướng tối, biểu mẫu, tab và nút cam theo giao diện Admin hiện tại.
- **Danh mục mã hàng.** Chọn sản phẩm từ danh mục hiện có, dùng mã SKU làm khóa. Một hồ sơ quản lý gắn với một SKU. Mỗi hồ sơ có người quản lý (ID tài khoản), GĐPTKH trực tiếp, trạng thái và đơn đầu kích hoạt.
- **Địa bàn độc quyền.** Gán 10 xã/phường cho người quản lý. Mỗi cặp SKU + xã/phường chỉ có một hồ sơ hiệu lực và tối đa một người phụ trách đã duyệt. Một xã/phường có thể có người phụ trách khác nhau cho các SKU khác nhau.
- **Địa chỉ nhận hàng.** Lưu tỉnh/thành, mã xã/phường và địa chỉ cụ thể. Xã/phường nhận hàng phải nằm trong 10 địa bàn. Khi chọn xã/phường, tra bảng phân tuyến để hiện tên và ID tài khoản Tổng kho. Nếu chưa có Tổng kho, đánh dấu để xử lý và giữ hồ sơ theo dõi. Nếu có nhiều kho khớp, cần giải quyết phân tuyến trước khi ghi nhận khoản thưởng Tổng kho.
- **Phân tuyến Tổng kho.** Gán danh sách xã/phường cho từng kho, với ngày hiệu lực. Lưu lịch sử thay đổi. Chốt bên hưởng bằng địa chỉ nhận của đơn kích hoạt đủ điều kiện và lưu kết quả phân tuyến trên đơn.
- **Tuyến giới thiệu.** Gắn đúng ID GĐPTKH trực tiếp với người quản lý. Khi tạo/duyệt NPP, lưu cây GĐPTKH theo quy tắc đã chốt. Cây giới thiệu và phân công SKU + xã/phường là hai quan hệ riêng. Kiểm tra tài khoản nhận thưởng cấp GĐ cộng đồng qua tuyến cấp trên, có màn hình xem người hưởng trước khi lưu.
- **Duyệt hồ sơ.** Nháp → Chờ duyệt → Hiệu lực. Kiểm tra ID tài khoản, 10 xã/phường hợp lệ, địa chỉ nhận và đơn kích hoạt. Quản lý đề cử người phụ trách, công ty xác nhận và gán ID. Kích hoạt hoặc liên kết tài khoản NPP miễn phí cho người quản lý và người phụ trách theo chính sách. Đủ 10 người đã duyệt thì mở quyền gửi đăng ký mã mới.
- **Cấu hình thưởng.** Tách cấu hình theo gói, loại quyền lợi, vai trò, mốc kích hoạt, giá trị, ngày hiệu lực. Hỗ trợ tiền cố định cho thưởng đơn đầu và tỷ lệ cho hoa hồng doanh số. Mức mở đầu theo PDF của gói 30 triệu là 3.000.000đ cho Tổng kho (theo địa chỉ nhận) và 3.000.000đ cho GĐPTKH trực tiếp. GĐ cộng đồng có ô cài riêng, mặc định chờ xác nhận.
- **Đối soát.** Hiển thị từng khoản theo đơn, tài khoản, vai trò, căn cứ (địa chỉ, SKU hoặc tuyến), số tiền và trạng thái. Cùng một chủ tài khoản kiêm hai vai trò có thể hưởng hai khoản riêng. Ghi lịch sử cập nhật, duyệt, chuyển địa bàn và thay đổi mức thưởng.

### Quản lý xã/phường đã gán
- Admin mở **Quản lý xã/phường đã gán** để xem mã hàng, quản lý, người phụ trách và trạng thái địa bàn.
- **Đổi người phụ trách.** Kiểm tra trùng ID trong cùng mã hàng, xác nhận ID mới và lưu lịch sử người cũ, người mới, thời điểm. Áp dụng người mới cho giao dịch phát sinh sau thời điểm hiệu lực.
- **Thu hồi.** Hiện xác nhận theo mã hàng và địa bàn. Bỏ xã/phường khỏi phạm vi hồ sơ, giữ lịch sử phân công, cho phép hồ sơ khác chọn lại. Nếu thu hồi xã/phường nhận hàng, yêu cầu chọn lại địa chỉ. Khoản hoa hồng đã ghi nhận giữ nguyên thông tin người hưởng tại thời điểm phát sinh.
- **Nghiệm thu.** Thử đổi người phụ trách, hủy thao tác, thu hồi và tải lại trang. Kiểm tra địa bàn được mở lại trong danh sách chọn, lịch sử còn đủ và hồ sơ đang nắm độc quyền vẫn được kiểm tra trùng đúng mã hàng.

### Bộ lọc và tìm kiếm
- **Admin.** Danh sách hồ sơ lọc đồng thời theo số điện thoại, ID tài khoản, mã hoặc tên sản phẩm, tỉnh/thành và xã/phường. Chọn tỉnh/thành trước, sau đó mới tìm hoặc chọn xã/phường. Đổi tỉnh/thành thì xóa xã/phường đang lọc.
- **Người dùng.** Danh sách địa bàn cho phép lọc theo SĐT, ID người phụ trách, mã hoặc tên sản phẩm, tỉnh/thành và xã/phường trong phạm vi tài khoản được xem.
- **Ô chọn.** Khi mở danh sách thả xuống, ô tìm nhanh nằm ở đầu bảng và danh sách kết quả cuộn bên dưới. Áp dụng cả khi chọn nhiều xã/phường. Tìm sản phẩm theo mã hoặc tên, tài khoản theo tên, SĐT hoặc ID, địa bàn theo tên. Giữ lựa chọn hiện tại khi tìm, hiện thông báo nếu không có kết quả. Nút Xóa lọc đưa danh sách về trạng thái ban đầu.
- **Nghiệm thu.** Thử kết hợp nhiều điều kiện, tìm tiếng Việt có hoặc không dấu, đổi tỉnh/thành để kiểm tra danh sách xã/phường cập nhật, và xóa lọc để hiện đủ các dòng.

### 2. Luồng đơn và quyền lợi
| Tình huống | Cách xử lý |
|---|---|
| Đơn đầu 30 triệu của Quản lý mã hàng | Công ty xử lý, giao hàng và hóa đơn. Khi đủ điều kiện, thưởng một lần cho từng vai trò được xác định. Khi xã/phường chưa có Tổng kho, hệ thống hiển thị khoản Tổng kho chờ xử lý. |
| Từ đơn thứ hai | Tổng kho xử lý, giao hàng và hưởng chính sách hiện có. Áp dụng cách xử lý đã được chốt cho địa bàn chưa có kho. |
| Đơn có nhiều SKU | Tính 2% cho Quản lý và 3% cho người phụ trách trên giá niêm yết × số lượng của từng SKU khớp với xã/phường giao hàng. Nếu vị trí phụ trách còn trống, phần 3% thuộc công ty. |
| Hoa hồng GĐPTKH 1% | Tính trên giá niêm yết của doanh số đủ điều kiện. Cần chốt phạm vi trước khi bật tự động. Trang 7 và 10 ghi theo mã độc quyền tại 10 xã/phường. Trang 8 và 9 ghi theo NPP trong cây, bao gồm mọi sản phẩm. |
| Lô hàng cấp cho người phụ trách | Quản lý phân hàng từ lô nhập ban đầu và ghi số lượng/số tiền thực nhận. 3 triệu là ví dụ, người quản lý có thể chọn mức khác. Nên ghi riêng việc chuyển hàng và thu tiền từ lô cũ để tránh sinh doanh số/thưởng trùng. |

**Đề xuất kỹ thuật.** Dùng mã xã/phường, ID tài khoản và SKU có sẵn. Kiểm tra trùng ngay tại lúc duyệt, kể cả khi hai admin duyệt đồng thời. Lưu ảnh chụp SKU, giá niêm yết, địa chỉ giao, phiên bản chính sách, tài khoản hưởng và căn cứ tính khi đơn đủ điều kiện. Khóa chống ghi trùng theo đơn kích hoạt hoặc dòng hàng + loại quyền lợi + vai trò. Hủy/hoàn phải đảo theo khoản gốc, kể cả hoàn một phần. Các thay đổi cấu hình áp dụng theo hiệu lực đã duyệt. Chỉ người có quyền mới sửa mức thưởng và truy cập đối soát.

### 3. Giao diện người dùng
- **Vị trí menu.** Thêm Mã hàng độc quyền ngay dưới Cộng đồng trong menu tài khoản. Có hai tab Mã hàng của tôi và Quyền lợi của tôi. Giữ thanh đầu trang tím và bố cục thẻ trắng của giao diện hiện tại.
- **Quản lý mã hàng.** Xem mã hàng, địa chỉ nhận, Tổng kho khớp, 10 xã/phường và tiến độ duyệt, mức 2% và lịch sử quyền lợi. Chọn xã/phường còn trống để đề cử ID NPP, có thể ghi số tiền hàng bàn giao. Xem trạng thái đề cử và gửi đăng ký thêm mã khi đủ 10 người được duyệt.
- **Người phụ trách xã/phường.** Xem mã hàng, xã/phường, trạng thái được duyệt, mức 3% và các giao dịch của mình. Xem trạng thái tài khoản NPP.
- **Tổng kho.** Xem xã/phường được phân tuyến, thưởng đơn đầu theo đơn, tình trạng đối soát và các đơn tiếp theo do kho xử lý.
- **GĐPTKH.** Xem hồ sơ trực tiếp phát triển, NPP trong cây và lịch sử thưởng/hoa hồng thuộc quyền tài khoản.
- **GĐ cộng đồng.** Xem các hồ sơ và khoản thưởng thuộc tuyến được duyệt theo cấu hình. Mỗi tài khoản chỉ xem dữ liệu trong phạm vi quyền được cấp.

### 4. Cần sếp chốt trước khi mở chi trả
1. **GĐ cộng đồng.** Gói nào được thưởng, số tiền, trả một lần hay theo sự kiện khác, lấy GĐ cộng đồng cấp trên từ tài khoản nào, xử lý ra sao khi thiếu tuyến hoặc một người kiêm nhiều vai trò. Tin nhắn xem trước có nhắc 2 triệu ở gói 120 triệu. Chưa đủ dữ kiện để áp dụng con số này cho gói 30 triệu.
2. **Hoa hồng 1% GĐPTKH.** Chọn theo SKU + 10 xã/phường hay theo toàn bộ SKU đủ điều kiện trong cây NPP. Chốt cách ghi nhận khi đổi tuyến.
3. **Đơn đủ điều kiện.** Chốt thời điểm xác nhận (thanh toán, giao hàng hoặc qua đối soát), cơ chế cộng ví, xử lý hủy/hoàn và địa bàn chưa có Tổng kho. Chốt cách xử lý khi đơn kích hoạt có địa chỉ khác với địa chỉ trên hồ sơ.

### 5. Thông báo kiểm tra và nghiệm thu
- **Trùng mã hàng và địa bàn.** Khi chọn SKU và tỉnh/thành, đánh dấu xã/phường đã có hồ sơ đang hiệu lực, hiển thị ID người quản lý. Khóa lựa chọn ở danh sách địa bàn. Nếu chọn xã/phường trùng ở địa chỉ nhận, hiện lỗi cạnh trường và chặn lưu/gửi duyệt. Nút **Kiểm tra trùng** cho phép đối chiếu trước khi lưu.
- **Trùng đề cử.** Khi nhập ID, chuẩn hóa khoảng trắng và hoa/thường để so sánh trong cùng hồ sơ. Nếu ID đã được gán hoặc có đề cử chờ duyệt, báo rõ xã/phường và trạng thái. Xã/phường đã có người phụ trách hoặc đề cử chỉ hiển thị trạng thái, không cho chọn để gửi đề cử mới.
- **Kiểm tra lại khi lưu hoặc duyệt.** Kiểm tra ở máy chủ trong giao dịch cập nhật. Nếu dữ liệu đã đổi kể từ lúc mở màn hình, trả lỗi theo trường và yêu cầu chọn lại. Thông báo thiếu số lượng xã/phường, địa chỉ ngoài phạm vi và chưa có Tổng kho theo từng tình huống.
- Cùng SKU và cùng xã/phường bị trùng → chặn duyệt. SKU khác, cùng xã/phường → cho phép nếu đáp ứng các điều kiện còn lại.
- Chọn xã/phường có kho → hiện đúng kho. Chọn xã/phường chưa có kho → hiện chờ xử lý. Địa chỉ ngoài phạm vi 10 xã/phường → chặn gửi duyệt.
- Kho và GĐPTKH cùng người, đơn đầu đủ điều kiện → hai khoản độc lập, mỗi khoản 3 triệu theo cấu hình mẫu. Gửi lại cùng sự kiện → không ghi trùng.
- Đơn tiếp theo có nhiều SKU, một SKU đúng địa bàn → 2% và 3% trên dòng đúng. Địa bàn chưa có người phụ trách → phần 3% thuộc công ty.
- GĐ cộng đồng và quy tắc 1% thiếu cấu hình → hiển thị chờ xác nhận. Hoàn một phần → đảo phần tương ứng của từng khoản gốc.
- Người quản lý đề cử một ID, admin duyệt → người phụ trách nhìn thấy mã và xã/phường của mình. Đủ 10 người duyệt → mở đăng ký thêm mã.

Nguồn đối chiếu: file “BLive Mart – Chính sách mã hàng độc quyền (1)(1).pdf”, trang 4–21, 26, 31–36 và ảnh chụp tin nhắn yêu cầu bổ sung của sếp. Vị trí menu và bố cục đối chiếu với hai ảnh giao diện Admin và người dùng BLive Mart. Giao diện demo dùng tài khoản, mã SKU và địa bàn giả lập.
