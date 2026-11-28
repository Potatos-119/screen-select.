# Screen Select

I got tired of pausing a video, taking a screenshot and pasting it into a chat just to ask about one line on the screen. So I made this.

Press a shortcut, drag a box over anything in the tab, even a video, and you get the text. Then you can copy it, translate it, search it or ask AI about it.

It's made for Chrome, Edge and Brave.

## Install

It isn't on the Chrome Web Store, so you load it yourself. It only takes a minute, and you won't need Git, npm or the Terminal.

1. On this GitHub page, click the green **Code** button, then **Download ZIP**.
2. Unzip it and put the folder somewhere you won't delete it, like Documents.
3. Open `chrome://extensions` and turn on **Developer mode** (top right). Brave accepts this address too.
4. Click **Load unpacked** and pick the `extension` folder inside.
5. Click the puzzle icon in the toolbar and pin Screen Select, if you want it close by.

In Microsoft Edge, open `edge://extensions` instead, turn on **Developer mode** (on the left, or at the bottom of the left menu) and click **Load unpacked**. Pin it from the puzzle icon the same way.

The browser reads the extension from that folder every time it starts, so if you delete the folder it stops working.

To update, download it again, replace the folder, and press the reload icon on Screen Select in `chrome://extensions`.

## Use

1. Press `Alt+Shift+S` (Option+Shift+S on a Mac) or click the icon.
2. Drag a box over what you want. `Esc` cancels.
3. Pick something in the panel: Copy, Copy image, Translate, Brief, Search, Ask, Read or History.

Missed a bit? Drag inside the box to move it, or drag one of its dots to make it bigger or smaller, and it reads the new area. The panel moves too: drag it by its title bar (or by the photo in the Print look) to see what's under it, and it stays where you put it until you draw a new box.

It works on web pages, videos and PDFs open in the browser. Read speaks the answer, the translation or the text, and pressing it again stops it. Arabic needs an Arabic voice installed on your computer. Edge comes with natural-sounding voices for both, and Read picks those first.

Search opens your text in Google's AI Mode, so you get an answer and not just a list of links.

The text in the panel is real text. If it misread a word you can just fix it, and you can select part of it and right-click like anywhere else.

Translate uses AI because it understands context and technical terms better. You don't need a key: without one it uses a free shared NVIDIA service I run. Your own NVIDIA or Gemini key is used first if you've saved one. Without a key, or if that fails, it uses Google, and the panel tells you which one answered.

Select a table and it knows it's a table. The panel shows it as a table and says how many rows and columns it found. **Edit as text** lets you fix a misread cell. Copy pastes it into Sheets or Excel with every cell in its place, and Translate gives you the table back translated cell by cell. Numbers stay as they are, and an Arabic table reads from the right.

It works out the direction by itself. Arabic goes to English and everything else goes to Arabic. If you grab Arabic and English together by mistake, it asks which one you want.

Got a word you always want translated your way? Add it to your glossary in Extension options, one per line, like `Full-Stack = فول ستاك`. It works in both directions.

## Brief

Brief explains what you selected in a few sentences, right there in the panel. The words appear as they're written. Want something specific? Type a question in the box above the buttons and press Enter or Brief. You can keep asking follow-up questions, and it remembers the conversation until you select something new. Press Brief with an empty box to start over. It works without a key through the free shared NVIDIA service. If that's busy, or you want Gemini or Claude, add your own key and pick the service under Details, then Extension options.

| Option | Cost |
|---|---|
| NVIDIA Nemotron (default) | Free trial with limited credits |
| Google Gemini | Free with a daily limit |
| Claude Opus or Haiku | Paid per use, separate from a Claude chat plan |

I tried a few of NVIDIA's free models and kept Nemotron because it's fast and it can see the picture.

To set up the free one:

