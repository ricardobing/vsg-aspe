import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    display: 'swap',
});

export const metadata: Metadata = {
    title: "ASPE - Asociación Suiza de Profesores de Español",
    description: "Asociación Suiza de Profesores de Español que pertenece a la Asociación Suiza de Profesores de Secundaria, VSG-SSPES. Promoviendo la excelencia en la enseñanza del español en Suiza.",
    keywords: ["ASPE", "profesores", "español", "Suiza", "educación", "VSG-SSPES"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body className={inter.className}>
                <Header />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
