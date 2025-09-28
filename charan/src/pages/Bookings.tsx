import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Plus, Phone, MessageCircle, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MobileNavigation from
const LOCAL_STORAGE_BOOKINGS_KEY = "clinic_bookings_v1";

type Booking = {
  id: string;
  date: string;
  time: string;
  token: number;
  patientName: string;
  phone: string;
  reason: string;
  approved: boolean; // front-office approval
};

function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBookings(list: Booking[]) {
  localStorage.setItem(LOCAL_STORAGE_BOOKINGS_KEY, JSON.stringify(list));
}
MobileNavigation from "@/components/MobileNavigation";

const Bookings = () => {
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>(loadBookings());

  const [showBookingForm, setShowBookingForm] = useState(false);
  
  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour < 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const status = Math.random() > 0.6 ? 'open' : Math.random() > 0.5 ? 'booked' : 'completed';
        slots.push({
          time,
          status,
          token: `T${String(slots.length + 1).padStart(3, '0')}`,
          patient: status === 'open' ? null : `Patient ${slots.length + 1}`,
          type: status === 'open' ? null : Math.random() > 0.5 ? 'walk-in' : 'online'
        });
      }
    }
    return slots;
  };

  const [timeSlots] = useState(generateTimeSlots());

  const handleBookSlot = (slot: any) => {
    if (slot.status === 'open') {
      setTargetSlot(slot);
      setShowBookingForm(true);
    }
  };

  const [formPatientName, setFormPatientName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formReason, setFormReason] = useState("");
  const [targetSlot, setTargetSlot] = useState<any | null>(null);

  const handleSubmitBooking = () => {
    if(!targetSlot){
      toast({ title: "No slot selected", description: "Choose a slot first." });
      return;
    }
    const newBooking: Booking = {
      id: crypto.randomUUID(),
      date: selectedDate,
      time: targetSlot.time,
      token: targetSlot.token,
      patientName: formPatientName || "Unknown",
      phone: formPhone || "",
      reason: formReason || "",
      approved: false /* default false, front-office must approve */
    };
    const updated = [...bookings, newBooking];
    setBookings(updated);
    saveBookings(updated);
    setShowBookingForm(false);
    setTargetSlot(null);
    setFormPatientName("");
    setFormPhone("");
    setFormReason("");
    toast({ title: "Booking captured", description: "Pending front-office approval." });
  };

  const handleApprove = (id: string) => {
    const updated = bookings.map(b => b.id == id ? { ...b, approved: true } : b);
    setBookings(updated);
    saveBookings(updated);
  };

  const handleDelete = (id: string) => {
    const updated = bookings.filter(b => b.id != id);
    setBookings(updated);
    saveBookings(updated);
  };


  const handleWhatsAppBooking = (slot: any) => {
    const message = `Hi! I'd like to book an appointment for ${selectedDate} at ${slot.time}. Token: ${slot.token}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Bookings & Appointments</h1>
                <p className="text-sm text-muted-foreground">Manage patient appointments</p>
              </div>
            </div>
            <Button onClick={() => setShowBookingForm(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Walk-in Booking
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Date Selector */}
        <Card className="card-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 opacity-80" />
              Select Date
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="medical-input max-w-xs"
            />
          </CardContent>
        </Card>

        {/* Time Slots Grid */}
        <Card className="card-cyan">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 opacity-80" />
              Available Slots - {new Date(selectedDate).toLocaleDateString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  className={`relative p-3 rounded-xl border cursor-pointer transition-all hover:shadow-md ${
                    slot.status === 'open' 
                      ? 'bg-background border-border hover:border-primary' 
                      : slot.status === 'booked'
                      ? 'bg-primary/10 border-primary/20'
                      : 'bg-muted border-muted'
                  }`}
                  onClick={() => handleBookSlot(slot)}
                >
                  <div className="text-sm font-medium text-center">{slot.time}</div>
                  <div className="text-xs text-center mt-1">
                    {slot.status === 'open' ? (
                      <span className="text-success font-medium">Available</span>
                    ) : (
                      <div>
                        <div className="text-muted-foreground truncate">{slot.patient}</div>
                        <div className={`status-badge status-${slot.status} mt-1`}>
                          {slot.status}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="text-xs text-center text-muted-foreground mt-1">
                    {slot.token}
                  </div>
                  
                  {slot.status === 'open' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-1 right-1 h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsAppBooking(slot);
                      }}
                    >
                      <MessageCircle className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Legend */}
        <Card className="card-green">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-background border"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-primary/10 border border-primary/20"></div>
                <span>Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-muted border border-muted"></div>
                <span>Completed</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Form Modal */}
        {showBookingForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md card-pink">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 opacity-80" />
                  New Booking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="uhid">UHID (Optional)</Label>
                  <Input id="uhid" className="medical-input" placeholder="Enter existing UHID" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="name">Patient Name *</Label>
                  <Input id="name" className="medical-input" placeholder="Enter patient name" required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input id="age" type="number" className="medical-input" placeholder="Age" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select>
                      <SelectTrigger className="medical-input">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" className="medical-input" placeholder="Enter phone number" required />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="complaint">Chief Complaint</Label>
                  <Input id="complaint" className="medical-input" placeholder="Brief description" />
                </div>
                
                <div className="flex gap-3 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowBookingForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      toast({
                        title: "Booking Confirmed",
                        description: "Patient has been booked and OPD record created",
                      });
                      setShowBookingForm(false);
                    }}
                  >
                    Book & Create OPD
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      
      <MobileNavigation />
    </div>
  );
};

export default Bookings;