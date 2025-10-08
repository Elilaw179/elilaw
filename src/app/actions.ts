'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export async function sendContactMessage(data: { name: string; email: string; message: string }) {
  const validatedFields = contactSchema.safeParse(data);

  if (!validatedFields.success) {
    // This is a simplified error handling.
    // In a real app, you might want to return detailed error messages.
    throw new Error("Validation failed. Please check your input.");
  }

  // Here you would implement email sending, e.g., using a transactional email service.
  // For demonstration purposes, we'll log to the console and simulate a delay.
  console.log('New contact message received:');
  console.log('Name:', validatedFields.data.name);
  console.log('Email:', validatedFields.data.email);
  console.log('Message:', validatedFields.data.message);
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true, message: 'Your message has been sent successfully!' };
}
