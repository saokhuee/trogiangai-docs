---
sidebar_position: 3
---
import Shot from '@site/src/components/Shot';

# Giảng viên

Việc của giảng viên chia làm ba nhóm:

1. **Chuẩn bị bài**: đưa học liệu lên, tạo bài học (trợ giảng), để AI soạn Bài giảng 2.0, Bài giảng AI, Bài tập AI, Tài liệu HT rồi rà soát và xuất bản.
2. **Giao bài**: đặt thời gian học phần và hạn từng bài cho lớp.
3. **Theo dõi lớp**: xem ai cần giúp, nên dạy lại gì, duyệt điểm AI, trả lời câu hỏi của sinh viên.

Menu của giảng viên: **Lớp của tôi**, **Duyệt điểm AI**, **Học phần**, **Lớp học**, **Phản hồi**, **Phân tích**.

## Lớp của tôi

Màn hình mở đầu, trả lời ba câu hỏi cho từng lớp:

- **Ai cần giúp**: sinh viên chưa làm bài sắp hết hạn, điểm thấp, hoặc trả lời sai nhiều. Kèm lý do cụ thể.
- **Nên dạy lại gì**: phần bài mà nhiều sinh viên trả lời sai nhất, để ôn lại ở buổi học tới.
- **Từng bài đi đến đâu**: bao nhiêu sinh viên đã xem, đã làm từng bài.

Nút **Nhắc ... sinh viên** gửi nhắc nhở ngay cho những sinh viên trong danh sách.

<Shot src="/img/hoctiep/gv/lop-cua-toi.jpg" caption="Lớp của tôi" />

## Học phần

Mục **Học phần** liệt kê các học phần bạn dạy. Bấm vào một học phần để vào trong. Thanh bên của học phần gồm:

| Mục | Dùng để |
|---|---|
| **Trợ giảng** | Danh sách bài học, nơi soạn và xuất bản nội dung |
| **Giám sát** | Biểu đồ hoạt động của lớp trong học phần |
| **Phản hồi Chat AI** | Đánh giá của sinh viên về câu trả lời của trợ giảng trong học phần này |
| **Điểm số** | Bảng điểm Bài tập AI theo lớp |
| **Học liệu** | Học liệu gốc (đề cương) và Học liệu AI (tài liệu để AI soạn bài) |
| **Phân tích** | Phân tích kết quả học tập của học phần |
| **Cần nhắc nhở** | Sinh viên chậm hạn hoặc điểm thấp, số trên nhãn là số người. Bấm **Nhắc** để gửi nhắc, hoặc **Tải Excel** |

### Học liệu

Đưa học liệu lên trước khi tạo bài học, vì AI soạn nội dung từ đây.

- **Học liệu gốc**: đề cương học phần. Bấm **Chỉnh sửa** để cập nhật.
- **Học liệu AI**: giáo trình, bài giảng, tài liệu tham khảo (PDF, Word...). Bấm **Tạo mới** để tải tệp lên, hoặc **Tạo học liệu AI** để AI tách giáo trình thành từng chương.

<Shot src="/img/hoctiep/gv/hoc-lieu.jpg" caption="Học liệu của học phần" />

### Tạo bài học (trợ giảng)

Ở tab **Trợ giảng**, bấm **Tạo mới**:

1. Nhập **tên** bài, chọn **học liệu** (bắt buộc).
2. Nếu muốn có Bài tập AI, bật **Tạo đề kiểm tra**, chọn số lượng đề và cấu trúc: số câu, tổng điểm của Trắc nghiệm, Điền từ, Tự luận, Đúng sai.
3. Chọn **ngôn ngữ**, giữ **Không cho dán (paste)** nếu không muốn sinh viên dán câu trả lời vào câu tự luận và điền khuyết, thêm **đoạn lệnh (prompt) bổ sung** nếu muốn AI ra đề theo yêu cầu riêng.
4. Bấm tạo. AI soạn slide và đề trong vài phút.

<Shot src="/img/hoctiep/gv/tao-tro-giang.jpg" caption="Tạo trợ giảng mới" />

Mỗi thẻ bài học có các nút **Bài giảng 2.0**, **Bài giảng AI**, **Bài tập AI**, **Tài liệu HT**, cùng các biểu tượng:

- **Đồng hồ**: đặt hạn cho bài.
- **Công tắc**: bật/tắt bài với sinh viên.
- **Sao chép liên kết**: lấy đường dẫn mở bài này trên Chat AI để gửi cho sinh viên.
- **⋮**: sửa, xoá.

<Shot src="/img/hoctiep/gv/tro-giang.jpg" caption="Danh sách bài học trong học phần" />

