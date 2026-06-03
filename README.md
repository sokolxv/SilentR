

# 📡 SilentR

<p align="center">
  <img src="https://img.shields.io/badge/Language-TypeScript%20%2F%20JavaScript-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Platform-Node.js-green?style=for-the-badge&logo=nodedotjs" alt="Node.js">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Context-Security%20Portfolio-red?style=for-the-badge" alt="Security Portfolio">
</p>

<p align="center">
  <b>SilentR</b> — это кроссплатформенный прототип модульной системы Command & Control (C2), написанный на TypeScript и нативной кодовой базе Node.js. 
  Проект разработан независимым исследователем <b>0xRyoto</b> в качестве архитектурной демонстрации для портфолио.
</p>

<p align="center">
  <a href="#-about-the-project--о-проекте">About / О проекте</a> •
  <a href="#-architecture--архитектура">Architecture / Архитектура</a> •
  <a href="#-features--функционал">Features / Возможности</a> •
  <a href="#-installation--установка">Installation / Установка</a> •
  <a href="#-usage-guide--руководство">Usage / Использование</a> •
  <a href="#-roadmap--планы">Roadmap / Планы</a>
</p>

---

## 📖 About the Project / О проекте

### English
SilentR is an experimental Command and Control (C2) simulation designed to illustrate the mechanics of asynchronous agent beaconing, OS execution pipelines, and lightweight remote administration protocols. 

Unlike heavy commercial frameworks, **SilentR** prioritizes:
* **Minimalist Agent Footprint:** The implant runs using exclusively native Node.js libraries, removing any runtime execution overhead or local dependency compiling.
* **Loose Coupling:** Clean network boundary mapping via JSON-over-HTTP polling loops.
* **Educational Safety:** Intended purely as an internal lab prototype for learning and systems engineering demonstration.

---

### Русский
SilentR — это экспериментальный симулятор системы удаленного администрирования (C2), созданный для демонстрации механизмов асинхронного опроса серверов (beaconing), выполнения системных процессов и проектирования легковесных протоколов передачи данных.

Ключевые приоритеты разработки:
* **Минималистичный след агента (Implant):** Клиентская часть написана без внешних npm-зависимостей, что исключает сбои компиляции и упрощает её перенос на целевые машины.
* **Слабая связанность модулей:** Взаимодействие построено на базе строго типизированного JSON поверх классического HTTP-опроса [1].
* **Безопасность и легитимность:** Разработка ведется исключительно как лабораторный стенд для демонстрации навыков системного проектирования.

---

## 📐 Architecture / Архитектура

```
  [Operator GUI / CLI Console] <--- (Readline API) ---> [ C2 Core Server ]
                                                               |
                                                   (HTTP REST API: 3000)
                                                               |
  [Target Windows OS] <===(Base64 JSON / Poll)===============> |
  [Target macOS/Linux] <===(Base64 JSON / Poll)=============> |
```
1.  Console Operator CLI: Интерактивный CLI-интерфейс на базе Node.js Readline
    API с поддержкой переключения контекста сессий.
2.  C2 Core Server: HTTP-сервер, координирующий состояние агентов, очереди
    команд и обработку полученных результатов [1].
3.  Target Implant (Agent): Автономный демон, исполняющий бесконечный цикл
    опроса (pull-model execution) и передающий закодированные в Base64
    данные.

✨ Features / Функционал

| Feature / Функция     | Description (EN)                                                                    | Описание (RU)                                                                      |
| :-------------------- | :---------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| **Active Beaconing**  | Dynamic check-in intervals with failover connection recovery loops.                 | Асинхронные интервалы опроса сервера с обработкой обрывов связи.                   |
| **Cross-Platform**    | Tailored system execution paths on Windows, macOS, and Linux.                       | Корректная обработка команд с адаптацией под Windows, macOS и Linux.               |
| **File Transfer**     | Bidirectional files transmission (upload / download) using Base64 \[1\].            | Двусторонняя передача файлов (скачивание/загрузка) через Base64 \[1\].             |
| **Native Screengrab** | Takes screenshots using system-native libraries (PowerShell, screencapture, scrot). | Захват экрана штатными средствами ОС (без установки тяжелых GUI-библиотек).        |
| **Keylogger**         | Live asynchronous Win32 API-level hook inside PowerShell (Windows targets).         | Фоновый перехват нажатий клавиш через вызовы Win32 API в PowerShell (для Windows). |
| **Persistence**       | Automated configuration of Registry RunKeys, LaunchAgents, and Crontabs.            | Автоматическое закрепление в системе через реестр, LaunchAgents или Cron.          |

