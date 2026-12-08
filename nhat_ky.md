# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `59fc8d5` | Tự nhận sửa file (acceptEdits) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | `git status --short` chỉ có ` M src/filters.js`; diff chỉ thay `throw` bằng 4 dòng thân `filterByStatus`, dùng `done === true`. 3 test phần A và 2 test cũ qua, 7 lỗi còn lại là của B, C, D. Thử thêm bằng `node -e`: `' Done '` ra `T3`; không truyền, `null`, `5`, `'xyz'` ra đủ 6 việc và là mảng mới; `'ACTIVE'` ra `T1,T2,T4,T5,T6`; việc có `done: 'false'`, thiếu `done`, `done: 1` đều tính là đang làm |
| 2 | B | `032c04b` | Tự nhận sửa file (acceptEdits) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | `git status --short` chỉ có ` M src/report.js`; diff thêm `require('./filters')` lấy `todayLocal` (mã trong repo, không thư viện ngoài) và thân hàm: kiểm `now` là `Date` hợp lệ, so `due < todayLocal(now)`, bỏ việc `done === true`, tên `trim()` hoặc `'Chưa giao'`. 2 test phần B, phần A và test cũ qua; 5 lỗi còn lại là C, D. Thử thêm với `TZ=UTC`, `Asia/Ho_Chi_Minh`, `America/Los_Angeles`, `Pacific/Kiritimati`: 08/12 00:30 ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, 07/12 23:59 chưa tính T2; tên `'  Nam  '` gộp về `Nam`; `due` rỗng hoặc thiếu không tính; không ai quá hạn ra `{}`; `new Date('x')`, `null`, chuỗi, số đều ném `Thời điểm không hợp lệ`; mảng gốc không đổi |
| 3 | C | `cea3bf2` | Tự nhận sửa file (acceptEdits) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | `git status --short` chỉ có ` M src/tasks.js`; diff chỉ thay `throw` trong `renameTask` bằng 5 dòng, `tasks` và `markDone` không đổi. 3 test phần C cùng A, B, test cũ qua; 2 lỗi còn lại là phần D. Thử thêm bằng `node -e`: `'   '`, `null`, `123`, không truyền đều ném `Tiêu đề phải là chuỗi khác rỗng`; 61 ký tự ném `Tiêu đề tối đa 60 ký tự`, 60 ký tự có dấu và 60 ký tự kèm khoảng trắng hai đầu thì nhận; `'  Họp nhóm sprint  '` lưu thành `Họp nhóm sprint`, các trường khác giữ nguyên; `T9` ném `Không có việc T9`; trả mảng mới, danh sách gốc không đổi |
| - | D | `58ab505` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết thân `renderTabs` trong `src/tabs.js`; `git status --short` chỉ có ` M src/tabs.js` (`git diff --stat`: 1 tệp, 15 dòng thêm, 1 dòng xóa); `npm test` ra 14 test qua, gồm 2 test phần D |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong repo này, chỉ sửa tệp `src/filters.js`, chỉ viết thân hàm `filterByStatus(tasks, status)`; không sửa, không tạo, không xóa tệp nào khác (kể cả test, package.json), không cài gói npm.
Quy tắc:
- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (`false`, thiếu trường `done`, chuỗi `'false'`, số `1`) là chưa xong.
- `status` bỏ khoảng trắng hai đầu, không phân biệt hoa thường: `'all'` trả mọi việc, `'active'` trả việc chưa xong, `'done'` trả việc đã xong. Ví dụ `' Done '` như `'done'`.
- Giá trị khác ba giá trị trên, kể cả không truyền, `null`, số, thì trả mọi việc, không ném lỗi.
- Luôn trả một mảng mới, giữ thứ tự danh sách; không đổi mảng hay việc truyền vào.
Xong thì chạy `npm test` và báo kết quả; test phần A phải qua.

### Lượt 2

Trong repo này, chỉ sửa tệp `src/report.js`, chỉ viết thân hàm `countOverdueByAssignee(tasks, now)` (được dùng `todayLocal` có sẵn trong `src/filters.js`); không sửa, không tạo, không xóa tệp nào khác, không cài gói npm, không dùng thư viện ngoài.
Quy tắc:
- Trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả `{}`.
- Việc quá hạn là việc chưa xong (đã xong khi và chỉ khi `done === true`; `'false'`, `1`, thiếu trường đều là chưa xong) và có hạn `due` dạng `YYYY-MM-DD` trước ngày của `now` theo giờ máy. Hạn đúng ngày của `now` chưa quá hạn. Hạn trống (`null`, chuỗi rỗng, thiếu trường `due`) không tính.
- Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (`null`, chuỗi rỗng, thiếu trường `assignee`) thì ghi `'Chưa giao'`.
- Dùng đúng `now` được truyền vào (không gọi `new Date()`), lấy ngày theo giờ máy để đúng ở mọi múi giờ. `now` không phải một `Date` hợp lệ thì ném `new Error('Thời điểm không hợp lệ')`.
- Không đổi mảng hay việc truyền vào.
Xong thì chạy `npm test` và báo kết quả; test phần A, B và test cũ phải qua.

### Lượt 3

Trong repo này, chỉ sửa tệp `src/tasks.js`, chỉ viết thân hàm `renameTask(list, id, newTitle)`; không đổi mảng `tasks`, hàm `markDone` hay tệp nào khác, không tạo, không xóa tệp, không cài gói npm.
Quy tắc:
- Trả danh sách mới, trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên. Không đổi mảng hay việc truyền vào.
- Ném `Error` với đúng thông báo, danh sách gốc vẫn không đổi, kiểm theo thứ tự:
  1. `newTitle` không phải chuỗi, hoặc rỗng sau khi bỏ khoảng trắng hai đầu: `Tiêu đề phải là chuỗi khác rỗng`
  2. Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu: `Tiêu đề tối đa 60 ký tự`
  3. Không có việc mã `id`: `Không có việc ` rồi mã, ví dụ `Không có việc T9`
Xong thì chạy `npm test` và báo kết quả; test phần A, B, C và test cũ phải qua.

