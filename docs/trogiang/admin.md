---
sidebar_position: 2
---
import Shot from '@site/src/components/Shot';

# Quản trị viên

Quản trị viên dựng khung đào tạo (khoa → chuyên ngành → chương trình đào tạo → học phần), tạo lớp và tài khoản, rồi cấu hình AI cho toàn hệ thống. Thứ tự nên làm khi bắt đầu một học kỳ:

1. Tạo **Khoa**, **Chuyên ngành**, **Chương trình đào tạo** (nếu chưa có).
2. Tạo **Học phần** và gán vào chương trình đào tạo.
3. Tạo tài khoản **giảng viên**.
4. Tạo **Lớp học**, gắn học phần và giảng viên.
5. Tạo tài khoản **sinh viên** (thêm từng người hoặc nhập Excel) và xếp vào lớp.

Sau đó giảng viên tự soạn bài học trong học phần.

## Khoa, Chuyên ngành, Chương trình đào tạo

Ba mục này cùng cách dùng: bấm **Tạo mới** để thêm, bấm dấu **⋮** trên thẻ để sửa hoặc xoá, gõ vào ô tìm kiếm để lọc.

- **Khoa**: đơn vị lớn nhất.
- **Chuyên ngành**: thuộc một khoa. Lọc theo khoa ở ô bên cạnh ô tìm kiếm.
- **Chương trình đào tạo (CTĐT)**: thuộc một chuyên ngành, chứa các học phần.

<Shot src="/img/hoctiep/admin/khoa.jpg" caption="Danh sách khoa" />
<Shot src="/img/hoctiep/admin/chuyen-nganh.jpg" caption="Danh sách chuyên ngành, nhãn màu cho biết chuyên ngành thuộc khoa nào" />
<Shot src="/img/hoctiep/admin/ctdt.jpg" caption="Danh sách chương trình đào tạo" />

## Học phần

Mỗi thẻ học phần cho biết mã, học kỳ, số trợ giảng (bài học) và số học liệu AI. Lọc theo học kỳ hoặc CTĐT ở thanh trên cùng.

- **Tạo mới**: nhập mã, tên, học kỳ, CTĐT.
- **Bấm vào thẻ** để vào trong học phần. Bên trong học phần, quản trị viên có toàn bộ quyền như giảng viên (soạn bài, đặt hạn, xem lớp). Xem phần [Giảng viên](./teacher).
- Dấu **⋮** trên thẻ để sửa thông tin hoặc xoá học phần.

<Shot src="/img/hoctiep/admin/hoc-phan.jpg" caption="Danh sách học phần" />

## Lớp học

Lớp học nối học phần với giảng viên và sinh viên. Thẻ lớp cho biết số sinh viên.

**Tạo lớp**: bấm **Tạo mới**, nhập tên lớp, chọn **Môn học** (học phần) và **Giáo viên** (chọn được nhiều người), thêm mô tả nếu cần.

