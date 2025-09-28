import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Activity, 
  Pill, 
  TestTube, 
  BarChart3, 
  Home
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

interface MobileNavigationProps {
  role?: string;
}

const MobileNavigation = ({ role = "doctor" }: MobileNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { label: "Home", icon: Home, route: "/" },
    { label: "Bookings", icon: Calendar, route: "/bookings" },
    { label: "OPD", icon: Activity, route: "/opd" },
    { label: "Pharmacy", icon: Pill, route: "/pharmacy" },
    { label: "Lab", icon: TestTube, route: "/lab" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 md:hidden">
      <div className="flex items-center justify-around py-2">
        {navigationItems.map((item, index) => {
          const isActive = location.pathname === item.route;
          return (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className={`flex-col h-12 px-2 ${
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground"
              }`}
              onClick={() => navigate(item.route)}
            >
              <item.icon className="h-4 w-4 mb-1" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNavigation;