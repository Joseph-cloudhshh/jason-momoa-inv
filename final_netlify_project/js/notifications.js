// js/notifications.js

export const showNotification = (message, type = 'success') => {
    const notificationMessage = document.getElementById('notification-message');
    if (!notificationMessage) {
        console.warn('Notification message element not found.');
        return;
    }
    notificationMessage.textContent = message;
    notificationMessage.className = `notification-visible ${type}`;

    setTimeout(() => {
        notificationMessage.className = 'notification-hidden';
    }, 3000);
};