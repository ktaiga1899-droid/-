self.addEventListener('push', function(event) {
    const data = event.data ? event.data.json() : {};
    console.log('Push received: ', data);
    console.log('Push received: ', data);
    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.message,
            icon: '/static/images/logo.png'
        })
    );
});