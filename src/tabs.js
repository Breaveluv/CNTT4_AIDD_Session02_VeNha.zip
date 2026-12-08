// Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
// Đầu vào: tasks (danh sách việc), current ('all', 'active' hoặc 'done').
// Đầu ra: chuỗi thẻ lọc, ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'.
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const activeKey = normalized === 'active' || normalized === 'done' ? normalized : 'all';

  const total = tasks.length;
  let doneCount = 0;
  for (const task of tasks) {
    if (task.done === true) doneCount += 1;
  }
  const activeCount = total - doneCount;

  const tabs = [
    { key: 'all', label: `Tất cả (${total})` },
    { key: 'active', label: `Đang làm (${activeCount})` },
    { key: 'done', label: `Đã xong (${doneCount})` },
  ];

  return tabs
    .map(tab => (tab.key === activeKey ? `[${tab.label}]` : tab.label))
    .join(' · ');
}
module.exports = { renderTabs };
