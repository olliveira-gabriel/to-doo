import { useEffect, useState } from "react";

export default function useLocalStorage<T>(key: string, defaultValue: T) {
    const [value, setValue] = useState<T>(() => {
        const raw = window.localStorage.getItem(key);

        if (raw === null) return defaultValue;

        try {
            return JSON.parse(raw) as T;
        } catch {
            return defaultValue;
        }
    });

    useEffect(() => {
        window.localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}
