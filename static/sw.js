self.addEventListener('push', function(event) {
    const data = event.data.text() || "データなし";
    const title = event.data.json().title || "通知";
    console.log('Push received: ', data);
    event.waitUntil(
        self.registration.showNotification(title, {
            body: data,
            icon: '/static/images/logo.png'
        })
    );
});