import {
  ScrollViewStyleReset,
  useServerDocumentContext,
} from "expo-router/html";
import type { ReactNode } from "react";

export default function Root({ children }: { children: ReactNode }) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();

  return (
    <html lang="tr" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <title>YouMeApp</title>
        <meta
          name="description"
          content="YouMeApp — Sohbet, Sosyal, Market, İş ve Profil ekranlarını içeren çok platformlu Expo Router uygulaması."
        />
        <meta property="og:title" content="YouMeApp" />
        <meta
          property="og:description"
          content="YouMeApp — Sohbet, Sosyal, Market, İş ve Profil ekranlarını içeren çok platformlu Expo Router uygulaması."
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: responsiveBackground }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}

const responsiveBackground = `body {
  background-color: #F5F8F5;
}
@media (prefers-color-scheme: dark) {
  body {
    background-color: #080D0A;
  }
}`;
