import { useState } from "react";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z.string().min(8, "Ingresa un número de teléfono válido"),
  toolType: z.string().min(1, "Selecciona un tipo de herramienta"),
  brand: z.string().min(2, "Ingresa la marca y modelo"),
  description: z.string().min(10, "Describe el problema (mínimo 10 caracteres)"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export function useContactSubmit() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const submit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Form submitted:", data);
    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset success state after a while
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return { submit, isSubmitting, isSuccess };
}
