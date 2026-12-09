// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.
const checks = [
  {
    command: 'npm test && echo BO_TEST_DAT',
    expect: 'BO_TEST_DAT\n',
  },
  {
    command: 'node src/app.js 2026-12-11 && echo HET_BAO_CAO',
    expect: [
      'Báo cáo tuần đến 11/12/2026',
      'Tổng số việc: 7',
      'Đã xong: 1',
      'Quá hạn: 4',
      'Việc trễ theo người:',
      '- Nam: 2',
      '- An: 1',
      '- Bình: 0',
      '- Hà: 0',
      '- Chưa giao: 1',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      '- Chuẩn bị demo · Bình · 14/12',
      'Việc chưa giao:',
      '- Cập nhật thư viện · 10/12',
      'HET_BAO_CAO',
    ].join('\n'),
  },
  {
    command: 'node src/app.js 2026-12-08 && echo HET_BAO_CAO',
    expect: 'Việc chưa giao:\n- Cập nhật thư viện · 10/12\nHET_BAO_CAO',
  },
  {
    command: 'node src/app.js 2026-12-11 Nam && echo HET_BAO_CAO',
    expect: [
      'Báo cáo tuần của Nam đến 11/12/2026',
      'Quá hạn: 2',
      '- Gửi báo cáo tuần · Nam · 09/12',
      '- Sửa lỗi đăng nhập · Nam · 10/12',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      'HET_BAO_CAO',
    ].join('\n'),
    reject: 'Việc chưa giao:',
  },
  {
    command: 'node src/app.js 2026-12-11 An && echo HET_BAO_CAO',
    expect: [
      'Báo cáo tuần của An đến 11/12/2026',
      'Quá hạn: 1',
      '- Viết hướng dẫn cài đặt · An · 08/12',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      'HET_BAO_CAO',
    ].join('\n'),
    reject: 'Việc chưa giao:',
  },
  {
    command: 'node src/app.js 2026-12-11 Bình && echo HET_BAO_CAO',
    expect: [
      'Báo cáo tuần của Bình đến 11/12/2026',
      'Quá hạn: 0',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      '- Chuẩn bị demo · Bình · 14/12',
      'HET_BAO_CAO',
    ].join('\n'),
    reject: 'Việc chưa giao:',
  },
  {
    command: 'node src/app.js 2026-12-11 Hà && echo HET_BAO_CAO',
    expect: [
      'Báo cáo tuần của Hà đến 11/12/2026',
      'Quá hạn: 0',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      'HET_BAO_CAO',
    ].join('\n'),
    reject: 'Việc chưa giao:',
  },
  {
    command: 'git diff --exit-code HEAD -- . ":(exclude)src/report.js" && '
      + 'git status --short --untracked-files=all -- . ":(exclude)src/report.js" && echo PHAM_VI_HOP_LE',
    expect: 'PHAM_VI_HOP_LE\n',
    reject: '?? ',
  },
];
module.exports = { checks };
