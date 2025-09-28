import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TestTube, FileText, Plus, Printer, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import MobileNavigation from "@/components/MobileNavigation";

const Lab = () => {
  const { toast } = useToast();
  
  const [labOrders] = useState([
    {
      id: 1,
      uhid: "UHID12345",
      patient: "Aaryan K.",
      doctor: "Dr. Sasi Dharan",
      token: "T002",
      tests: [
        { name: "Complete Blood Count (CBC)", code: "CBC001", price: 300 },
        { name: "C-Reactive Protein (CRP)", code: "CRP001", price: 250 }
      ],
      status: "pending",
      orderTime: "09:30 AM",
      totalAmount: 550
    },
    {
      id: 2,
      uhid: "UHID67890",
      patient: "Priya S.",
      doctor: "Dr. Sasi Dharan",
      token: "T005",
      tests: [
        { name: "Urine Analysis", code: "UA001", price: 150 }
      ],
      status: "completed",
      orderTime: "10:15 AM",
      totalAmount: 150
    }
  ]);

  const [testCatalogue] = useState([
    { code: "CBC001", name: "Complete Blood Count", price: 300, category: "Hematology" },
    { code: "CRP001", name: "C-Reactive Protein", price: 250, category: "Biochemistry" },
    { code: "UA001", name: "Urine Analysis", price: 150, category: "Clinical Pathology" },
    { code: "TSH001", name: "Thyroid Stimulating Hormone", price: 400, category: "Hormones" },
    { code: "LFT001", name: "Liver Function Test", price: 450, category: "Biochemistry" },
    { code: "KFT001", name: "Kidney Function Test", price: 350, category: "Biochemistry" }
  ]);

  const handleProcessOrder = (orderId: number) => {
    toast({
      title: "Order Processed",
      description: `Lab order ${orderId} has been processed successfully`,
    });
  };

  const handlePrintBill = (orderId: number) => {
    toast({
      title: "Bill Generated",
      description: `Lab bill for order ${orderId} is ready to print`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <TestTube className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Laboratory Services</h1>
                <p className="text-sm text-muted-foreground">Test orders and reports</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Printer className="h-4 w-4 mr-2" />
                Reports
              </Button>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Order
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="card-orange hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Pending Orders</p>
                  <p className="text-2xl font-bold">
                    {labOrders.filter(order => order.status === 'pending').length}
                  </p>
                </div>
                <Clock className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-green hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Completed Today</p>
                  <p className="text-2xl font-bold">
                    {labOrders.filter(order => order.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-purple hover:shadow-md transition-all duration-300 hover:scale-105">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-80">Revenue Today</p>
                  <p className="text-2xl font-bold">₹{labOrders.reduce((sum, order) => sum + order.totalAmount, 0)}</p>
                </div>
                <TestTube className="h-8 w-8 opacity-80" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders">Lab Orders</TabsTrigger>
            <TabsTrigger value="catalogue">Test Catalogue</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="space-y-6">
            <Card className="card-cyan">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="h-5 w-5 opacity-80" />
                  Lab Orders Queue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {labOrders.map((order) => (
                    <div key={order.id} className="p-4 border rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div>
                            <h4 className="font-medium">{order.patient}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span>UHID: {order.uhid}</span>
                              <span>•</span>
                              <span>Token: {order.token}</span>
                              <span>•</span>
                              <span>{order.orderTime}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Ordered by: {order.doctor}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={order.status === 'pending' ? 'destructive' : 'default'}>
                            {order.status}
                          </Badge>
                          <div className="text-right">
                            <p className="font-medium">₹{order.totalAmount}</p>
                            <div className="flex gap-2 mt-1">
                              {order.status === 'pending' ? (
                                <Button 
                                  size="sm"
                                  onClick={() => handleProcessOrder(order.id)}
                                >
                                  Process
                                </Button>
                              ) : (
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => handlePrintBill(order.id)}
                                >
                                  Print Bill
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="text-sm font-medium">Ordered Tests:</h5>
                        {order.tests.map((test, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted/20 rounded">
                            <div>
                              <span className="text-sm font-medium">{test.name}</span>
                              <p className="text-xs text-muted-foreground">Code: {test.code}</p>
                            </div>
                            <span className="text-sm font-medium">₹{test.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="catalogue" className="space-y-6">
            <Card className="card-green">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TestTube className="h-5 w-5 opacity-80" />
                  Test Catalogue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {testCatalogue.map((test, index) => (
                    <div key={index} className="p-4 border rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {test.category}
                        </Badge>
                        <span className="text-sm font-medium text-primary">₹{test.price}</span>
                      </div>
                      <h4 className="font-medium mb-1">{test.name}</h4>
                      <p className="text-xs text-muted-foreground mb-3">Code: {test.code}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Add to Order
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card className="card-pink">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 opacity-80" />
                  Lab Reports & Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="h-6 w-6" />
                    <span>Daily Lab Report</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <TestTube className="h-6 w-6" />
                    <span>Test Wise Revenue</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Clock className="h-6 w-6" />
                    <span>Turnaround Time</span>
                  </Button>
                  
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <CheckCircle className="h-6 w-6" />
                    <span>Quality Metrics</span>
                  </Button>
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-xl">
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">Today's Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="text-center">
                      <p className="text-xl font-bold text-primary">{labOrders.length}</p>
                      <p className="text-muted-foreground">Total Orders</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold text-success">
                        {labOrders.filter(o => o.status === 'completed').length}
                      </p>
                      <p className="text-muted-foreground">Completed</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold text-warning">
                        {labOrders.filter(o => o.status === 'pending').length}
                      </p>
                      <p className="text-muted-foreground">Pending</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-bold text-accent">
                        ₹{labOrders.reduce((sum, order) => sum + order.totalAmount, 0)}
                      </p>
                      <p className="text-muted-foreground">Revenue</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <MobileNavigation />
    </div>
  );
};

export default Lab;