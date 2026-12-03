/// <reference types="@valenced/themes-api" />

import theme from "./deepwaters.json";

const semantic = Object.fromEntries(
    Object.entries(theme.semanticColors).map(
        ([key, values]) => [key, values[0]]
    )
);

export default plugin({
    preInit({ themes }) {
        themes.registerGroup("deep-waters", {
            name: "Deep Waters",
            description: "Immerse yourself in the ocean."
        });

        const colors = {
            semantic: {
                dark: semantic,
                darker: semantic,
                midnight: semantic
            },
            raw: theme.rawColors
        };

        themes.registerTheme("deep-waters", "ocean", {
            name: "Deep Waters — Ocean",
            getColors: () => colors,
            background: {
                path: theme.background.url,
                opacity: 0.8,
                blur: 0,
                dimming: 0.65
            }
        });

        themes.registerTheme("deep-waters", "solid", {
            name: "Deep Waters — Solid",
            getColors: () => colors
        });

        themes.registerTheme("deep-waters", "abyss", {
            name: "Deep Waters — Abyss",
            getColors: () => {
                const abyss = {
                    ...semantic,
                    BACKGROUND_PRIMARY: "#070F17",
                    BACKGROUND_SECONDARY: "#0B1520",
                    BACKGROUND_TERTIARY: "#050B11",
                    BACKGROUND_BASE_LOWEST: "#050B11",
                    BACKGROUND_BASE_LOWER: "#070F17",
                    BACKGROUND_BASE_LOW: "#0B1520",
                    BACKGROUND_SURFACE_HIGH: "#101C29",
                    BACKGROUND_SURFACE_HIGHER: "#172838",
                    BACKGROUND_MOBILE_PRIMARY: "#070F17",
                    BACKGROUND_MOBILE_SECONDARY: "#0B1520"
                };

                return {
                    semantic: {
                        dark: abyss,
                        darker: abyss,
                        midnight: abyss
                    },
                    raw: theme.rawColors
                };
            }
        });
    }
});