1. Make an account at [build.nvidia.com](https://build.nvidia.com) and generate an API key.
2. Open the extension's Details page, then Extension options.
3. Paste the key under **Your NVIDIA API key** and click **Save NVIDIA key**. A green tick shows the key is saved, and **Remove** deletes it.

Gemini is a good backup. If you save both free keys and one can't answer, the other one takes over by itself and the panel tells you. Get a free key at [aistudio.google.com](https://aistudio.google.com), save it under **Your Gemini API key**, and pick Google Gemini under **Brief uses**. On the free plan Google may use what you send to improve its products, so don't select anything private.

Don't have a key? Brief will ask, and you can add one or copy a request and open your chat instead. If a service takes more than 25 seconds, Brief gives up and tells you.

Your keys stay in this browser profile, which also means anyone who can open that profile can read them.

## History

The History button opens your past selections, translations and answers, with a search box. They stay in this browser, it keeps the last 100, and it doesn't save pictures. It's on by default, and you can turn it off, delete one or clear everything in Extension options.

## Looks

The first time you use it, a small window asks you to pick a look. You can change your mind later with the **Look** button in the panel or in the settings.

Windows is the default and follows Microsoft's Fluent design. Mac has frosted glass and the three window buttons. Linux looks like GNOME. Print is my favourite: your selection comes out as an instant photo, with clean, easy to read text under it.

The first three follow your light or dark mode. They use the real system fonts if you have them and your computer's default font if you don't.

## Settings

You can change the shortcut at `chrome://extensions/shortcuts` (`edge://extensions/shortcuts` in Edge). If `Alt+Shift+S` does nothing, another extension probably took it, so set a new one there.

Extension options is also where you switch Ask between Claude and ChatGPT.

## Desktop app for Mac

There's also an early desktop version that works outside the browser, in any app. It does the same things as the extension, and it reads text with Apple Vision, which handles Arabic better. Tesseract takes over if Vision can't read something.

Download `Screen-Select-<version>-mac.dmg` from the [Releases](../../releases) page, open it and drag **Screen Select** into Applications. There's also a `.zip` with the same app. It's for Macs with Apple chips (M1 and newer).

It isn't signed by Apple, so the first time you open it your Mac says it can't check it for harmful software. Click **Done**, then open **System Settings**, go to **Privacy & Security**, scroll down and click **Open Anyway** next to Screen Select. It only asks once.

1. It lives in the menu bar at the top of the screen, not the Dock.
2. Allow Screen Recording when it asks, then restart it.
3. Open **Settings** from the menu bar icon and paste your keys. The desktop app can't see the keys saved in your browser.
4. Press `Option+Shift+D` and drag a box. `Esc` cancels.

To use other keys, open **Settings**, click the **Shortcut** box and press the keys you want, then click **Save shortcut**. To have it ready every time you sign in, turn on **Open at login** in Settings.

It checks the Releases page when it starts and every six hours. When a new version is out, you get a notification and the menu bar menu shows **Download it**. A Mac app has to be signed by Apple to replace itself, so you download the new `.dmg` and drag it into Applications again.

The first time it opens, Vision can take about 40 seconds to load in the background. Tesseract reads for you until it's ready.

It has no window. If you press `Option+Shift+D` and the **Allow Screen Select to see your screen** window keeps coming back even though Screen Select is turned on in Screen Recording, your Mac is still holding the permission for an older copy. Because the app isn't signed, this happens after every new version. Quit Screen Select, run this in Terminal, then open it again and allow Screen Recording when it asks:

```bash
tccutil reset ScreenCapture com.screenselect.desktop
```

Keys are encrypted in your Mac's Keychain, and your settings and history stay on this computer. The box works on the screen your mouse is on.

To build it yourself, you'll need Node and Xcode's command line tools:

```bash
cd desktop
npm install
npm run dist:mac
```

The `.dmg`, the `.zip` and `mac-arm64/Screen Select.app` come out in `desktop/dist`.

## Desktop app for Windows

The same desktop app runs on Windows too, and it's free. It reads text with Tesseract, in English and Arabic.

Download it from the [Releases](../../releases) page. There are two files:

- `Screen-Select-Setup-<version>.exe` installs it, with a Start menu shortcut.
- `Screen-Select-<version>-portable.exe` runs without installing. Keep it anywhere, even on a USB stick.

It isn't signed by Microsoft, so the first time you open it Windows shows **Windows protected your PC**. Click **More info**, then **Run anyway**. It only asks once.

1. It lives in the tray, by the clock. If you can't see it, click the `^` arrow there.
2. Click the tray icon, open **Settings** and paste your keys. The desktop app can't see the keys saved in your browser. With no key, Brief uses the free shared AI.
3. Press `Alt+Shift+D` and drag a box. `Esc` cancels.

To use other keys, open **Settings**, click the **Shortcut** box and press the keys you want, then click **Save shortcut**. If another app already uses them, it tells you and keeps the old ones.

To have it start with your computer, turn on **Open when Windows starts** in Settings. This works with the portable `.exe` too, as long as you keep it in the same place.

The installed app keeps itself up to date. It downloads a new version in the background and installs it when you quit, or choose **Restart to update** in the tray. The portable `.exe` can't update itself, so its tray menu says when a new version is out.

Keys are encrypted with your Windows account, and your settings and history stay on this computer. The box works on the screen your mouse is on.

To build it yourself, you'll need Node:

```bash
cd desktop
npm install
npm run dist:win
```

Both files come out in `desktop/dist`.

## What it can't do

- Netflix and other protected sites show up as a black picture, so there's nothing to read.
- Browsers don't let extensions run on their own pages, the Chrome Web Store or Edge Add-ons. The icon shows `!` there.
- The extension only works inside the browser. For other apps, use the desktop app.
- For a PDF saved on your computer, turn on **Allow access to file URLs** on the extension's Details page.
- Blurry, tiny or fancy text can come out wrong, and Arabic more often than English.
- Tables need their columns to line up. Cells that join across columns, or a table with no space between columns, can come out as plain text.
- Lines and arrows in diagrams get cleaned out of the text, but a stray mark can still get through.
- Capital I and small l look the same in a lot of fonts. It fixes "Al" to "AI" most of the time, but a title like "Al Revolution" can slip through.
- Copy image needs an `https` page.
- A video embedded from another site may keep playing while you select.

## The free shared AI

It's there so you can try Translate and Brief without signing up for anything, but it isn't the best way to use them.

- Everyone shares one set of free NVIDIA credits. When they run out, it stops until I add more, and the panel says the free AI isn't available.
- Each person gets 10 requests a minute and everyone together gets 120, so at busy times you may have to wait a minute.
- It only runs NVIDIA Nemotron, with no choice of model.
- Your text goes through my Cloudflare Worker on its way to NVIDIA. The Worker doesn't save it, but it's one more step than going straight to NVIDIA.
- I can turn it off at any time.

For steady use, make your own free key at [build.nvidia.com](https://build.nvidia.com) or [aistudio.google.com](https://aistudio.google.com) and save it in Extension options. Your own key always comes first.

## Privacy

Search sends the panel text to Google. Translate sends it to NVIDIA or Gemini with your own key if you've saved one, and otherwise to NVIDIA through the free shared service (a Cloudflare Worker that adds my key and keeps nothing), then Google Translate if that fails. Brief without a key works the same way. Brief sends your selection, picture included, to the service you picked. All of that happens only when you press the button, and everything else stays on your computer.

## Fonts

The handwritten hint in the Print look uses Caveat and Aref Ruqaa, both under the SIL Open Font License.

## Development

```bash
npm install
npm run vendor
npm test
npm run e2e
```

`npm run e2e` drives Brave. `npm run e2e:chrome` and `npm run e2e:edge` use those browsers, or set `BROWSER_PATH` to any other one.

To test the desktop app, run `npm test` inside `desktop`. It uses a fake screen and fake AI services, and a window covers your screen for a moment.

The free shared service lives in `proxy/`. Its README says how to deploy it with your own NVIDIA key, which stays a Cloudflare secret.

`npm run package` makes `dist/screen-select-<version>.zip`, ready to upload to the Chrome Web Store or Edge Add-ons. Edge Add-ons is free to publish on. The Chrome Web Store asks for a one-time $5 developer fee, and Brave installs from there too.
