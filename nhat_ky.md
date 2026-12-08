# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `6139bb0` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ cập nhật chú thích và thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A và 4 test cũ qua; thử `node -e` với `' Done '` ra `['T3']`, không truyền/`null`/`123` trả mảng mới đủ 6 việc, dữ liệu bẩn `done: 'false'` và `done: 1` được tính là chưa xong |
| 2 | B | `01cfb2e` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ cập nhật chú thích và thân hàm `countOverdueByAssignee` ở `src/report.js`; 2 test phần B, 3 test phần A và 4 test cũ qua; thử `node -e` với `00:30` ngày 08/12 ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, ngày 01/12 ra `{}`, dữ liệu bẩn `done: 'false'`/`assignee: '  Nam  '` đúng, `now` sai ném `Thời điểm không hợp lệ` |
| 3 | C | `b00d29c` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ cập nhật chú thích và thân hàm `renameTask` ở `src/tasks.js`; 3 test phần C, các phần trước và test cũ đều qua; thử `node -e` với tiêu đề thừa khoảng trắng, đúng 60 ký tự, 61 ký tự (`Tiêu đề tối đa 60 ký tự`), `null`/`123`/`'   '` (`Tiêu đề phải là chuỗi khác rỗng`), mã `'T9'` (`Không có việc T9`) và danh sách gốc giữ nguyên |
| - | D | `d019db7` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Cập nhật chú thích và hoàn thiện hàm `renderTabs` ở `src/tabs.js`; toàn bộ 14 test qua; thử `node -e` với `'ACTIVE'`, `' Done '`, `null`, `123` và dữ liệu bẩn `done: 'false'`/`1` đều ra đúng định dạng thẻ |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa hàm `filterByStatus(tasks, status)` trong `src/filters.js`, không đụng các hàm và tệp khác. Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, thiếu `done`, `'false'`, `1`) là chưa xong. Chuẩn hóa `status` bằng cách bỏ khoảng trắng hai đầu và viết thường: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong; giá trị khác (kể cả không truyền, `null`, số) thì lấy mọi việc và không báo lỗi. Luôn trả mảng mới, giữ nguyên thứ tự và không làm đổi danh sách hay việc truyền vào.

### Lượt 2

Chỉ sửa hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`, không đụng các tệp khác và không dùng thư viện ngoài. Nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Việc quá hạn là việc chưa xong (`done !== true`) và có `due` dạng `YYYY-MM-DD` nhỏ hơn ngày của `now` theo giờ địa phương của máy (đúng hạn hôm nay chưa quá hạn; `due` rỗng/`null`/thiếu thì bỏ qua). Tên người phụ trách bỏ khoảng trắng hai đầu, nếu rỗng/`null`/thiếu thì tính là `'Chưa giao'`. Trả về đối tượng đếm số việc quá hạn của từng người có ít nhất 1 việc quá hạn (không ai thì `{}`), không sửa dữ liệu đầu vào.

### Lượt 3

Chỉ sửa hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`, không sửa dữ liệu mẫu, `markDone` hay các tệp khác. Kiểm tra theo thứ tự: nếu `newTitle` không phải chuỗi hoặc rỗng sau khi `trim()` thì ném `Error('Tiêu đề phải là chuỗi khác rỗng')`; nếu dài hơn 60 ký tự sau khi `trim()` thì ném `Error('Tiêu đề tối đa 60 ký tự')`; nếu không có việc nào có mã `id` thì ném `Error('Không có việc ' + id)`. Khi hợp lệ, trả về mảng mới với tiêu đề đã `trim()` cho việc mã `id`, giữ nguyên các trường khác và không làm đổi danh sách gốc.
