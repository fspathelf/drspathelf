import { describe, expect, it } from "vitest";
import { contactSchema, createContactMailto } from "./contact";

const valid = { name: "Anna Muster", company: "Muster & Partner", position: "Gründerin", email: "anna@example.com", message: "Bitte um ein Erstgespräch.\nVielen Dank!" };
describe("Kontaktanfragen", () => {
  it("übergibt die Anfrage an kontakt@drspathelf.de mit allen Feldern und sicherer Kodierung", () => {
    const url = createContactMailto(valid);
    expect(url.split("?")[0]).toBe("mailto:kontakt@drspathelf.de");
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("subject")).toBe("Kooperationsanfrage: Muster & Partner");
    expect(params.get("body")).toBe("Name: Anna Muster\nUnternehmen: Muster & Partner\nPosition: Gründerin\nE-Mail: anna@example.com\n\nBitte um ein Erstgespräch.\nVielen Dank!");
    expect(url).toContain("Muster%20%26%20Partner");
  });
  it("lehnt fehlende Felder und ungültige E-Mail-Adressen ab", () => {
    for (const field of Object.keys(valid)) expect(contactSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "keine-email" }).success).toBe(false);
  });
  it("begrenzt Eingaben vor der E-Mail-Übergabe", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(1000) }).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(1001) }).success).toBe(false);
    for (const field of ["name", "company", "position"]) expect(contactSchema.safeParse({ ...valid, [field]: "a".repeat(101) }).success).toBe(false);
  });
  it("verhindert eingeschleuste E-Mail-Header", () => {
    expect(() => createContactMailto({ ...valid, company: "Firma\r\nBcc: hidden@example.com" })).toThrow();
  });
});