<Shot src="/img/hoctiep/gv/thiet-lap-hoc-phan.jpg" caption="Thiết lập thời gian cho học phần" />

### Đặt thời gian và hạn nộp

- **Thiết lập** (thanh trên cùng của học phần): thời gian bắt đầu và kết thúc của học phần, áp dụng cho mọi lớp.
- **Biểu tượng đồng hồ** trên từng bài: hạn xem bài và thời gian làm Bài tập AI, đặt riêng cho từng lớp. Hạn phải nằm trong thời gian của học phần, nên cần **Thiết lập** học phần trước.

:::tip
Bài tập AI chưa đặt hạn thì hệ thống không biết sinh viên nào đang chậm, nên mục **Cần nhắc nhở** sẽ không báo cho bài đó.
:::

## Bài giảng 2.0

Bài giảng 2.0 là bài giảng có giọng đọc, chia thành các cảnh. Giữa các cảnh có câu hỏi kiểm tra. Bấm **Bài giảng 2.0** trên thẻ bài học. Trang có ba chế độ: **Xem**, **Soạn**, **Tình hình lớp**.

### Soạn

1. **Nguồn và yêu cầu**: dán nội dung, hoặc bấm **Lấy từ slide** / **Lấy từ học liệu** / **Tải tệp lên**. Chọn người học, thời lượng, ngôn ngữ, thêm yêu cầu riêng (ví dụ "dùng ví dụ thực tế, nhấn vào lỗi hay gặp"). Bấm **Soạn bài giảng**.
2. **Các cảnh**: sửa tên cảnh, lời giảng (mỗi dòng là một câu đọc và một phụ đề), câu hỏi kiểm tra. Ô **Viết lại** để nhờ AI sửa riêng một cảnh ("ngắn hơn", "thêm ví dụ"). Thêm, xoá, đổi thứ tự cảnh.
3. **Thuật ngữ và vận dụng**: danh sách thuật ngữ và bài vận dụng cuối bài.
4. Bấm **Tạo giọng đọc**, sau đó **Xuất bản**. Sinh viên trong lớp xem được ngay.

Câu hỏi trong bài có hai loại: **Kiểm tra sau khi giảng** và **Đoán trước khi giảng**. Câu "đoán trước" giúp sinh viên suy nghĩ trước khi nghe giảng.

<Shot src="/img/hoctiep/gv/bg2-soan.jpg" caption="Soạn Bài giảng 2.0" />

### Xem

Xem bài giống như sinh viên xem: phát giọng đọc, chuyển cảnh, trả lời câu hỏi, hỏi trợ giảng ở khung bên phải (Hỏi bài, Lời giảng, Mục lục, Thuật ngữ).

<Shot src="/img/hoctiep/gv/bg2-xem.jpg" caption="Xem Bài giảng 2.0" />

### Tình hình lớp

- **Nên làm trước buổi học tới**: gợi ý cụ thể, ví dụ "6/11 sinh viên trả lời sai lần đầu ở cảnh 3", "4 sinh viên dừng trước cảnh 5".
- **Từng cảnh**: tỉ lệ xem hết, tỉ lệ đúng câu hỏi, số câu hỏi sinh viên đặt.
- **Từng sinh viên**: ai đã xem đến đâu, trả lời đúng bao nhiêu.
- **Sinh viên đã hỏi gì**: các câu sinh viên hỏi trợ giảng, đã ẩn tên.

<Shot src="/img/hoctiep/gv/bg2-tinh-hinh-lop.jpg" caption="Tình hình lớp của Bài giảng 2.0" />

## Bài giảng AI

Bộ slide do AI soạn khi tạo bài học. Bấm **Bài giảng AI** để xem từng slide, chuyển slide bằng **Trang trước** / **Trang sau** hoặc cột số bên trái, xem nội dung bài học ở khung bên phải. Nhãn dưới slide cho biết slide có câu hỏi cho sinh viên hay không. Bấm **Chat với AI** để thử hỏi trợ giảng như sinh viên.

<Shot src="/img/hoctiep/gv/bai-giang-ai.jpg" caption="Bài giảng AI" />

## Bài tập AI

Bấm **Bài tập AI** để theo dõi bài tập của bài:

- **Làm bài tập**: làm thử như sinh viên để kiểm tra đề.
- **Sinh viên đã làm bài**: bảng tên, email, lớp, số lần làm, điểm cao nhất, lần làm cuối. Bấm **Xem lịch sử** để xem từng lần làm và bài làm chi tiết của một sinh viên. Tìm theo tên ở ô tìm kiếm.

Về chấm điểm:

