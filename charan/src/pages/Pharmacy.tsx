import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Pill, 
  Package, 
  ShoppingCart, 
  FileText, 
  Search, 
  AlertTriangle,
  TrendingUp,
  Plus,
  Printer
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Pharmacy = () => {
  const { toast } = useToast();
  
  const [inventory] = useState([
    { 
      id: 1, 
      name: "Azithromycin 200mg/5ml", 
      batch: "LLD-9076B", 
      expiry: "12/26", 
      stock: 15, 
      mrp: 120.00,
      reorderLevel: 10,
      supplier: "DHRUVI MEDICALS"
    },
    { 
      id: 2, 
      name: "Paracetamol 250mg", 
      batch: "AAZ-0725", 
      expiry: "12/26", 
      stock: 5, 
      mrp: 145.00,
      reorderLevel: 20,
      supplier: "DHRUVI MEDICALS"
    },
    { 
      id: 3, 
      name: "Cefixime 100mg/5ml", 
      batch: "CFX-2023", 
      expiry: "08/25", 
      stock: 25, 
      mrp: 180.00,
      reorderLevel: 15,
      supplier: "MED DISTRIBUTORS"
    }
  ]);

  const [prescriptionQueue] = useState([
    {
      id: 1,
      uhid: "UHID12345",
      patient: "Aaryan K.",
      doctor: "Dr. Sasi Dharan",
      token: "T002",
      medicines: [
        { name: "Azithromycin 200mg/5ml", quantity: 1, instructions: "5ml once daily for 5 days" },
        { name: "Paracetamol 250mg", quantity: 2, instructions: "1 tablet twice daily" }
      ],
      status: "pending",
      timestamp: "09:30 AM"
    },
    {
      id: 2,
      uhid: "UHID67890",
      patient: "Priya S.",
      doctor: "Dr. Sasi Dharan",
      token: "T005",
      medicines: [
        { name: "Cefixime 100mg/5ml", quantity: 1, instructions: "5ml twice daily for 7 days" }
      ],
      status: "ready",
      timestamp: "10:15 AM"
    }
  ]);

  const handleDispenseMedicine = (prescriptionId: number) => {
    toast({
      title: "Medicine Dispensed",
      description: `Prescription ${prescriptionId} has been dispensed successfully`,
    });
  };

  const lowStockItems = inventory.filter(item => item.stock <= item.reorderLevel);
  const expiringItems = inventory.filter(item => {
    const expiryDate = new Date(item.expiry);
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
    return expiryDate <= threeMonthsFromNow;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Pill className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Pharmacy Management</h1>
                <p className="text-sm text-muted-foreground">Inventory, prescriptions & sales</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Print Reports
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Purchase
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-primary hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Total Items</p>
                  <p className="text-2xl font-bold">{inventory.length}</p>
                </div>
                <Package className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-orange hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Low Stock</p>
                  <p className="text-2xl font-bold">{lowStockItems.length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-pink hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Expiring Soon</p>
                  <p className="text-2xl font-bold">{expiringItems.length}</p>
                </div>
                <AlertTriangle className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-purple hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Pending Rx</p>
                  <p className="text-2xl font-bold">
                    {prescriptionQueue.filter(p => p.status === 'pending').length}
                  </p>
                </div>
                <FileText className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="prescriptions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="prescriptions">Rx Queue</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="prescriptions" className="space-y-6">
            <Card className="card-cyan">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 opacity-80" />
                  Prescription Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {prescriptionQueue.map((prescription) => (
                    <div key={prescription.id} className="p-4 border rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div>
                            <h4 className="font-medium">{prescription.patient}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>UHID: {prescription.uhid}</span>
                              <span>•</span>
                              <span>Token: {prescription.token}</span>
                              <span>•</span>
                              <span>{prescription.timestamp}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Dr. {prescription.doctor}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={prescription.status === 'pending' ? 'destructive' : 'default'}>
                            {prescription.status}
                          </Badge>
                          {prescription.status === 'pending' ? (
                            <Button 
                              size="sm"
                              onClick={() => handleDispenseMedicine(prescription.id)}
                            >
                              Dispense
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm">
                              Print Bill
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="text-sm font-medium">Prescribed Medicines:</h5>
                        {prescription.medicines.map((medicine, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted/20 rounded">
                            <div>
                              <span className="text-sm font-medium">{medicine.name}</span>
                              <p className="text-xs text-muted-foreground">{medicine.instructions}</p>
                            </div>
                            <span className="text-sm">Qty: {medicine.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <Card className="card-green">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 opacity-80" />
                    Inventory Management
                  </div>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search medicines..."
                        className="pl-10 medical-input"
                      />
                    </div>
                    <Button variant="outline">Add Stock</Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {inventory.map((item) => (
                    <div key={item.id} className="p-4 border rounded-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-medium">{item.name}</h4>
                            {item.stock <= item.reorderLevel && (
                              <Badge variant="destructive" className="text-xs">
                                Low Stock
                              </Badge>
                            )}
                            {expiringItems.find(exp => exp.id === item.id) && (
                              <Badge variant="outline" className="text-xs border-warning text-warning">
                                Expiring Soon
                              </Badge>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Batch</p>
                              <p className="font-medium">{item.batch}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Expiry</p>
                              <p className="font-medium">{item.expiry}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Stock</p>
                              <p className={`font-medium ${item.stock <= item.reorderLevel ? 'text-destructive' : ''}`}>
                                {item.stock} units
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">MRP</p>
                              <p className="font-medium">₹{item.mrp.toFixed(2)}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Supplier</p>
                              <p className="font-medium text-xs">{item.supplier}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Reorder</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <Card className="card-orange">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5 opacity-80" />
                  Sales & Billing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-xl text-center">
                    <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h4 className="font-medium mb-2">Direct Sales</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Create new sale for walk-in customers or over-the-counter purchases
                    </p>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      New Sale
                    </Button>
                  </div>

                  <div className="p-4 bg-muted/30 rounded-xl">
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">Recent Sales</h4>
                    <div className="space-y-2">
                      {[1, 2, 3].map((sale) => (
                        <div key={sale} className="flex items-center justify-between p-2 bg-background rounded">
                          <div className="text-sm">
                            <span className="font-medium">Bill #{String(sale).padStart(4, '0')}</span>
                            <span className="text-muted-foreground ml-2">Today, {9 + sale}:00 AM</span>
                          </div>
                          <span className="text-sm font-medium">₹{(150 * sale + 50).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card className="card-purple">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 opacity-80" />
                  Reports & Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="h-6 w-6" />
                    <span>Daily Cash Report</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <TrendingUp className="h-6 w-6" />
                    <span>Inventory Valuation</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <AlertTriangle className="h-6 w-6" />
                    <span>Expiry Report</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Package className="h-6 w-6" />
                    <span>Stock Movement</span>
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-xl">
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">Quick Insights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">₹12,450</p>
                      <p className="text-muted-foreground">Today's Sales</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-success">₹45,680</p>
                      <p className="text-muted-foreground">Monthly Sales</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-accent">₹89,200</p>
                      <p className="text-muted-foreground">Inventory Value</p>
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

export default Pharmacy;