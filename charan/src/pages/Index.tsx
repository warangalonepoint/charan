import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Users, Activity, Pill, TestTube, Shield, BarChart3 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import MobileNavigation from "@/components/MobileNavigation";

const Index = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [currentRole, setCurrentRole] = useState<string | null>(null);

  const handleRoleLogin = (role: string) => {
    setCurrentRole(role);
    toast({
      title: "Login Successful",
      description: `Logged in as ${role}`,
    });
  };

  const quickStats = [
    { label: "Today's Appointments", value: "12", icon: Calendar, color: "text-primary" },
    { label: "Checked In", value: "8", icon: Clock, color: "text-success" },
    { label: "Waiting", value: "4", icon: Users, color: "text-warning" },
    { label: "Completed", value: "15", icon: Activity, color: "text-muted-foreground" },
  ];

  const quickActions = [
    { label: "New Booking", icon: Calendar, route: "/bookings", color: "bg-primary" },
    { label: "OPD Entry", icon: Activity, route: "/opd", color: "bg-accent" },
    { label: "Pharmacy", icon: Pill, route: "/pharmacy", color: "bg-success" },
    { label: "Lab Tests", icon: TestTube, route: "/lab", color: "bg-warning" },
  ];

  if (!currentRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-light to-secondary flex items-center justify-center p-4">
        <Card className="w-full max-w-md clinic-card">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold">Pediatric Clinic</CardTitle>
            <p className="text-muted-foreground">Select your role to continue</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Doctor", "Supervisor", "Front Office", "Staff", "Pharmacy", "Lab"].map((role) => (
              <Button
                key={role}
                variant="outline"
                className="w-full h-12 text-left justify-start hover:bg-primary/10 transition-colors"
                onClick={() => handleRoleLogin(role.toLowerCase())}
              >
                <Shield className="mr-3 h-4 w-4" />
                {role}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold">Pediatric Clinic</h1>
              <p className="text-sm text-muted-foreground">Welcome, {currentRole}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setCurrentRole(null)}>
            Switch Role
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const cardColors = ['card-primary', 'card-green', 'card-orange', 'card-purple'];
            return (
              <Card key={index} className={`${cardColors[index]} hover:shadow-md transition-all duration-300 hover:scale-105`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-80">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <stat.icon className="h-8 w-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card className="card-cyan">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 opacity-80" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => {
                const buttonColors = ['card-primary', 'card-purple', 'card-green', 'card-orange'];
                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={`h-20 flex-col gap-2 ${buttonColors[index]} border-2 hover:scale-105 transition-all duration-300`}
                    onClick={() => navigate(action.route)}
                  >
                    <action.icon className="h-6 w-6 opacity-80" />
                    <span className="text-sm font-medium">{action.label}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card className="card-pink">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: "09:00", patient: "Aaryan K.", status: "completed", token: "T001" },
                { time: "09:30", patient: "Priya S.", status: "checkedin", token: "T002" },
                { time: "10:00", patient: "Rohit M.", status: "booked", token: "T003" },
                { time: "10:30", patient: "Available", status: "open", token: "T004" },
              ].map((appointment, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="text-sm font-mono text-muted-foreground">{appointment.time}</div>
                    <div className="text-sm font-medium">{appointment.patient}</div>
                    <span className={`status-badge status-${appointment.status}`}>
                      {appointment.status}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">{appointment.token}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <MobileNavigation />
    </div>
  );
};

export default Index;