import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Bell, Shield } from "lucide-react";

const NAV_LINKS = [
  { label: "Dashboard", active: true },
  { label: "Analysis", active: false },
  { label: "Batch Scan", active: false },
  { label: "API", active: false },
  { label: "Docs", active: false },
];

interface TopBarProps {
  onNewScan: () => void;
}

export function TopBar({ onNewScan }: TopBarProps) {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{ backgroundColor: "#0D141C", borderColor: "#1F2A36" }}
    >
      <div className="max-w-screen-xl mx-auto px-6 flex items-center h-14 gap-6">
        <div className="flex items-center gap-2 mr-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "oklch(var(--primary) / 0.15)" }}
          >
            <Shield className="w-4 h-4" style={{ color: "#2F7EF7" }} />
          </div>
          <span
            className="text-base font-bold tracking-tight"
            style={{ color: "#F2F6FA" }}
          >
            VERIFACE
          </span>
        </div>

        <nav
          className="hidden md:flex items-center gap-1 flex-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
              className="relative px-3 py-1.5 text-sm font-medium transition-colors"
              style={{ color: link.active ? "#F2F6FA" : "#A9B4C0" }}
            >
              {link.label}
              {link.active && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full"
                  style={{ backgroundColor: "#2F7EF7" }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 ml-auto">
          <Button
            data-ocid="nav.new_scan.primary_button"
            size="sm"
            onClick={onNewScan}
            className="text-sm font-semibold px-4"
            style={{ backgroundColor: "#2F7EF7", color: "#fff" }}
          >
            + New Scan
          </Button>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
            style={{ color: "#A9B4C0" }}
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <Avatar className="w-7 h-7">
              <AvatarFallback
                className="text-xs font-bold"
                style={{ backgroundColor: "#2F7EF7", color: "#fff" }}
              >
                AR
              </AvatarFallback>
            </Avatar>
            <span
              className="hidden sm:block text-sm font-medium"
              style={{ color: "#F2F6FA" }}
            >
              Alex Rivera
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
