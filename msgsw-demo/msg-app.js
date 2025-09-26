if('serviceWorker' in navigator){
  navigator.serviceWorker.register('./msgsw.js')

  navigator.serviceWorker.addEventListener('message', event => {
    console.log('页面收到消息:', event.data);
    document.getElementById('messageList').innerHTML += `<li>${event.data}</li>`;
  })
}

document.getElementById('sendBtn').addEventListener('click', () => {
  const input = document.getElementById('msgInput');
  const msg = input.value.trim();
  if (msg) {
    // 发送消息到 Service Worker
    if (navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage(msg);
    } else {
      // 如果 Service Worker 未注册，则等待注册成功后发送消息
      navigator.serviceWorker.ready.then(reg => {
        if (reg.active) {
          reg.active.postMessage(msg);
        } else if (reg.waiting) {
          reg.waiting.postMessage(msg);
        }
      });
    }
    input.value = '';
  }
});