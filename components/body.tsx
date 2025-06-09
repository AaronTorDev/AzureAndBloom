"use client";
import { useEffect } from "react";

export default function Body() {
    useEffect(() => {
        // Dynamically load scripts in order
        const scripts = [
            "/js/three.js",
            "/js/UCSCharacter.js",
            "/js/data.gui.js",
            "/js/orbit.js",
            "/js/femalescript.js",
        ];

        const scriptElements: HTMLScriptElement[] = [];

        scripts.forEach((src) => {
            const script = document.createElement("script");
            script.src = src;
            script.async = false;
            document.body.appendChild(script);
            scriptElements.push(script);
        });

        return () => {
            // Cleanup: remove scripts on unmount
            scriptElements.forEach((script) => {
                document.body.removeChild(script);
            });
        };
    }, []);

    return (
        <>
            <div suppressHydrationWarning id="container" className="justify-center items-center"></div>
        </>
    );
}