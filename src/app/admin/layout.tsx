import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "後台管理", template: "%s | JX電腦後台" },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
