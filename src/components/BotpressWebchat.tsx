import { useEffect } from "react";

import { BOTPRESS_BASE_URL, BOTPRESS_BOT_ID } from "@/lib/botpress";

declare global {
  interface Window {
    VdkEdgeWebchat?: {
      mount: (config: Record<string, unknown>) => void;
    };
    __payalBotpressInitialized?: boolean;
  }
}

export function BotpressWebchat() {
  useEffect(() => {
    if (window.__payalBotpressInitialized) return;
    window.__payalBotpressInitialized = true;

    const stylesheetId = "payal-botpress-webchat-css";
    if (!document.getElementById(stylesheetId)) {
      const stylesheet = document.createElement("link");
      stylesheet.id = stylesheetId;
      stylesheet.rel = "stylesheet";
      stylesheet.href = `${BOTPRESS_BASE_URL}/edge/webchat.css`;
      document.head.appendChild(stylesheet);
    }

    const mountWebchat = async () => {
      try {
        const response = await fetch(
          `${BOTPRESS_BASE_URL}/edge/bots/${BOTPRESS_BOT_ID}/config`,
        );
        if (!response.ok) throw new Error(`Botpress config request failed (${response.status}).`);

        const payload = (await response.json()) as {
          webchat?: Record<string, unknown>;
        };
        if (!payload.webchat || !window.VdkEdgeWebchat) {
          throw new Error("Botpress webchat configuration is unavailable.");
        }

        window.VdkEdgeWebchat.mount({
          ...payload.webchat,
          botName: "Startup Incubation Assistant",
          mode: "bubble",
          baseUrl: BOTPRESS_BASE_URL,
          botId: BOTPRESS_BOT_ID,
        });
      } catch (error) {
        window.__payalBotpressInitialized = false;
        console.error("The incubation assistant could not be loaded.", error);
      }
    };

    if (window.VdkEdgeWebchat) {
      void mountWebchat();
      return;
    }

    const script = document.createElement("script");
    script.id = "payal-botpress-webchat-script";
    script.src = `${BOTPRESS_BASE_URL}/edge/webchat.js`;
    script.async = true;
    script.addEventListener("load", () => void mountWebchat(), { once: true });
    script.addEventListener(
      "error",
      () => {
        window.__payalBotpressInitialized = false;
        console.error("The incubation assistant script could not be loaded.");
      },
      { once: true },
    );
    document.body.appendChild(script);
  }, []);

  return null;
}