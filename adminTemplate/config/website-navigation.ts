import { Boxes, Building2, CircleUserRound, LayoutDashboard, LayoutTemplate, Mail, Package, Settings2 } from "lucide-react";
import type { NavGroup } from "@dropx/types";

export const websiteNavigation: NavGroup = {
  label: "Website management",
  items: [
    { title: "Overview", href: "/admin", icon: LayoutDashboard },
    { title: "Products", href: "/admin/products", icon: Package },
    { title: "Categories", href: "/admin/categories", icon: Boxes },
    { title: "Businesses", href: "/admin/businesses", icon: Building2 },
    { title: "CEO profile", href: "/admin/ceo", icon: CircleUserRound },
    { title: "Inquiries", href: "/admin/inquiries", icon: Mail },
    { title: "Settings", href: "/admin/settings", icon: Settings2 },
    { title: "Template Library", href: "/admin/template", icon: LayoutTemplate },
  ],
};
