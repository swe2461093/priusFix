// Мэдэгдлийн хайрцаг: info, warning, danger, success
export function renderNotification(message, type = "info") {
  return `
    <div class="notification is-${type} is-light">
      ${message}
    </div>
  `;
}
