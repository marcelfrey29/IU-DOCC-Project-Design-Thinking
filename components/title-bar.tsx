"use client";

import { ThemeSwitch } from "./theme-switch";

export function TitleBar() {
    return (
        <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-divider">
            <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
                <div className="w-10" />
                <h1 className="text-lg font-semibold">Group Companion</h1>
                <div className="w-10 flex justify-end">
                    <ThemeSwitch />
                </div>
            </div>
        </header>
    );
}
