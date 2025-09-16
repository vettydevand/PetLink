'use server';

/**
 * @fileOverview Appointment summarization AI agent.
 *
 * - summarizeAppointment - A function that summarizes appointment notes.
 * - SummarizeAppointmentInput - The input type for the summarizeAppointment function.
 * - SummarizeAppointmentOutput - The return type for the summarizeAppointment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAppointmentInputSchema = z.object({
  notes: z
    .string()
    .describe("The client's notes or description of the pet's condition when booking an appointment."),
});
export type SummarizeAppointmentInput = z.infer<typeof SummarizeAppointmentInputSchema>;

const SummarizeAppointmentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the appointment notes.'),
});
export type SummarizeAppointmentOutput = z.infer<typeof SummarizeAppointmentOutputSchema>;

export async function summarizeAppointment(input: SummarizeAppointmentInput): Promise<SummarizeAppointmentOutput> {
  return summarizeAppointmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAppointmentPrompt',
  input: {schema: SummarizeAppointmentInputSchema},
  output: {schema: SummarizeAppointmentOutputSchema},
  prompt: `You are an expert veterinary assistant. Summarize the following appointment notes to help the veterinarian quickly understand the context of the appointment.\n\nAppointment Notes: {{{notes}}}`,
});

const summarizeAppointmentFlow = ai.defineFlow(
  {
    name: 'summarizeAppointmentFlow',
    inputSchema: SummarizeAppointmentInputSchema,
    outputSchema: SummarizeAppointmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
