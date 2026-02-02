"use client";

import { useEffect, useRef } from 'react';
import Script from 'next/script';

interface GoogleSignInProps {
    onSuccess: (credential: string) => void;
}

export function GoogleSignIn({ onSuccess }: GoogleSignInProps) {
    const buttonRef = useRef<HTMLDivElement>(null);

    const initializeGoogle = () => {
        if (!window.google || !buttonRef.current) return;

        window.google.accounts.id.initialize({
            client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
            callback: (response: any) => {
                onSuccess(response.credential);
            }
        });

        window.google.accounts.id.renderButton(
            buttonRef.current,
            { theme: "outline", size: "large", width: "100%" }
        );
    };

    return (
        <div className="w-full">
            <Script
                src="https://accounts.google.com/gsi/client"
                strategy="lazyOnload"
                onLoad={initializeGoogle}
            />
            <div ref={buttonRef} className="w-full h-10 flex justify-center"></div>
        </div>
    );
}
