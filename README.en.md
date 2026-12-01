# Minuit Prism

[Français](README.md) · **English**

Minuit Prism is a dark theme for the Steam desktop client. Open a game in your library and its banner sets the accent for the Play button, activity cards and borders. The game list, navigation bar and Friends & Chat window share the same dark finish.

## Install on Windows

1. Install the Steam desktop client, launch it once and let it update. [Download Steam](https://store.steampowered.com/about/)
2. If **Steam → Millennium** already appears in your client, continue to step 3. Otherwise, exit Steam and run `MillenniumInstaller-Windows.exe` from the official Windows installation guide. Launch Steam and check that the Millennium menu appears. [Install Millennium](https://docs.steambrew.app/users/getting-started/installation)
3. Download and run the theme installer. It opens a folder picker at your Steam installation when it can detect it. Select the folder containing `steam.exe` and confirm the destination. [Download Minuit-Prism-Setup.exe](https://github.com/gary-fernandes/Minuit-Prism/raw/refs/heads/main/installer/Minuit-Prism-Setup.exe)
4. Exit Steam via **Steam → Exit**, reopen it and select **Steam → Millennium → Themes → Minuit**. Enable the theme and accept the reload if prompted.

Open two games with different banner colors to see the accent change. Steam lists the theme as **Minuit**.

## Install the theme manually

After installing Steam and Millennium as described above, you can copy the theme using File Explorer.

1. Download the source archive, right-click it and select **Extract All**. Open the extracted folder containing `skin.json`. [Download the ZIP](https://github.com/gary-fernandes/Minuit-Prism/archive/refs/heads/main.zip)
2. Open the directory containing `steam.exe`, usually `C:\Program Files (x86)\Steam`. Inside it, open `millennium\themes` and create a folder called `Minuit`. [Millennium directory reference](https://docs.steambrew.app/users/getting-started/structure)
3. Copy the following five files directly into that folder. Restart Steam and activate **Minuit** as in step 4 above.

```text
Steam/
└── millennium/
    └── themes/
        └── Minuit/
            ├── skin.json
            ├── Minuit.css
            ├── Profile.css
            ├── Contacts.css
            └── palette.js
```

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The Millennium menu is missing | Check that Millennium was installed into the same Steam directory you launch. Fully exit and reopen Steam. |
| Minuit is missing from Themes | Open `millennium\themes\Minuit`. You should see `skin.json` immediately. If it is inside another folder, move the five theme files up one level and restart Steam. |
| Two games use the same accent | Try games with visibly different banners. Similar artwork can produce the same hue. Neutral or unreadable banners use a fallback color. |

## Update or uninstall

**Update.** Exit Steam and run the latest theme installer again, or replace the five theme files with copies from the latest ZIP. Reopen Steam.

**Uninstall.** Disable **Minuit** in **Steam → Millennium → Themes**. To remove the files as well, exit Steam and delete the `millennium\themes\Minuit` folder.

## Build the Windows installer

On Windows with the .NET Framework 4.x C# compiler, run `.\installer\build.ps1` from the repository root in PowerShell. It embeds the five theme files in `installer\Minuit-Prism-Setup.exe`. The distributed executable is unsigned.
