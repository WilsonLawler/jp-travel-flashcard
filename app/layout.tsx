import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "日本旅遊字卡",
  description: "日本旅遊常見問答中日文對照字卡，Mobile-first RWD Web App",
};

const themeScript = `
(function(){
  var k='jp-flashcard-theme';
  var s=typeof localStorage!=='undefined'?localStorage.getItem(k):null;
  var d=window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark',s==='dark'||(s!=='light'&&d));
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
