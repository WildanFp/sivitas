"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import * as v from "valibot";
import { Button } from "@/components/ui/button";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

const contactSchema = v.object({
  name: v.pipe(v.string(), v.minLength(2, "Name is required")),
  subject: v.pipe(v.string(), v.nonEmpty("Please select a subject")),
  priority: v.picklist(["low", "medium", "high"]),
  message: v.pipe(v.string(), v.minLength(10, "Message must be at least 10 characters")),
});

type ContactFormValues = v.InferOutput<typeof contactSchema>;

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: valibotResolver(contactSchema),
    defaultValues: {
      name: "",
      subject: "",
      priority: "medium",
      message: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    toast.success("Support ticket created!");
    console.log(values);
  }

  return (
    <Card className="w-full rounded-2xl border-slate-100 shadow-md shadow-indigo-100/20 overflow-hidden">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-xl font-black text-slate-800 tracking-tight">
          Contact Support
        </CardTitle>
        <CardDescription className="text-sm font-medium text-slate-400">
          Need help? Send us a message and we&apos;ll get back to you.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Your Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Jane Smith"
                      className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Subject
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-xl border-slate-100">
                      <SelectItem value="technical">Technical Issue</SelectItem>
                      <SelectItem value="billing">
                        Billing & Payments
                      </SelectItem>
                      <SelectItem value="course">Course Content</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem className="space-y-3 p-4 rounded-xl border border-slate-50 bg-slate-50/50">
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">
                    Priority
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-6"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem
                            value="low"
                            className="border-slate-300 text-indigo-600 focus-visible:ring-indigo-600/20"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-medium text-slate-600 cursor-pointer">
                          Low
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem
                            value="medium"
                            className="border-slate-300 text-indigo-600 focus-visible:ring-indigo-600/20"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-medium text-slate-600 cursor-pointer">
                          Medium
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem
                            value="high"
                            className="border-slate-300 text-indigo-600 focus-visible:ring-indigo-600/20"
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-medium text-slate-600 cursor-pointer">
                          High
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your issue in detail..."
                      className="min-h-[120px] rounded-xl border-slate-100 focus-visible:ring-indigo-600/20"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 shadow-md shadow-indigo-100 transition-all uppercase tracking-widest"
            >
              Submit Ticket
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
