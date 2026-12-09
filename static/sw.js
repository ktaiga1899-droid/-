self.addEventListener('push', function(event) {
    const data = event.data.text() || "データなし";
    console.log('Push received: ', data);
    event.waitUntil(
        self.registration.showNotification('タスたす', {
            body: data,
            icon: '/static/images/logo.png'
        })
    );
});