"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, CheckCheck } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="my-12">
      <div className="mx-auto sm:px-6 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <ContactInfo />

          <ContactForm />
        </div>
      </div>
    </div>
  );
}

const services = [
  "Discover local hangouts and hidden spots",
  "Create and join community events",
  "Connect with people nearby",
  "Get personalized place recommendations",
  "Safe and moderated interactions",
];

function ContactInfo() {
  return (
    <div className="px-4 py-4 md:px-8 md:py-16">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-wider text-landing-text/50 mb-2">
          CONTACT
        </p>

        <h1 className="text-2xl font-bold text-landing-text mb-4 md:text-3xl">
          Get in Touch
        </h1>

        <p className="text-sm text-landing-text/70 md:text-base">
          Have questions, feedback, or want to collaborate? We&apos;re always
          open to hearing from you and helping you make the most of your
          experience on chuoms.
        </p>
      </div>

      <div className="mb-10">
        <ul className="space-y-3">
          {services.map((service, index) => (
            <li key={index} className="flex items-center gap-3">
              <CheckCheck className="h-5 w-5 text-landing-gold" />
              <span className="text-sm text-landing-text/80">{service}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="text-sm text-landing-text/70 mb-6">
          Whether you&apos;re exploring new places, organizing hangouts, or
          looking to connect with others in your area, our team is here to
          support you.
        </p>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-landing-text/70" />
            <span className="text-sm text-landing-text/80">
              +254 72 487 8399
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-landing-text/70" />
            <span className="text-sm text-landing-text/80">
              hello@chuoms.com
            </span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-landing-text/70" />
            <span className="text-sm text-landing-text/80">Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  email: z.email("Please enter a valid email address"),
  message: z.string().min(1, "Message is required"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

function ContactForm() {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    console.log("Form submission data:", data);
    // TODO: Implement actual form submission logic
    alert("Form submitted successfully! Check console for data.");
  };

  return (
    <div className=" px-4 py-4 md:py-16 md:px-8 my-auto ">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-subtitle-m text-dark-90 dark:text-white-90">
                    First Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John"
                      className="border-gray-20"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-600 text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-subtitle-m text-dark-90 dark:text-white-90">
                    Last Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Doe"
                      className="border-gray-20"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-600 text-xs" />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-subtitle-m text-dark-90 dark:text-white-90">
                  Email*
                </FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="johndoe@example.com"
                    className="border-gray-20"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-600 text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-subtitle-m text-dark-90 dark:text-white-90">
                  Message*
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Talk to us..."
                    rows={5}
                    className="border-gray-20 resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-red-600 text-xs" />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
