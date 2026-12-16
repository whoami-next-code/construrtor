"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Typography } from "@/components/ui/Typography";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  projectType: z.string().min(1, "Selecciona un tipo de proyecto"),
  message: z.string().min(20, "El mensaje debe tener al menos 20 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const projectTypes = [
  { value: "", label: "Tipo de proyecto *" },
  { value: "residencial", label: "Residencial (vivienda unifamiliar, villa)" },
  { value: "interiorismo", label: "Diseño de interiores" },
  { value: "comercial", label: "Comercial (boutique, galería, hostelería)" },
  { value: "corporativo", label: "Espacios corporativos / oficinas" },
  { value: "remodelacion", label: "Remodelación / Renovación" },
  { value: "consultoria", label: "Consultoría arquitectónica" },
  { value: "otro", label: "Otro" },
];

const contactInfo = [
  {
    label: "Email",
    value: "hola@constructer.com",
    href: "mailto:hola@constructer.com",
    icon: "mail",
  },
  {
    label: "Teléfono",
    value: "+34 900 000 000",
    href: "tel:+34900000000",
    icon: "phone",
  },
  {
    label: "Estudio",
    value: "Calle Serrano 123, 28006 Madrid, España",
    href: "https://maps.google.com",
    icon: "location_on",
  },
];

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      // Static export: mailto fallback (swap for Formspree/Resend when backend is available)
      const subject = encodeURIComponent(`Consulta Constructer — ${data.projectType}`);
      const body = encodeURIComponent(
        `Nombre: ${data.name}\nEmail: ${data.email}\nTipo: ${data.projectType}\n\n${data.message}`
      );
      window.location.href = `mailto:hola@constructer.com?subject=${subject}&body=${body}`;

      await new Promise((resolve) => setTimeout(resolve, 400));
      setSubmitStatus("success");
      reset();
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Error desconocido. Inténtalo de nuevo."
      );
    }
  };

  return (
    <section
      id="contacto"
      className="py-section-sm lg:py-section-lg bg-surface border-t border-outline-variant"
      aria-labelledby="contact-title"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-page-margin-lg flex flex-col gap-gutter-2xl">
        {/* Header */}
        <div className="flex flex-col gap-gutter-md max-w-2xl">
          <Typography variant="label-sm" className="text-primary">
            07 / Contacto
          </Typography>
          <h2
            id="contact-title"
            className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance"
          >
            Iniciemos una conversación.
          </h2>
          <Typography variant="body-lg" className="text-on-surface-variant text-pretty">
            Cuéntanos tu visión. Diseñamos espacios que trascienden.
          </Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-gutter-lg" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <Input
                  {...register("name")}
                  label="Nombre completo *"
                  placeholder="Juan Pérez"
                  error={errors.name?.message}
                />
                <Input
                  {...register("email")}
                  type="email"
                  label="Email *"
                  placeholder="juan@ejemplo.com"
                  error={errors.email?.message}
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-label-sm text-on-surface-variant mb-gutter-xs">
                  Tipo de proyecto *
                </label>
                <select
                  id="projectType"
                  {...register("projectType")}
                  className={cn(
                    "w-full bg-surface-container border rounded-[2px] px-gutter-md py-gutter-sm text-on-surface transition-colors duration-[200ms] focus:border-primary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    errors.projectType ? "border-error" : "border-outline-variant"
                  )}
                  aria-invalid={errors.projectType ? "true" : "false"}
                >
                  {projectTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="mt-gutter-xs text-label-sm text-error" role="alert">
                    {errors.projectType.message}
                  </p>
                )}
              </div>

              <Textarea
                {...register("message")}
                label="Mensaje *"
                placeholder="Describe tu proyecto, ubicación, presupuesto orientativo, plazos..."
                rows={6}
                error={errors.message?.message}
              />

              <Button type="submit" variant="primary" size="lg" isLoading={submitStatus === "loading"} className="w-full sm:w-fit">
                <span className="font-label text-label-lg">
                  {submitStatus === "loading" ? "Enviando..." : "Solicitar consulta"}
                </span>
              </Button>

              {/* Status Messages */}
              <AnimatePresence mode="wait">
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-gutter-sm p-gutter-md bg-primary/10 border border-primary/30 rounded-[2px]"
                    role="status"
                  >
                    <span className="material-symbols-outlined text-primary" aria-hidden="true">
                      check_circle
                    </span>
                    <Typography variant="body-md" className="text-primary">
                      ¡Mensaje enviado correctamente! Te contactaremos en menos de 24 horas.
                    </Typography>
                  </motion.div>
                )}
                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-gutter-sm p-gutter-md bg-error/10 border border-error/30 rounded-[2px]"
                    role="alert"
                  >
                    <span className="material-symbols-outlined text-error" aria-hidden="true">
                      error
                    </span>
                    <Typography variant="body-md" className="text-error">
                      {errorMessage}
                    </Typography>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="font-body text-body-md text-on-surface-variant/50">
                Al enviar, aceptas nuestra{" "}
                <a href="#" className="underline hover:text-primary">Política de privacidad</a>
                {". "}
                No compartimos tus datos con terceros.
              </p>
            </form>
          </div>

          {/* Right: Contact Info */}
          <div className="lg:col-span-5">
            <div className="bg-surface-elevated border border-outline-variant rounded-[2px] p-gutter-xl h-full flex flex-col gap-gutter-xl">
              <div>
                <Typography variant="label-sm" className="text-primary uppercase mb-gutter-lg block">
                  Contacto directo
                </Typography>
                <div className="flex flex-col gap-gutter-lg">
                  {contactInfo.map((item, index) => (
                    <a
                      key={index}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-gutter-md group"
                    >
                      <span
                        className={cn(
                          "material-symbols-outlined text-title-lg flex-shrink-0 transition-colors duration-[200ms]",
                          "group-hover:text-primary"
                        )}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <Typography variant="label-sm" className="text-on-surface-variant uppercase">
                          {item.label}
                        </Typography>
                        <Typography variant="body-md" className="text-on-surface hover:text-primary transition-colors duration-[200ms]">
                          {item.value}
                        </Typography>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-gutter-lg border-t border-outline-variant">
                <Typography variant="label-sm" className="text-primary uppercase mb-gutter-lg block">
                  Horario
                </Typography>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex justify-between">
                    <Typography variant="body-md" className="text-on-surface-variant">
                      Lunes - Viernes
                    </Typography>
                    <Typography variant="body-md" className="text-on-surface">
                      9:00 - 19:00
                    </Typography>
                  </div>
                  <div className="flex justify-between">
                    <Typography variant="body-md" className="text-on-surface-variant">
                      Sábado
                    </Typography>
                    <Typography variant="body-md" className="text-on-surface">
                      10:00 - 14:00
                    </Typography>
                  </div>
                  <div className="flex justify-between">
                    <Typography variant="body-md" className="text-on-surface-variant">
                      Domingo
                    </Typography>
                    <Typography variant="body-md" className="text-on-surface">
                      Cerrado
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}