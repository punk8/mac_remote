# Privacy Policy / 隐私政策

This policy covers **Velo — Trackpad for Mac** and its macOS companion, **MacHost**.

本政策适用于 **轻触 — Mac 无线触控板**（Velo）及其 macOS 配套应用 **MacHost**。

[English](#english) · [简体中文](#简体中文)

## English

### Data collection

Velo and MacHost collect no personal data, analytics, or telemetry. They do not track users, run advertising or analytics SDKs, or send remote-session content to the developer or any third party. No account with the developer is required.

### What stays on your devices

Trackpad and keyboard input, Mac unlock credentials, and Display P3 Remote Desktop frames are exchanged only between your own paired devices. Sessions use local Wi-Fi or Apple peer-to-peer Wi-Fi (AWDL). Supported direct connections can also use Bluetooth Low Energy (BLE L2CAP) for pointer input and cursor updates. There is no cloud relay. Control, unlock, and video use TLS 1.3 between paired devices. The BLE pointer channel uses authenticated encryption with a session key, and UDP pointer packets are authenticated with session keys.

If you choose to save your Mac unlock credential, Velo stores it only in the local Keychain. When you request an unlock, the credential is sent through the encrypted connection to your paired Mac for that attempt. Velo and MacHost do not keep a history of your trackpad input, keystrokes, or screen frames.

### Permissions

- **Local Network** lets Velo discover, pair with, and connect to MacHost on your devices’ local network or direct Wi-Fi link.
- **Bluetooth** optionally enables low-latency pointer control over BLE when nearby devices are on different Wi-Fi networks.
- **Face ID** optionally verifies it’s you before Velo uses your saved Mac unlock credential. Face ID is handled by the system. Velo receives the authentication result and has no access to Face ID biometric data.
- **Accessibility and Screen Recording on Mac** let MacHost apply your remote input and stream your screen when you start Remote Desktop. Screen Recording is only needed for Remote Desktop.

### Retention, deletion, and third parties

Pairing information stays on your devices until you remove it. To end access, forget the Mac in Velo and remove the paired device in MacHost. You can revoke app permissions in your device’s Settings or System Settings. Contact us for help clearing a saved unlock credential.

Apple processes App Store purchases and restorations under its [privacy policy](https://www.apple.com/legal/privacy/). Velo uses the purchase status to enable Pro and does not receive your payment card details.

If you email us, we use the address and information you share to respond to your request. We keep support correspondence only as needed to handle the request. You can ask us to delete it or contact us with privacy questions at [punk8sang@gmail.com](mailto:punk8sang@gmail.com).

## 简体中文

### 数据收集

轻触和 MacHost 不收集个人数据、分析数据或遥测数据，不追踪用户，也不使用广告或分析 SDK。远程会话内容不会发送给开发者或任何第三方。使用应用无需注册开发者账号。

### 哪些数据留在你的设备上

触控板输入、键盘输入、Mac 解锁凭据及 Display P3 远程桌面画面只在你自己的已配对设备之间传输。会话使用本地 Wi‑Fi 或 Apple 点对点 Wi‑Fi（AWDL）。在支持的直连场景中，指针输入和光标更新也可使用低功耗蓝牙（BLE L2CAP）。应用不使用云端中继。控制、解锁和画面传输通过配对设备之间的 TLS 1.3 连接保护。BLE 指针通道使用会话密钥进行认证加密，UDP 指针数据包使用会话密钥进行认证。

如果你选择保存 Mac 解锁凭据，轻触只会将其存储在本机钥匙串中。当你发起解锁时，凭据会通过加密连接发送到已配对的 Mac，用于当次解锁。轻触和 MacHost 不保留触控板输入、按键或画面的历史记录。

### 权限用途

- **本地网络**权限用于发现 MacHost、完成配对，并通过本地网络或 Wi‑Fi 直连与你的 Mac 通信。
- **蓝牙**是可选权限。附近设备连接不同 Wi‑Fi 网络时，可通过 BLE 降低指针操控延迟。
- **面容 ID**是可选权限，用于在轻触使用已保存的 Mac 解锁凭据前验证身份。面容 ID 由系统处理，轻触只接收验证结果，无法访问面容 ID 生物识别数据。
- **Mac 上的辅助功能和屏幕录制**权限分别用于执行你的远程输入，以及在你启动远程桌面后发送屏幕画面。只有远程桌面需要屏幕录制权限。

### 保留、删除和第三方服务

配对信息保存在你的设备上，直到你将其删除。若要停止访问，可在轻触中忘记该 Mac，并在 MacHost 中移除已配对设备。你也可以在设备的「设置」或「系统设置」中撤销权限。如需协助清除已保存的解锁凭据，请联系我们。

App Store 购买与恢复由 Apple 根据其[隐私政策](https://www.apple.com/legal/privacy/)处理。轻触使用购买状态启用 Pro，不会收到你的支付卡信息。

如果你通过电子邮件联系我们，我们会使用你的邮箱地址和你主动提供的信息回复，并仅在处理请求所需的期限内保留邮件。如需删除支持邮件或咨询隐私问题，请发送邮件至 [punk8sang@gmail.com](mailto:punk8sang@gmail.com)。
