import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Activity, 
  Pill, 
  TestTube, 
  Shield, 
  BarChart3, 
  Settings, 
  FileText,
  Users,
  Syringe
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

interface ClinicNavigationProps {
  role?: string;
}

const ClinicNavigation = ({ role = "doctor" }: ClinicNavigationProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { 
      label: "Dashboard", 
      icon: BarChart3, 
      route: "/", 
      roles: ["doctor", "supervisor", "front office", "staff", "pharmacy", "lab"] 
    },
    { 
      label: "Bookings", 
      icon: Calendar, 
      route: "/bookings", 
      roles: ["doctor", "supervisor", "front office", "staff"] 
    },
    { 
      label: "OPD", 
      icon: Activity, 
      route: "/opd", 
      roles: ["doctor", "supervisor"] 
    },
    { 
      label: "Pharmacy", 
      icon: Pill, 
      route: "/pharmacy", 
      roles: ["doctor", "supervisor", "pharmacy"] 
    },
    { 
      label: "Lab", 
      icon: TestTube, 
      route: "/lab", 
      roles: ["doctor", "supervisor", "lab"] 
    },
    { 
      label: "Immunization", 
      icon: Syringe, 
      route: "/immunization", 
      roles: ["doctor", "supervisor", "front office"] 
    },
    { 
      label: "Reports", 
      icon: FileText, 
      route: "/reports", 
      roles: ["doctor", "supervisor"] 
    },
    { 
      label: "Patients", 
      icon: Users, 
      route: "/patients", 
      roles: ["doctor", "supervisor", "front office"] 
    },
    { 
      label: "Settings", 
      icon: Settings, 
      route: "/settings", 
      roles: ["doctor", "supervisor"] 
    },
  ];

  const visibleItems = navigationItems.filter(item => 
    item.roles.includes(role.toLowerCase())
  );

  return (
    <nav className="bg-card border-r border-border h-screen w-64 fixed left-0 top-0 overflow-y-auto">
      <div className="p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-bold text-lg">Pediatric Clinic</h1>
            <p className="text-xs text-muted-foreground capitalize">{role}</p>
          </div>
        </div>
      </div>
      
      <div className="p-4 space-y-2">
        {visibleItems.map((item, index) => {
          const isActive = location.pathname === item.route;
          return (
            <Button
              key={index}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-3 h-11 ${
                isActive 
                  ? "bg-primary text-primary-foreground shadow-sm" 
                  : "hover:bg-muted/50"
              }`}
              onClick={() => navigate(item.route)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </div>

      {/* Quick Stats in Sidebar */}
      <div className="p-4 border-t mt-auto">
        <div className="space-y-3">
          <div className="text-xs text-muted-foreground font-medium">Today's Stats</div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span>Appointments</span>
              <span className="font-medium">12</span>
            </div>
            <div className="flex justify-between">
              <span>Completed</span>
              <span className="font-medium text-success">8</span>
            </div>
            <div className="flex justify-between">
              <span>Waiting</span>
              <span className="font-medium text-warning">4</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default ClinicNavigation;