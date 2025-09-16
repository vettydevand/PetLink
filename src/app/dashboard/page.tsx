import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Calendar, Clock, Stethoscope } from "lucide-react";
import { appointments } from "@/lib/data";
import { format } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ClientDashboardPage() {
  const upcomingAppointments = appointments.filter(a => new Date(a.dateTime) >= new Date() && (a.status === 'confirmed' || a.status === 'pending'));
  const pastAppointments = appointments.filter(a => new Date(a.dateTime) < new Date());

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Your Appointments</h1>
          <p className="text-muted-foreground">View and manage your pet's upcoming visits.</p>
        </div>
        <Button asChild size="lg">
          <Link href="/dashboard/book">
            <PlusCircle className="mr-2 h-5 w-5" />
            Book New Appointment
          </Link>
        </Button>
      </div>

      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold font-headline mb-4">Upcoming</h2>
          {upcomingAppointments.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingAppointments.map((appt) => (
                <Card key={appt.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                       <CardTitle className="font-headline text-xl">{appt.service}</CardTitle>
                       <Badge variant={appt.status === 'confirmed' ? 'default' : 'secondary'} className={appt.status === 'confirmed' ? 'bg-green-500/20 text-green-700 border-green-500/30' : ''}>
                        {appt.status}
                       </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2 pt-2">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={appt.pet.avatarUrl} alt={appt.pet.name} />
                            <AvatarFallback>{appt.pet.name[0]}</AvatarFallback>
                        </Avatar>
                        <span>For {appt.pet.name} ({appt.pet.breed})</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                     <div className="flex items-center text-sm">
                        <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{format(appt.dateTime, 'EEEE, MMMM d, yyyy')}</span>
                    </div>
                     <div className="flex items-center text-sm">
                        <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>{format(appt.dateTime, 'p')}</span>
                    </div>
                     <div className="flex items-center text-sm">
                        <Stethoscope className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span>With {appt.vet.name}</span>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">You have no upcoming appointments.</p>
            </div>
          )}
        </div>

        <div>
           <h2 className="text-2xl font-semibold font-headline mb-4">History</h2>
          {pastAppointments.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastAppointments.map((appt) => (
                <Card key={appt.id} className="opacity-70">
                  <CardHeader>
                     <div className="flex items-center justify-between">
                       <CardTitle className="font-headline text-xl">{appt.service}</CardTitle>
                        <Badge variant="outline">{appt.status}</Badge>
                    </div>
                    <CardDescription>For {appt.pet.name}</CardDescription>
                  </CardHeader>
                   <CardContent className="space-y-2 text-sm text-muted-foreground">
                     <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>{format(appt.dateTime, 'MMMM d, yyyy')}</span>
                    </div>
                     <div className="flex items-center">
                        <Stethoscope className="mr-2 h-4 w-4" />
                        <span>With {appt.vet.name}</span>
                    </div>
                  </CardContent>
                   <CardFooter>
                    <Button variant="ghost" className="w-full">
                      View Summary
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
             <div className="text-center py-12 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">No appointment history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
