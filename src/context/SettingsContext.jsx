import { createContext, useState, useEffect } from "react";
import { defaultSettings } from "../services/settings";

export const SettingsContext = createContext();

export function SettingsProvider ({ children }) {
    const [settings, setSettings] = useState (() => {
        const savedSettings = localStorage.getItem("weatherSettings");

        return savedSettings
            ? JSON.parse(savedSettings)
            : defaultSettings;
    });

    useEffect(() => {
        localStorage.setItem("weatherSettings", JSON.stringify(settings));
    }, [settings]);

    return(
        <SettingsContext.Provider value = {{settings, setSettings}}>
            { children }
        </SettingsContext.Provider>
    );

}