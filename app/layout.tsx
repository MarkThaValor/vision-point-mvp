import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";


const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Vision Points | Marketing Communications & OOH Advertising",
    description: "Vision Points Marketing Communications Ltd - Your Vision, Our Focus. Expertise in Digital Marketing, OOH Advertising, and Brand Promotions.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${inter.variable} ${outfit.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col bg-white text-brand-dark">
                <ScrollProgress />
                <CustomCursor />
                <Navbar />
                {children}
                <Footer />
            </body>

        </html>
    );
}