- AI chấm ngay khi sinh viên nộp. Câu trắc nghiệm và đúng sai có điểm chính thức luôn.
- Câu **tự luận** và **điền từ** chỉ là **điểm dự kiến** cho đến khi giảng viên duyệt (xem [Duyệt điểm AI](#duyệt-điểm-ai)).
- Sinh viên được làm lại; hệ thống lấy lần điểm cao nhất.

<Shot src="/img/hoctiep/gv/bai-tap-ai.jpg" caption="Quản lý Bài tập AI" />

## Tài liệu HT

Giáo trình tương tác AI soạn theo chương từ học liệu. Mỗi chương có nội dung, ví dụ và câu hỏi tự kiểm tra.

Quy trình: AI soạn từng chương → giảng viên đọc, sửa, kiểm duyệt → **Xuất bản**. Nếu xuất bản khi chưa kiểm duyệt đủ, sinh viên sẽ thấy nhãn **"Chưa kiểm duyệt đủ"**.

<Shot src="/img/hoctiep/gv/tai-lieu-ht.jpg" caption="Tài liệu HT" />

## Duyệt điểm AI

Menu **Duyệt điểm AI** gom các câu tự luận và điền từ AI đã chấm nhưng chưa được duyệt, chỉ của sinh viên lớp bạn dạy.

1. Chọn **Bài học** ở ô lọc (hoặc để Tất cả).
2. Mỗi thẻ là một nhóm câu trả lời giống hệt nhau, kèm số sinh viên trả lời như vậy. Xem đề, câu trả lời, đáp án mẫu và nhận xét của AI.
3. Giữ hoặc sửa **Điểm duyệt**, sửa nhận xét nếu cần, bấm **Duyệt**.
4. Duyệt nhanh nhiều nhóm: tích chọn, bấm **Duyệt ... nhóm đã chọn**.

Sau khi duyệt, sinh viên thấy **Điểm chính thức** thay cho **Điểm dự kiến · chờ duyệt**. Lần sau có sinh viên trả lời y hệt, hệ thống tự dùng điểm đã duyệt.

<Shot src="/img/hoctiep/gv/duyet-diem.jpg" caption="Duyệt điểm AI" />

## Lớp học

Danh sách lớp bạn dạy và sinh viên trong lớp. Nút **... sinh viên cần nhắc** ở thanh trên cùng gom sinh viên chậm hạn hoặc điểm thấp của mọi lớp; tải được Excel để gửi nhắc.

<Shot src="/img/hoctiep/gv/lop-hoc.jpg" caption="Lớp học" />

## Phản hồi

| Mục | Việc cần làm |
|---|---|
| **Sinh viên hỏi** | Đọc và trả lời câu hỏi sinh viên gửi. Câu chờ lâu nhất đứng trên. Bấm **AI gợi ý trả lời** để có bản nháp, sửa rồi gửi. Nút **Trang hướng dẫn lớp** để viết thông tin chung của lớp (lịch, cách tính điểm, quy định); sinh viên đọc được và AI dựa vào đó để gợi ý. |
| **Thông báo cho sinh viên** | Soạn thông báo gửi cả lớp (nhắc hạn, dặn chuẩn bị bài), xem sinh viên trả lời. |
| **Phản hồi trợ giảng** | Sinh viên báo vấn đề về bài giảng, tài liệu, bài tập của một bài. Trả lời và đánh dấu đã xử lý. |
| **Phản hồi Chat AI** | Câu trả lời của trợ giảng bị sinh viên đánh giá chưa tốt. Dùng để chỉnh prompt hoặc học liệu. |
| **Báo lỗi câu hỏi** | Câu trong Bài tập AI bị báo sai đề hoặc sai đáp án. Sửa câu hỏi rồi đánh dấu đã xử lý. |

<Shot src="/img/hoctiep/gv/sv-hoi-gv.jpg" caption="Sinh viên hỏi giảng viên" />
<Shot src="/img/hoctiep/gv/thong-bao-sv.jpg" caption="Thông báo cho sinh viên" />

## Điểm số và Cần nhắc nhở

Trong học phần, tab **Điểm số** cho bảng điểm Bài tập AI theo lớp; bấm **Tải xuống** để lấy Excel. Bảng báo rõ nếu còn câu AI chấm chưa được duyệt.

<Shot src="/img/hoctiep/gv/diem-so.jpg" caption="Điểm số của lớp trong học phần" />
<Shot src="/img/hoctiep/gv/can-nhac-nho.jpg" caption="Danh sách sinh viên cần nhắc nhở" />

## Giám sát và Phân tích

**Giám sát** (trong học phần) và **Phân tích** (menu chính) là các bảng biểu đồ: tiến độ học theo từng sinh viên, điểm tự học, phân bố điểm, tỉ lệ làm bài, điểm trung bình các lớp. Lọc theo lớp, trợ giảng, kỳ học.

