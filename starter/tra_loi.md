# Danh sách lệnh kiểm chứng

| Lệnh | Nguồn bằng chứng | Yêu cầu được kiểm chứng |
| --- | --- | --- |
| `npm test && echo BO_TEST_DAT` | Test | Bộ bốn test có sẵn vẫn chạy thành công, thể hiện qua dòng `BO_TEST_DAT`. |
| `node src/app.js 2026-12-11 && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo chung giữ nguyên các dòng cũ, gồm ba số liệu chị Linh đọc, rồi kết thúc bằng mục `Việc chưa giao:` với đúng một dòng `- Cập nhật thư viện · 10/12`. |
| `node src/app.js 2026-12-08 && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo chung ngày 8/12 vẫn liệt kê “Cập nhật thư viện” ở mục cuối vì việc này chưa xong và chưa có người phụ trách dù hạn 10/12 chưa tới. |
| `node src/app.js 2026-12-11 Nam && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo riêng của Nam vẫn liệt kê đúng hai việc quá hạn và kết thúc ở tiêu đề phần sắp đến hạn như bản gốc. |
| `node src/app.js 2026-12-11 An && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo riêng của An vẫn liệt kê đúng một việc quá hạn và kết thúc ở tiêu đề phần sắp đến hạn như bản gốc. |
| `node src/app.js 2026-12-11 Bình && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo riêng của Bình vẫn ghi 0 việc quá hạn và kết thúc bằng dòng “Chuẩn bị demo” trong phần sắp đến hạn như bản gốc. |
| `node src/app.js 2026-12-11 Hà && echo HET_BAO_CAO` | Chạy ứng dụng | Báo cáo riêng của Hà vẫn ghi 0 việc quá hạn và kết thúc ở tiêu đề phần sắp đến hạn như bản gốc. |
| `git diff --exit-code HEAD -- . ":(exclude)src/report.js" && git status --short --untracked-files=all -- . ":(exclude)src/report.js" && echo PHAM_VI_HOP_LE` | Diff | So sánh với `HEAD` và kiểm tra tệp chưa theo dõi xác nhận mọi thay đổi chỉ nằm trong `src/report.js`, bao gồm việc giữ nguyên các tệp test và không thêm test. |
