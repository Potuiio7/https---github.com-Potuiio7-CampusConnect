'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating announcement message drafts for school administrators.
 *
 * - generateAnnouncement - A function that generates announcement message drafts.
 * - GenerateAnnouncementInput - The input type for the generateAnnouncement function.
 * - GenerateAnnouncementOutput - The return type for the generateAnnouncement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAnnouncementInputSchema = z.object({
  topic: z.string().describe('The topic of the announcement.'),
  details: z.string().describe('Additional details or context for the announcement.'),
  targetAudience: z
    .enum(['parents', 'students', 'all'])
    .describe('The target audience for the announcement.'),
  tone: z
    .enum(['formal', 'informal', 'friendly'])
    .describe('The desired tone of the announcement.'),
});
export type GenerateAnnouncementInput = z.infer<typeof GenerateAnnouncementInputSchema>;

const GenerateAnnouncementOutputSchema = z.object({
  messageDraft: z.string().describe('The generated message draft for the announcement.'),
});
export type GenerateAnnouncementOutput = z.infer<typeof GenerateAnnouncementOutputSchema>;

export async function generateAnnouncement(input: GenerateAnnouncementInput): Promise<GenerateAnnouncementOutput> {
  return generateAnnouncementFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAnnouncementPrompt',
  input: {schema: GenerateAnnouncementInputSchema},
  output: {schema: GenerateAnnouncementOutputSchema},
  prompt: `You are a school communication assistant. Your task is to generate a message draft for a school announcement based on the provided information.

  Topic: {{{topic}}}
  Details: {{{details}}}
  Target Audience: {{{targetAudience}}}
  Tone: {{{tone}}}

  Please generate a concise and engaging message draft suitable for the specified target audience and tone.
  `,
});

const generateAnnouncementFlow = ai.defineFlow(
  {
    name: 'generateAnnouncementFlow',
    inputSchema: GenerateAnnouncementInputSchema,
    outputSchema: GenerateAnnouncementOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
