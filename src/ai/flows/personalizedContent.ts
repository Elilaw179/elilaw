// This is a mock function. In a real application, this would interact with a Genkit flow.
export async function getAIResponse(message: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate AI thinking

  const lowerCaseMessage = message.toLowerCase();

  if (lowerCaseMessage.includes('project')) {
    return "Elisha has worked on several projects, including a full-stack e-commerce platform and a real-time chat application. You can find more details in the 'Projects' section.";
  }
  if (lowerCaseMessage.includes('skill') || lowerCaseMessage.includes('tech')) {
    return "Elisha is skilled in technologies like React, Next.js, Node.js, TypeScript, and various databases. Check out the 'Skills' section for a detailed list.";
  }
  if (lowerCaseMessage.includes('experience')) {
    return "Elisha is a dedicated Software Engineer with a passion for building efficient and scalable web applications. The 'About Me' section provides more insight into his background.";
  }
  if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
    return "Hello! I'm Elisha's personal AI assistant. How can I help you learn more about his work and experience?";
  }

  return "That's a great question! While I'm still learning, you can find detailed information about Elisha's work throughout this portfolio. For specific inquiries, feel free to use the contact form.";
}
