import type { ReactNode } from "react";

export const metadata = {
  title: "Someday Couch Mode",
  description: "Shared backlog for partners"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Inter, system-ui, sans-serif", background: "#1a120b", color: "#f5efe6" }}>
        {children}
      </body>
    </html>
  );
}
