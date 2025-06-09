"use client";
import Body from "@/components/body";

export default function ModelPage() {

    return ( 

        <div suppressHydrationWarning className="flex flex-col items-center justify-center">
            <div suppressHydrationWarning>
                <Body className="w-25 h-25 p-0 m-0 max-h-600 max-w-600" />
            </div>
        </div>

        );
}