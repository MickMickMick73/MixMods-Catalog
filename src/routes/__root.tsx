import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "MixMods";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "MixMods — industrial Oxide HUD, event rails, and outpost tools for Rust servers. Built in rust country.",
      },
      { name: "theme-color", content: "#0c0b0a" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: "/pack/rust-ui.css" },
      { rel: "stylesheet", href: "/pack/mix-hud/mix-hud.css" },
      { rel: "stylesheet", href: "/pack/mix-event-hud/mix-event-hud.css" },
      { rel: "stylesheet", href: "/pack/hud-strip/hud-strip.css" },
      { rel: "stylesheet", href: "/pack/hud-cluster/hud-cluster.css" },
      { rel: "stylesheet", href: "/pack/hud-panel/hud-panel.css" },
      { rel: "stylesheet", href: "/pack/menu-kit/menu-kit.css" },
      { rel: "stylesheet", href: "/pack/rogue-web/rogue-web.css" },
      { rel: "stylesheet", href: "/pack/fonts/fonts.css" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&family=Chakra+Petch:wght@600;700&family=Rajdhani:wght@500;600;700&family=JetBrains+Mono:wght@400;600&family=Creepster&family=Oswald:wght@500;600;700&family=Special+Elite&family=Teko:wght@500;600;700&family=Orbitron:wght@600;700&family=Exo+2:wght@400;600;700&family=Share+Tech+Mono&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="rui-root">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
