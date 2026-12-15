# Support / 使用帮助

**Velo — Trackpad for Mac** · **轻触 — Mac 无线触控板**

[Download MacHost-1.0.dmg / 下载 MacHost-1.0.dmg](https://github.com/punk8/mac_remote/releases/latest/download/MacHost-1.0.dmg) · [Privacy / 隐私](PRIVACY.md)

[English](#english) · [简体中文](#简体中文)

## English

### Quick setup

1. Download the [Apple-notarized MacHost DMG](https://github.com/punk8/mac_remote/releases/latest/download/MacHost-1.0.dmg), open it, and drag `MacHost.app` into **Applications**. The universal build supports Apple silicon and Intel Macs running macOS 13 or later.
2. Open MacHost from Applications. In **Permission Setup**, grant **Accessibility** for trackpad and keyboard input. For Remote Desktop, grant **Screen Recording**, called **Screen & System Audio Recording** on some macOS versions. Reopen MacHost if macOS asks.
3. Open Mac Remote Host from the Mac menu bar and turn on the server. Open **Velo** on your iPhone or iPad, allow **Local Network**, select your Mac, and enter the pairing code shown on the Mac.

### FAQ

- **Do the devices need to be on the same Wi-Fi?** A shared Wi-Fi network works. Nearby devices can also connect directly over Apple peer-to-peer Wi-Fi (AWDL) while on different networks. Keep Wi-Fi on for both devices. Allow Bluetooth on both if you want to use the optional BLE L2CAP pointer channel for lower-latency control on the direct link.
- **Does Remote Desktop support Display P3?** Yes. Current MacHost and Velo builds support Display P3 streaming with a BT.709 video matrix. A P3-capable receiving display can show the wider gamut.
- **How do I restore Pro?** Pro is a one-time lifetime in-app purchase. To recover access after reinstalling or changing devices, sign in to the App Store with the Apple Account used to buy Pro, then choose **Restore Purchases** in Velo. [Apple purchase support](https://support.apple.com/en-us/108096)
- **My Mac doesn’t appear.** Make sure MacHost is running, its server is on, and the Mac is awake. Check that Velo has Local Network permission. Bring the devices close together for a direct connection, or put both on the same Wi-Fi and retry. If a previously paired Mac still won’t connect, remove the pairing on both devices and pair again.
- **The pointer, keyboard, or video doesn’t work.** In macOS **System Settings → Privacy & Security**, check MacHost’s **Accessibility** permission for input and **Screen Recording** permission for video. If permission was just granted and video is still blank, quit and reopen MacHost.

Need help? Email [punk8sang@gmail.com](mailto:punk8sang@gmail.com) with your macOS and iOS or iPadOS versions, which connection you used, and what happened. Leave out passwords and pairing codes.

## 简体中文

### 快速安装

1. 下载[通过 Apple 公证的 MacHost DMG](https://github.com/punk8/mac_remote/releases/latest/download/MacHost-1.0.dmg)，打开后将 `MacHost.app` 拖入「应用程序」文件夹。通用版支持运行 macOS 13 或更高版本的 Apple 芯片和 Intel Mac。
2. 从「应用程序」打开 MacHost，在权限设置窗口中授予「辅助功能」权限，以便使用触控板和键盘。若要使用远程桌面，再授予「屏幕录制」权限，部分 macOS 版本将其称为「屏幕与系统音频录制」。系统提示重新打开时，请退出并重启 MacHost。
3. 在 Mac 菜单栏打开 Mac Remote Host 并开启服务器。在 iPhone 或 iPad 上打开「轻触」，允许访问本地网络，选择你的 Mac，并输入 Mac 上显示的配对码。

### 常见问题

- **两台设备需要连接同一个 Wi‑Fi 吗？** 可以使用同一个 Wi‑Fi。附近的设备也可以通过 Apple 点对点 Wi‑Fi（AWDL）直连，即使各自连接不同的网络。请保持两台设备的 Wi‑Fi 开启。使用直连时，可以在两台设备上允许蓝牙，以启用可选的 BLE L2CAP 低延迟指针通道。
- **远程桌面支持 Display P3 吗？** 支持。当前版本的 MacHost 和轻触支持使用 BT.709 视频矩阵的 Display P3 串流。接收端使用支持 P3 的显示屏时，可显示更广的色域。
- **如何恢复 Pro？** Pro 是一次购买、终身使用的 App 内购买项目。重装或换设备后，请使用购买时的 Apple 账户登录 App Store，再在轻触中选择「恢复购买」。[Apple 购买支持（英文）](https://support.apple.com/en-us/108096)
- **找不到 Mac 怎么办？** 确认 MacHost 正在运行、服务器已开启，且 Mac 处于唤醒状态。检查轻触的本地网络权限。直连时请将两台设备靠近，也可让它们加入同一个 Wi‑Fi 后重试。已配对的 Mac 如果仍无法连接，可在两端移除配对后重新配对。
- **指针、键盘或画面无法使用怎么办？** 在 Mac 的「系统设置 → 隐私与安全性」中确认 MacHost 已获得「辅助功能」和所需的「屏幕录制」权限。刚授权后若仍没有画面，请退出并重新打开 MacHost。

需要帮助？请发送邮件至 [punk8sang@gmail.com](mailto:punk8sang@gmail.com)，附上 macOS 和 iOS 或 iPadOS 版本、连接方式及问题描述。请勿发送密码或配对码。
