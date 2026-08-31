// OutpostUi.cs — demo Oxide CUI using Rust Mod UI Kit colours / ImageLibrary plates.
// Drop into oxide/plugins. Chat command: /outpostui
// Fan-made. Not affiliated with Facepunch Studios.

using System.Collections.Generic;
using Oxide.Core.Plugins;
using Oxide.Game.Rust.Cui;
using UnityEngine;

namespace Oxide.Plugins
{
    [Info("OutpostUi", "MickMickMick73", "1.0.0")]
    [Description("Demo workbench UI using the Rust Mod UI Kit plates and oxide palette.")]
    public class OutpostUi : RustPlugin
    {
        [PluginReference] private Plugin ImageLibrary;

        private const string UiRoot = "OutpostUi.Root";

        private readonly Dictionary<string, string> Images = new Dictionary<string, string>
        {
            { "btn.oxide.normal", "sprites/buttons/oxide/normal.png" },
            { "btn.oxide.pressed", "sprites/buttons/oxide/pressed.png" },
            { "btn.rivet.normal", "sprites/buttons/rivet/normal.png" },
            { "slot.normal", "sprites/slots/normal.png" },
            { "frame.panel", "sprites/frames/panel.png" }
        };

        // Palette — Unity 0-1 floats from pack/palette.json
        private const string ColOxide = "0.808 0.259 0.169 1";
        private const string ColPanel = "0.110 0.098 0.086 0.94";
        private const string ColBone = "0.910 0.894 0.863 1";
        private const string ColMuted = "0.549 0.525 0.486 1";
        private const string ColInk = "0.047 0.043 0.039 0.92";
        private const string ColSteel = "0.165 0.149 0.133 1";
        private const string ColMetal = "0.227 0.208 0.188 1";

        private void Init()
        {
            permission.RegisterPermission("outpostui.use", this);
        }

        [ChatCommand("outpostui")]
        private void CmdUi(BasePlayer player, string command, string[] args)
        {
            if (player == null) return;
            if (!permission.UserHasPermission(player.UserIDString, "outpostui.use") && player.net.connection.authLevel < 1)
            {
                player.ChatMessage("No permission.");
                return;
            }
            Open(player);
        }

        [ConsoleCommand("outpost.close")]
        private void CmdClose(ConsoleSystem.Arg arg)
        {
            var player = arg.Player();
            if (player != null) DestroyUi(player);
        }

        [ConsoleCommand("outpost.craft")]
        private void CmdCraft(ConsoleSystem.Arg arg)
        {
            var player = arg.Player();
            if (player == null) return;
            player.ChatMessage("CRAFT — wire this to your plugin.");
            Open(player);
        }

        private void Open(BasePlayer player)
        {
            DestroyUi(player);
            var ui = new CuiElementContainer();

            ui.Add(new CuiPanel
            {
                Image = { Color = ColInk },
                RectTransform = { AnchorMin = "0 0", AnchorMax = "1 1" },
                CursorEnabled = true
            }, "Overlay", UiRoot);

            ui.Add(new CuiPanel
            {
                Image = { Color = ColPanel },
                RectTransform = { AnchorMin = "0.30 0.22", AnchorMax = "0.70 0.78" }
            }, UiRoot, UiRoot + ".Panel");

            ui.Add(new CuiLabel
            {
                Text = { Text = "WORKBENCH", FontSize = 16, Align = TextAnchor.MiddleLeft, Color = ColBone },
                RectTransform = { AnchorMin = "0.06 0.88", AnchorMax = "0.70 0.97" }
            }, UiRoot + ".Panel");

            ui.Add(new CuiButton
            {
                Button = { Command = "outpost.close", Color = "0 0 0 0" },
                RectTransform = { AnchorMin = "0.90 0.88", AnchorMax = "0.97 0.97" },
                Text = { Text = "X", FontSize = 16, Align = TextAnchor.MiddleCenter, Color = ColOxide }
            }, UiRoot + ".Panel");

            // Colour-only buttons (always work). Swap to CuiRawImage + ImageLibrary for painted plates.
            AddPlate(ui, "CRAFT", "outpost.craft", "0.08 0.10", "0.48 0.22", ColOxide);
            AddPlate(ui, "CANCEL", "outpost.close", "0.52 0.10", "0.92 0.22", ColSteel);

            ui.Add(new CuiPanel
            {
                Image = { Color = ColSteel },
                RectTransform = { AnchorMin = "0.08 0.30", AnchorMax = "0.92 0.82" }
            }, UiRoot + ".Panel", UiRoot + ".Slots");

            for (int i = 0; i < 15; i++)
            {
                int row = i / 5;
                int col = i % 5;
                float x0 = 0.03f + col * 0.19f;
                float y1 = 0.95f - row * 0.32f;
                ui.Add(new CuiPanel
                {
                    Image = { Color = i == 0 ? ColOxide : ColMetal },
                    RectTransform = { AnchorMin = $"{x0} {y1 - 0.28}", AnchorMax = $"{x0 + 0.17} {y1}" }
                }, UiRoot + ".Slots");
            }

            CuiHelper.AddUi(player, ui);
        }

        private void AddPlate(CuiElementContainer ui, string label, string cmd, string min, string max, string color)
        {
            ui.Add(new CuiButton
            {
                Button = { Command = cmd, Color = color },
                RectTransform = { AnchorMin = min, AnchorMax = max },
                Text = { Text = label, FontSize = 14, Align = TextAnchor.MiddleCenter, Color = ColBone }
            }, UiRoot + ".Panel");
        }

        private void DestroyUi(BasePlayer player)
        {
            CuiHelper.DestroyUi(player, UiRoot);
        }

        private void Unload()
        {
            foreach (var player in BasePlayer.activePlayerList)
                DestroyUi(player);
        }
    }
}
