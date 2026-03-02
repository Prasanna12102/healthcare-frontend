import { useState, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  CreditCard,
  Pill,
  Bell,
  Settings,
  Heart,
  Package,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Users, label: "Patients", path: "/patients" },
  { icon: Calendar, label: "Appointments", path: "/appointments" },
  { icon: FileText, label: "Medical Records", path: "/records" },
  { icon: Pill, label: "Prescriptions", path: "/prescriptions" },
  { icon: CreditCard, label: "Billing", path: "/billing" },
  { icon: Package, label: "Inventory", path: "/inventory" },
];

const bottomItems = [
  { icon: Bell, label: "Notifications", path: "/notifications" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

const AppSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [doctorEmail, setDoctorEmail] = useState<string | null>(null);

  // 🔥 Get logged-in user info
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setDoctorEmail(data.user?.email ?? null);
    };
    getUser();
  }, []);

  // 🔐 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen bg-sidebar sidebar-glow flex flex-col w-[260px] border-r border-sidebar-border">
      
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
          <Heart className="w-5 h-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-sidebar-accent-foreground font-heading tracking-wide">
            MediCore
          </h1>
          <p className="text-[10px] text-sidebar-muted uppercase tracking-widest">
            Health System
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "w-[18px] h-[18px]",
                  isActive
                    ? "text-sidebar-primary"
                    : "text-sidebar-muted group-hover:text-sidebar-accent-foreground"
                )}
              />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sidebar-primary" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Items */}
      <div className="px-3 py-3 border-t border-sidebar-border space-y-1">
        {bottomItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="w-[18px] h-[18px] text-sidebar-muted" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Doctor Profile Dropdown */}
      <div className="px-3 py-4 border-t border-sidebar-border relative">
        <div
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex items-center gap-3 px-3 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-xs font-semibold text-sidebar-accent-foreground">
              DR
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-sidebar-accent-foreground truncate">
              {doctorEmail || "Doctor"}
            </p>
            <p className="text-[10px] text-sidebar-muted truncate">
              Logged In
            </p>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-sidebar-muted transition-transform ${
              profileOpen ? "rotate-180" : ""
            }`}
          />
        </div>

        {profileOpen && (
          <div className="absolute bottom-14 left-3 right-3 bg-sidebar border border-sidebar-border rounded-lg shadow-lg overflow-hidden z-50">
            <button
              onClick={() => navigate("/settings")}
              className="w-full text-left px-4 py-2 text-sm hover:bg-sidebar-accent/50 transition"
            >
              Account Settings
            </button>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm hover:bg-sidebar-accent/50 transition text-red-400"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default AppSidebar;