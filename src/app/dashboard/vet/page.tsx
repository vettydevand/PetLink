import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { appointments } from "@/lib/data";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, X } from "lucide-react";

export default function VetDashboardPage() {
  const pendingAppointments = appointments.filter(a => a.status === 'pending');
  const upcomingAppointments = appointments.filter(a => a.status === 'confirmed' && new Date(a.dateTime) >= new Date());

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Veterinarian Dashboard</h1>
          <p className="text-muted-foreground">Manage your appointments and client requests.</p>
        </div>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">Pending Requests <Badge className="ml-2">{pendingAppointments.length}</Badge></TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        </TabsList>
        <TabsContent value="pending">
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pet</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingAppointments.map(appt => (
                  <TableRow key={appt.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                         <Avatar className="h-9 w-9">
                            <AvatarImage src={appt.pet.avatarUrl} alt={appt.pet.name} />
                            <AvatarFallback>{appt.pet.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                            {appt.pet.name}
                            <div className="text-sm text-muted-foreground">{appt.pet.breed}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{appt.service}</TableCell>
                    <TableCell>{format(appt.dateTime, 'PPp')}</TableCell>
                    <TableCell>{appt.pet.ownerId === 'user-1' ? 'Alex Doe' : 'Jane Smith'}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="text-green-600 hover:text-green-700 hover:bg-green-100">
                        <Check className="h-5 w-5" />
                        <span className="sr-only">Accept</span>
                      </Button>
                      <Button variant="ghost" size="icon" className="text-red-600 hover:text-red-700 hover:bg-red-100">
                        <X className="h-5 w-5" />
                        <span className="sr-only">Decline</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
        <TabsContent value="upcoming">
          <div className="border rounded-lg">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Pet</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Client</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {upcomingAppointments.map(appt => (
                    <TableRow key={appt.id}>
                        <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={appt.pet.avatarUrl} alt={appt.pet.name} />
                                <AvatarFallback>{appt.pet.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                {appt.pet.name}
                                <div className="text-sm text-muted-foreground">{appt.pet.breed}</div>
                            </div>
                        </div>
                        </TableCell>
                        <TableCell>{appt.service}</TableCell>
                        <TableCell>{format(appt.dateTime, 'PPp')}</TableCell>
                        <TableCell>{appt.pet.ownerId === 'user-1' ? 'Alex Doe' : 'Jane Smith'}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
