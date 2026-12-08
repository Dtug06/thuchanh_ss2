/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const status = String(current ?? '').trim().toLowerCase();

  const all = tasks.length;
  const active = tasks.filter(t => !t.done).length;
  const done = tasks.filter(t => t.done).length;

  const selected = ['all', 'active', 'done'].includes(status)
      ? status
      : 'all';

  return [
    selected === 'all' ? `[Tất cả (${all})]` : `Tất cả (${all})`,
    selected === 'active' ? `[Đang làm (${active})]` : `Đang làm (${active})`,
    selected === 'done' ? `[Đã xong (${done})]` : `Đã xong (${done})`
  ].join(' · ');
}
module.exports = { renderTabs };