Nút vàng **"... sinh viên cần nhắc"** trên thanh trên cùng gom các sinh viên đang chậm hạn hoặc điểm thấp ở mọi lớp. Ngưỡng "điểm thấp" và "sắp hết hạn" chỉnh ở [Cài đặt](#cài-đặt).

<Shot src="/img/hoctiep/admin/lop-hoc.jpg" caption="Danh sách lớp học" />

## Người dùng

Bảng người dùng có email, mã sinh viên, tên, loại người dùng, CTĐT và ngày tạo. Lọc theo loại người dùng ở ô bên cạnh ô tìm kiếm.

**Thêm một người**: bấm **Tạo mới**, nhập họ tên, email, chọn vai trò:

| Vai trò | Ghi chú |
|---|---|
| Quản trị viên | Toàn quyền |
| Trưởng khoa | Xem học phần, phản hồi, bảng điều khiển trong khoa được giao |
| Giám đốc CTĐT | Xem học phần, phản hồi, phân tích trong CTĐT được giao |
| Giáo viên | Dạy lớp, soạn bài trong học phần được giao |
| Học sinh | Chỉ chọn riêng, không kết hợp vai trò khác. Nhập thêm mã sinh viên, CTĐT và lớp |

Tài khoản mới dùng mật khẩu mặc định của hệ thống. Ở lần đăng nhập đầu, hệ thống bắt người dùng đặt mật khẩu mới (ít nhất 6 ký tự, có chữ hoa, chữ thường và số).

**Thêm nhiều người**: bấm **Nhập excel**, tải file mẫu, điền danh sách rồi tải lên.

**Sửa**: bấm biểu tượng bút ở cột Hành động để đổi thông tin, vai trò hoặc lớp.

**Đặt lại mật khẩu** khi người dùng quên: bấm biểu tượng khiên ở cột Hành động.

<Shot src="/img/hoctiep/admin/them-nguoi-dung.jpg" caption="Thêm người dùng, chọn vai trò" />
<Shot src="/img/hoctiep/admin/nguoi-dung.jpg" caption="Danh sách người dùng (thông tin cá nhân đã được làm mờ)" />

## Phản hồi

Menu **Phản hồi** gom mọi ý kiến từ sinh viên. Quản trị viên thấy của toàn hệ thống; giảng viên chỉ thấy của lớp mình.

| Mục | Nội dung |
|---|---|
| **Phản hồi Chat AI** | Sinh viên đánh giá một câu trả lời của trợ giảng là chưa tốt (sai kiến thức, khó hiểu, làm hộ quá nhiều...). Lọc theo học phần, lớp, trợ giảng, lý do; tải Excel. |
| **Phản hồi trợ giảng** | Sinh viên báo vấn đề về Bài giảng, Tài liệu HT hoặc Bài tập AI của một bài. Người phụ trách trả lời và đánh dấu đã xử lý. |
| **Sinh viên hỏi** | Câu hỏi sinh viên gửi giảng viên lớp mình. Câu chờ lâu nhất đứng trên cùng. |
| **Thông báo cho sinh viên** | Giảng viên gửi thông báo cho cả lớp, xem sinh viên trả lời. |
| **Báo lỗi câu hỏi** | Sinh viên báo một câu trong Bài tập AI bị sai đề hoặc sai đáp án. |

<Shot src="/img/hoctiep/admin/phan-hoi-chat.jpg" caption="Phản hồi Chat AI" />

## Phân tích

Bảng phân tích tổng quan theo **Khoa**, **Ngành**, **CTĐT** và **Lớp**: số sinh viên, số chuyên ngành, số trợ giảng, sinh viên hoạt động tích cực nhất. Bấm biểu tượng tải ở góc phải để xuất dữ liệu.

<Shot src="/img/hoctiep/admin/phan-tich.jpg" caption="Phân tích tổng quan theo khoa" />

## Duyệt điểm AI

AI chấm câu tự luận và điền khuyết; điểm chỉ thành **chính thức** khi được duyệt. Câu trả lời giống hệt nhau (không tính hoa thường, dấu câu, khoảng trắng) được gộp lại để duyệt một lần. Lần sau có sinh viên trả lời y hệt, hệ thống dùng lại điểm đã duyệt.

Với mỗi nhóm câu trả lời: xem đề, câu trả lời, đáp án mẫu, nhận xét và điểm AI đề xuất → sửa **Điểm duyệt** nếu cần → bấm **Duyệt**. Tích nhiều nhóm rồi bấm **Duyệt ... nhóm đã chọn** để duyệt hàng loạt.

Quản trị viên duyệt được mọi lớp. Cách làm chi tiết xem ở [Giảng viên → Duyệt điểm AI](./teacher#duyệt-điểm-ai).

<Shot src="/img/hoctiep/admin/duyet-diem.jpg" caption="Duyệt điểm AI (tên sinh viên đã được làm mờ)" />

## Cài đặt

- **Cảnh báo sinh viên**: ngưỡng điểm thấp (0–10), số ngày báo trước hạn, số ngày còn giữ cảnh báo sau hạn. Bấm **Lưu ngưỡng**.
- **Model AI cho gen / chấm**: chọn nhà cung cấp và model cho từng việc: soạn Bài giảng AI, tạo đề Bài tập AI, chấm bài, tách chương giáo trình, sinh slide, soạn Tài liệu HT... Khoá API lấy từ môi trường máy chủ, chỉ quản trị viên đổi được.

<Shot src="/img/hoctiep/admin/cai-dat.jpg" caption="Cài đặt hệ thống" />

## Trưởng khoa và Giám đốc CTĐT

Hai vai trò này chỉ xem, trong phạm vi khoa hoặc CTĐT được giao:

- **Trưởng khoa**: Chuyên ngành, CTĐT, Học phần, Phản hồi (Chat AI, trợ giảng, báo lỗi câu hỏi), Bảng điều khiển.
- **Giám đốc CTĐT**: Học phần, Phản hồi (Chat AI, trợ giảng, báo lỗi câu hỏi), Phân tích.

Giao diện các mục giống phần của quản trị viên ở trên.
