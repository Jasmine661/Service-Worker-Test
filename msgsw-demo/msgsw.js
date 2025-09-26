self.addEventListener('message',event => {
  console.log('SW收到消息:', event.data);

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      const sender = event.source || event.client || null;
      const senderID = (sender && (sender.id || sender.clientId)) || 'unknown';

      clientList.forEach(client => {
        if(client.id === senderID || client.clientId === senderID) {
          return
        } else {
          client.postMessage(`来自 ${senderID} 的消息: ${event.data}`);
        }
      })
    })
  )
  
})

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});