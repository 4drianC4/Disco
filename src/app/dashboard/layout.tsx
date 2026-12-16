import Link from "next/link";
import { requirePageRoles } from "@/shared/lib/access";
import type { Role } from "@/shared/lib/permissions";

export const instant = false;

// Cada enlace declara quién lo ve; debe coincidir con el requirePageRoles de su página.
const links: { href: string; label: string; roles: readonly Role[] }[] = [
  { href: "/dashboard/events", label: "Eventos", roles: ["ADMIN", "STAFF"] },
  { href: "/dashboard/admissions", label: "Entradas", roles: ["ADMIN", "STAFF"] },
  { href: "/dashboard/drinks", label: "Bebidas", roles: ["ADMIN", "STAFF"] },
  { href: "/dashboard/bar-sales", label: "Ventas", roles: ["ADMIN", "STAFF"] },
  { href: "/dashboard/reservations", label: "Reservas", roles: ["ADMIN", "STAFF"] },
  { href: "/dashboard/users", label: "Usuarios", roles: ["ADMIN"] },
];

export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const user = await requirePageRoles(["ADMIN", "STAFF"]);
  return (
    <>
      <nav aria-label="Principal" className="flex gap-4 p-4">
        {links.filter((link) => link.roles.includes(user.role)).map((link) => (
          <Link key={link.href} href={link.href}>{link.label}</Link>
        ))}
      </nav>
      <main className="p-4">{children}</main>
    </>
  );
}
