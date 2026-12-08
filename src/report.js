// Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
// Đầu vào: tasks (danh sách việc), now (Date - thời điểm xem báo cáo).
// Đầu ra: đối tượng số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }.
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const y = String(now.getFullYear()).padStart(4, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;

  const counts = {};
  for (const task of tasks) {
    if (task.done === true) continue;
    if (typeof task.due !== 'string') continue;
    const due = task.due.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) continue;
    if (due >= today) continue;

    const name = typeof task.assignee === 'string' && task.assignee.trim() !== ''
      ? task.assignee.trim()
      : 'Chưa giao';
    counts[name] = (counts[name] || 0) + 1;
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
