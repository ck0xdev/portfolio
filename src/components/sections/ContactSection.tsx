import { ContactForm } from "@/components/ui/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="flex min-h-[100svh] flex-col justify-center border-t border-border bg-background pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      <div className="mx-auto flex w-[92%] flex-col sm:w-[85%]">
        <ContactForm />
      </div>
    </section>
  );
}
