# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `59fc8d5` | Tự nhận sửa file (acceptEdits) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | `git status --short` chỉ có ` M src/filters.js`; diff chỉ thay `throw` bằng 4 dòng thân `filterByStatus`, dùng `done === true`. 3 test phần A và 2 test cũ qua, 7 lỗi còn lại là của B, C, D. Thử thêm bằng `node -e`: `' Done '` ra `T3`; không truyền, `null`, `5`, `'xyz'` ra đủ 6 việc và là mảng mới; `'ACTIVE'` ra `T1,T2,T4,T5,T6`; việc có `done: 'false'`, thiếu `done`, `done: 1` đều tính là đang làm |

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
