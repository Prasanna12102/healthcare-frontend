import { Bell, Search, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";

const TopBar = () => {
  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="relative w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search patients, records, appointments..."
            className="pl-10 bg-muted/50 border-transparent focus:border-accent focus:ring-accent/20 font-body"
          />
        </div>

        <div className="flex items-center gap-2">
          <button className="relative p-2.5 rounded-lg hover:bg-muted transition-colors">
            <MessageSquare className="w-[18px] h-[18px] text-muted-foreground" />
          </button>
          <button className="relative p-2.5 rounded-lg hover:bg-muted transition-colors">
            <Bell className="w-[18px] h-[18px] text-muted-foreground" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive" />
          </button>
          <div className="w-px h-6 bg-border mx-2" />
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">Good Morning</p>
            <p className="text-xs text-muted-foreground">Monday, Mar 2, 2026</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
