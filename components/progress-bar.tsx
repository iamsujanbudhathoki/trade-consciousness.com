"use client";

import { AppProgressProvider as ProgressProvider } from "@bprogress/next";

export default function ProgressBarProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProgressProvider
            height="2px"
            color="#10b981"
            options={{ showSpinner: false }}
            shallowRouting
        >
            {children}
        </ProgressProvider>
    );
}

