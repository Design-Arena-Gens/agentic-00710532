export const metadata = {
  title: "WhatsApp Quick Message",
  description: "Prefill and open WhatsApp to send a message",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif",
          margin: 0,
          padding: 0,
          background: "#0b0f19",
          color: "#e5e7eb",
        }}
      >
        {children}
      </body>
    </html>
  );
}
