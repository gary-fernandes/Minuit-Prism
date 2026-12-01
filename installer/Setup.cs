using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Windows.Forms;
using Microsoft.Win32;

internal static class Setup
{
    static readonly string[] Files = { "skin.json", "Minuit.css", "Contacts.css", "Profile.css", "palette.js" };
    static string T(string en, string fr)
    {
        return CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "fr" ? fr : en;
    }

    [STAThread]
    static void Main()
    {
        Application.EnableVisualStyles();
        try
        {
            using (var picker = new FolderBrowserDialog())
            {
                picker.Description = T("Select the Steam folder containing steam.exe.", "Choisissez le dossier Steam contenant steam.exe.");
                picker.ShowNewFolderButton = false;
                string path = Registry.GetValue(@"HKEY_CURRENT_USER\Software\Valve\Steam", "SteamPath", null) as string;
                if (Directory.Exists(path)) picker.SelectedPath = Path.GetFullPath(path);
                if (picker.ShowDialog() != DialogResult.OK) return;
                path = picker.SelectedPath;
                string target = Target(path);
                string prompt = T("Install or update Minuit Prism in", "Installer ou mettre à jour Minuit Prism dans");
                if (MessageBox.Show(prompt + Environment.NewLine + target + " ?", "Minuit Prism", MessageBoxButtons.OKCancel) != DialogResult.OK) return;
                Install(path);
                MessageBox.Show(T("Restart Steam and enable Minuit under Steam → Millennium → Themes.",
                    "Relancez Steam et activez Minuit dans Steam → Millennium → Thèmes."), "Minuit Prism");
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show(ex.Message, "Minuit Prism", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }

    static string Target(string steam)
    {
        if (!File.Exists(Path.Combine(steam, "steam.exe")) || !Directory.Exists(Path.Combine(steam, "millennium", "lib")))
            throw new IOException(T("Install Steam and Millennium first, then select your Steam folder.",
                "Installez Steam et Millennium, puis sélectionnez votre dossier Steam."));
        return Path.Combine(steam, "millennium", "themes", "Minuit");
    }

    internal static void Install(string steam)
    {
        string target = Target(steam);
        Directory.CreateDirectory(target);
        string stage = Path.Combine(target, ".setup-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(stage);
        var installed = new Stack<string>();
        bool clean = true;
        try
        {
            foreach (string name in Files)
                using (var input = Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
                using (var output = File.Create(Path.Combine(stage, name)))
                    input.CopyTo(output);

            foreach (string name in Files)
            {
                string dest = Path.Combine(target, name);
                string source = Path.Combine(stage, name);
                if (File.Exists(dest)) File.Replace(source, dest, source + ".bak");
                else File.Move(source, dest);
                installed.Push(name);
            }
        }
        catch
        {
            clean = false;
            while (installed.Count > 0)
            {
                string name = installed.Pop();
                string dest = Path.Combine(target, name);
                string backup = Path.Combine(stage, name + ".bak");
                if (File.Exists(backup)) File.Replace(backup, dest, null);
                else File.Delete(dest);
            }
            clean = true;
            throw;
        }
        finally
        {
            if (clean) Directory.Delete(stage, true);
        }
    }
}
