# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `6139bb0` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ cập nhật chú thích và thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A và 4 test cũ qua; thử `node -e` với `' Done '` ra `['T3']`, không truyền/`null`/`123` trả mảng mới đủ 6 việc, dữ liệu bẩn `done: 'false'` và `done: 1` được tính là chưa xong |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa hàm `filterByStatus(tasks, status)` trong `src/filters.js`, không đụng các hàm và tệp khác. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, thiếu `done`, `'false'`, `1`) là chưa xong. Chuẩn hóa `status` bằng cách bỏ khoảng trắng hai đầu và viết thường: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong; giá trị khác (kể cả không truyền, `null`, số) thì lấy mọi việc và không báo lỗi. Luôn trả mảng mới, giữ nguyên thứ tự và không làm đổi danh sách hay việc truyền vào.
