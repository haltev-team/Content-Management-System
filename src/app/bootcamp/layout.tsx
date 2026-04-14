import React from "react";

export default function BootcampLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bootcamp-layout">
      <header className="bootcamp-header">
        <h1>Bootcamp</h1>
      </header>
      <main className="bootcamp-main">{children}</main>
      <footer className="bootcamp-footer">
        <p>&copy; 2024 Bootcamp. All rights reserved.</p>
      </footer>
    </div>
  );
}
