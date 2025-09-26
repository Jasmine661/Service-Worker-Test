> sw-demo文件夹是用来测试Service Worker的demo
>
> msgsw-demo是来演示 SW 进行离线通信的功能

两者都需要通过`Open with Five Service`来在浏览器中打开，否则会注册 SW 失败

**sw-demo**

打开之后，可以打开控制台查看是否注册成功

刷新网页，可以看到页面的内容就是从 SW 缓存中加载出来的

即使时离线状态，也能完整的加载页面

**msgsw-demo**

同样通过控制台查看注册状态

复制网页，在input中输入内容点击发送按钮，就可以给其他页面发送消息了