📂 Project Tree / Структура проекта

silentr/
├── .gitignore          # Excludes build outputs, logs, and received assets
├── package.json        # Main manifest with operational scripts
├── tsconfig.json       # Strict TypeScript compiler options
├── downloads/          # Downloaded screenshots and stolen test logs (git ignored)
├── uploads/            # Files staged to be pushed to targets (git ignored)
└── src/
    ├── types.ts        # Typed telemetry and data interface declarations
    ├── server.ts       # Control Server, UI Loop, and session controller
    └── agent.ts        # Self-contained zero-dependency target agent

🚀 Installation / Установка

Prerequisites / Требования

  - Node.js v18.0.0 or higher
  - npm v9.0.0 or higher

# Clone the repository / Клонирование репозитория
git clone https://github.com/yourusername/silentr.git
cd silentr

# Install developer packages / Установка зависимостей разработки
```
npm install
```
🎮 Usage Guide / Руководство

1. Launch Control Server / Запуск сервера управления
```
npm run server
```
2. Execute Target Agent / Запуск управляемого агента
```
npm run agent
```
3. Command Console Cheatsheet / Командный интерфейс

Global Scope / Глобальный контекст

SilentR > help                  # Show global assistance
SilentR > agents                # Display active checking-in devices
SilentR > interact <id>         # Direct console focus to selected agent
SilentR > clear                 # Clear screen history
SilentR > exit                  # Halt control server daemon

Interactive Session Scope / Сессионный контекст
```
SilentR (agent:xxxx) > whoami                    # Retrieve execution user identity
SilentR (agent:xxxx) > hostname                  # Fetch target device hostname
SilentR (agent:xxxx) > shell <command>           # Execute arbitrary OS shell strings
SilentR (agent:xxxx) > upload <local> <remote>   # Send local file to host
SilentR (agent:xxxx) > download <remote>         # Pull remote file to C2 system [1]
SilentR (agent:xxxx) > screenshot                # Execute silent screen capture
SilentR (agent:xxxx) > keylogger start           # Initialize system audit hook
SilentR (agent:xxxx) > keylogger dump            # Retrieve logged stroke buffers
SilentR (agent:xxxx) > keylogger stop            # Kill background keylogger thread
SilentR (agent:xxxx) > persistence               # Write execution keys to host auto-start
SilentR (agent:xxxx) > back                      # Detach and return to main menu
```
🗺️ Roadmap / Планы

- [ ] Data Encryption: Integrate AES-256-CBC envelope payload encryption over
  HTTP.
- [ ] HTTPS Support: Implement native TLS certificate binding.
- [ ] Jitter Variable: Add randomized polling noise to disrupt simple network
  signature analysis.
- [ ] Single Binary Compilation: Compile the TS agent into standalone .exe/.bin
  using standard packing runtimes.

⚖️ Disclaimer & Responsibility / Дисклеймер

EN:
This project is created strictly for academic research, security awareness
training, and legitimate portfolio presentation. The author (0xRyoto) assumes no
liability for misuse, unauthorized deployment, or damages caused by modifying
this code for malicious actions. Always obtain written authorization before
testing in any environment.

RU:
Данный проект создан исключительно в академических целях, для демонстрации
практических навыков разработки и наполнения портфолио в сфере ИБ. Автор
(0xRyoto) не несет ответственности за несанкционированное использование,
модификацию или вред, причиненный в результате развертывания данного ПО
на сторонних узлах без ведома их владельцев.

📄 License / Лицензия

Distributed under the MIT License. See LICENSE for more information.
Проект распространяется по лицензии MIT. Подробности в файле LICENSE.

