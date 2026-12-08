const { todayLocal } = require('./filters');
/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (Object.prototype.toString.call(now) !== '[object Date]' || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const result = {};
  for (const t of tasks) {
    const due = typeof t.due === 'string' ? t.due.trim() : '';
    if (t.done === true || due === '' || !(due < today)) continue;
    const name = (typeof t.assignee === 'string' && t.assignee.trim()) || 'Chưa giao';
    result[name] = (result[name] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
