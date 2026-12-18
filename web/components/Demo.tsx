"use client";

import type { ReactNode } from "react";

function Demo({ children }: { children: ReactNode }) {
  return (
    <div>
      Je suis le parent
      {children}
    </div>
  );
}

function DemoTitle({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
function DemoContent({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
function DemoFooter({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

Demo.DemoTitle = DemoTitle;
Demo.DemoContent = DemoContent;
Demo.DemoFooter = DemoFooter;
export default Demo;
