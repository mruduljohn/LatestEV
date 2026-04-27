export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{`
        header, footer { display: none !important; }
        main { padding: 0 !important; }
      `}</style>
      {children}
    </>
  );
}
