import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, User, FileText, TrendingUp, Pill, TestTube, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const OPD = () => {
  const { toast } = useToast();
  const [activePatient, setActivePatient] = useState({
    uhid: "UHID12345",
    name: "Aaryan K.",
    age: "1 year 7 months",
    gender: "Male",
    phone: "+91 9876543210",
    token: "T002",
    bookingType: "walk-in",
    visitDate: new Date().toLocaleDateString(),
  });

  const [vitals, setVitals] = useState({
    height: "",
    weight: "",
    temperature: "",
    pulse: "",
    bp: "",
  });

  const [complaints, setComplaints] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [prescriptions, setPrescriptions] = useState([
    { medicine: "Azithromycin", dose: "200mg/5ml", frequency: "Once a day", duration: "5 days" }
  ]);

  const handleAddPrescription = () => {
    setPrescriptions([...prescriptions, { medicine: "", dose: "", frequency: "", duration: "" }]);
  };

  const handleSaveOPD = () => {
    toast({
      title: "OPD Record Saved",
      description: "Patient record has been updated successfully",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">OPD - Outpatient Department</h1>
                <p className="text-sm text-muted-foreground">Patient consultation and records</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button size="sm" onClick={handleSaveOPD}>
                Save Record
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Patient Info Header */}
        <Card className="card-primary">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{activePatient.name}</h2>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>UHID: {activePatient.uhid}</span>
                    <span>Age: {activePatient.age}</span>
                    <span>Gender: {activePatient.gender}</span>
                    <span>Phone: {activePatient.phone}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">Token: {activePatient.token}</Badge>
                  <Badge variant={activePatient.bookingType === 'walk-in' ? 'default' : 'secondary'}>
                    {activePatient.bookingType}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Visit: {activePatient.visitDate}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main OPD Form */}
        <Tabs defaultValue="consultation" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="consultation">Consultation</TabsTrigger>
            <TabsTrigger value="vitals">Vitals & Growth</TabsTrigger>
            <TabsTrigger value="prescription">Prescription</TabsTrigger>
            <TabsTrigger value="lab">Lab & Tests</TabsTrigger>
          </TabsList>

          <TabsContent value="consultation" className="space-y-6">
            <Card className="card-cyan">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 opacity-80" />
                  Consultation Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="complaints">Chief Complaints</Label>
                  <Textarea 
                    id="complaints"
                    value={complaints}
                    onChange={(e) => setComplaints(e.target.value)}
                    placeholder="Enter patient's chief complaints..."
                    className="medical-input min-h-[100px]"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis & Treatment Plan</Label>
                  <Textarea 
                    id="diagnosis"
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    placeholder="Enter diagnosis and treatment plan..."
                    className="medical-input min-h-[120px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Follow-up Instructions</Label>
                  <Textarea 
                    placeholder="Next visit, follow-up instructions, care advice..."
                    className="medical-input min-h-[80px]"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vitals" className="space-y-6">
            <Card className="card-green">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 opacity-80" />
                  Vitals & Measurements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input 
                      id="height"
                      type="number"
                      value={vitals.height}
                      onChange={(e) => setVitals({...vitals, height: e.target.value})}
                      className="medical-input"
                      placeholder="Enter height"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input 
                      id="weight"
                      type="number"
                      value={vitals.weight}
                      onChange={(e) => setVitals({...vitals, weight: e.target.value})}
                      className="medical-input"
                      placeholder="Enter weight"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperature (°F)</Label>
                    <Input 
                      id="temperature"
                      type="number"
                      value={vitals.temperature}
                      onChange={(e) => setVitals({...vitals, temperature: e.target.value})}
                      className="medical-input"
                      placeholder="98.6"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="pulse">Pulse (bpm)</Label>
                    <Input 
                      id="pulse"
                      type="number"
                      value={vitals.pulse}
                      onChange={(e) => setVitals({...vitals, pulse: e.target.value})}
                      className="medical-input"
                      placeholder="Enter pulse rate"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bp">Blood Pressure</Label>
                    <Input 
                      id="bp"
                      value={vitals.bp}
                      onChange={(e) => setVitals({...vitals, bp: e.target.value})}
                      className="medical-input"
                      placeholder="120/80"
                    />
                  </div>
                </div>

                {/* Growth Chart Placeholder */}
                <div className="mt-6 p-4 bg-muted/30 rounded-xl">
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">Growth Chart</h4>
                  <div className="h-32 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">Growth chart will be plotted here</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prescription" className="space-y-6">
            <Card className="card-orange">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Pill className="h-5 w-5 opacity-80" />
                    Prescription
                  </div>
                  <Button onClick={handleAddPrescription} size="sm" variant="outline">
                    Add Medicine
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {prescriptions.map((prescription, index) => (
                    <div key={index} className="p-4 border rounded-xl space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Medicine Name</Label>
                          <Input 
                            value={prescription.medicine}
                            className="medical-input"
                            placeholder="Enter medicine name"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Dose</Label>
                          <Input 
                            value={prescription.dose}
                            className="medical-input"
                            placeholder="e.g., 200mg/5ml"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Frequency</Label>
                          <Input 
                            value={prescription.frequency}
                            className="medical-input"
                            placeholder="e.g., Once a day"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Duration</Label>
                          <Input 
                            value={prescription.duration}
                            className="medical-input"
                            placeholder="e.g., 5 days"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-xl">
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">General Advice</h4>
                  <Textarea 
                    placeholder="Diet advice, care instructions, precautions..."
                    className="medical-input"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="lab" className="space-y-6">
            <Card className="card-purple">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="h-5 w-5 opacity-80" />
                  Lab Tests & Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Recommended Tests</h4>
                      <Button variant="outline" size="sm">Add Test</Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                        <span className="text-sm">Complete Blood Count (CBC)</span>
                        <Button variant="ghost" size="sm">Order</Button>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted/20 rounded">
                        <span className="text-sm">C-Reactive Protein (CRP)</span>
                        <Button variant="ghost" size="sm">Order</Button>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-muted/30 rounded-xl">
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">Previous Lab Results</h4>
                    <div className="text-center text-muted-foreground py-4">
                      <TestTube className="h-8 w-8 mx-auto mb-2" />
                      <p className="text-sm">No previous lab results available</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default OPD;