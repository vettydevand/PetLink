'use client';

import React, { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, ChevronLeft, ChevronRight, Loader2, Sparkles } from 'lucide-react';
import { pets, users } from '@/lib/data';
import type { Pet } from '@/lib/types';
import { cn } from '@/lib/utils';
import { summarizeAppointment } from '@/ai/flows/appointment-summarization';
import { useToast } from "@/hooks/use-toast"

const services = ['Annual Check-up', 'Vaccination', 'Dental Cleaning', 'Grooming', 'Emergency'];
const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function BookAppointmentPage() {
  const [step, setStep] = useState(1);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [isSummarizing, startSummaryTransition] = useTransition();
  const { toast } = useToast();


  const handleSummary = async () => {
    if (!notes) {
      toast({
        title: "No notes provided",
        description: "Please enter some notes about the appointment reason.",
        variant: "destructive",
      });
      return;
    }
    startSummaryTransition(async () => {
      try {
        const result = await summarizeAppointment({ notes });
        setSummary(result.summary);
      } catch (error) {
        console.error("Error summarizing appointment:", error);
        toast({
          title: "AI Summarization Failed",
          description: "Could not generate summary. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const steps = [
    {
      title: "Select Your Pet",
      description: "Which of your pets needs an appointment?",
      content: (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {pets.map(pet => (
            <div
              key={pet.id}
              onClick={() => setSelectedPet(pet)}
              className={cn(
                'cursor-pointer rounded-lg border-2 p-4 text-center transition-all',
                selectedPet?.id === pet.id ? 'border-primary bg-primary/10' : 'hover:border-primary/50'
              )}
            >
              <img src={pet.avatarUrl} alt={pet.name} className="w-24 h-24 rounded-full mx-auto mb-2" />
              <p className="font-semibold">{pet.name}</p>
              <p className="text-sm text-muted-foreground">{pet.breed}</p>
            </div>
          ))}
        </div>
      ),
      isNextDisabled: !selectedPet
    },
    {
      title: "Choose a Service",
      description: "What is the reason for your visit?",
      content: (
        <Select onValueChange={setSelectedService} defaultValue={selectedService}>
          <SelectTrigger><SelectValue placeholder="Select a service..." /></SelectTrigger>
          <SelectContent>
            {services.map(service => <SelectItem key={service} value={service}>{service}</SelectItem>)}
          </SelectContent>
        </Select>
      ),
      isNextDisabled: !selectedService
    },
    {
      title: "Pick a Date & Time",
      description: "Select an available day and time slot.",
      content: (
        <div className="grid md:grid-cols-2 gap-8">
          <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border justify-center" />
          <div className="grid grid-cols-2 gap-2 self-start">
            {timeSlots.map(time => (
              <Button key={time} variant={selectedTime === time ? 'default' : 'outline'} onClick={() => setSelectedTime(time)}>{time}</Button>
            ))}
          </div>
        </div>
      ),
      isNextDisabled: !selectedDate || !selectedTime
    },
    {
      title: "Add Details & Confirm",
      description: "Provide any additional notes for the vet.",
      content: (
         <div className="space-y-4">
            <Textarea
            placeholder="Describe your pet's symptoms or the reason for the visit..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
            />
            <Button onClick={handleSummary} disabled={isSummarizing || !notes} className="w-full sm:w-auto">
            {isSummarizing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Get AI Summary
            </Button>
            {summary && (
            <Alert className="bg-green-50 border-green-200 text-green-900">
                <Sparkles className="h-4 w-4 !text-green-600" />
                <AlertTitle className="font-semibold">AI Summary</AlertTitle>
                <AlertDescription>{summary}</AlertDescription>
            </Alert>
            )}
        </div>
      ),
      isNextDisabled: !notes
    },
    {
        title: "Appointment Requested!",
        description: "Your request has been sent. You will be notified once it's confirmed.",
        content: (
            <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4"/>
                <p className="text-lg">Thank you, {selectedPet?.ownerId === 'user-1' ? 'Alex' : 'Jane'}!</p>
                <p className="text-muted-foreground">We've scheduled a {selectedService} for {selectedPet?.name}.</p>
            </div>
        )
    }
  ];

  const currentStep = steps[step - 1];

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{currentStep.title}</CardTitle>
          <CardDescription>{currentStep.description}</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[250px]">
          {currentStep.content}
        </CardContent>
        <CardFooter className="flex justify-between">
          {step > 1 && step < steps.length && <Button variant="outline" onClick={prevStep}><ChevronLeft className="mr-2 h-4 w-4" /> Back</Button>}
          {step < steps.length -1 && <Button onClick={nextStep} disabled={currentStep.isNextDisabled}>Next <ChevronRight className="ml-2 h-4 w-4" /></Button>}
          {step === steps.length - 1 && <Button onClick={nextStep} disabled={currentStep.isNextDisabled}>Confirm Appointment</Button>}
          {step === steps.length && <Button asChild><a href="/dashboard">Back to Dashboard</a></Button>}
        </CardFooter>
      </Card>
    </div>
  );
}
