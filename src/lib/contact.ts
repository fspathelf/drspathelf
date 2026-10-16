import { z } from "zod";

const noControls = /^[^\u0000-\u001f\u007f]*$/;
const shortText = (label: string) => z.string().trim().min(1, `${label} ist erforderlich.`).max(100, "Bitte höchstens 100 Zeichen eingeben.").regex(noControls, "Bitte keine Steuerzeichen verwenden.");

export const contactSchema = z.object({
  name: shortText("Name"),
  company: shortText("Unternehmen"),
  position: shortText("Position"),
  email: z.string().trim().max(255, "Bitte höchstens 255 Zeichen eingeben.").email("Bitte eine gültige E-Mail-Adresse eingeben.").regex(noControls, "Bitte keine Steuerzeichen verwenden."),
  message: z.string().trim().min(1, "Bitte eine Nachricht eingeben.").max(1000, "Bitte höchstens 1000 Zeichen eingeben.").regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/, "Bitte keine Steuerzeichen verwenden."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function createContactMailto(input: ContactInput): string {
  const values = contactSchema.parse(input);
  const subject = `Kooperationsanfrage: ${values.company}`;
  const body = `Name: ${values.name}\nUnternehmen: ${values.company}\nPosition: ${values.position}\nE-Mail: ${values.email}\n\n${values.message}`;
  return `mailto:kontakt@drspathelf.de?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}