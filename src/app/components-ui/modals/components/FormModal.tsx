"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import * as v from "valibot";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { PlusCircle } from "lucide-react";
import { toast } from "sonner";

const courseSchema = v.object({
  title: v.pipe(v.string(), v.minLength(5, "Title must be at least 5 characters")),
  description: v.pipe(v.string(), v.minLength(20, "Description must be at least 20 characters")),
});

type CourseFormValues = v.InferOutput<typeof courseSchema>;

export function FormModal() {
  const form = useForm<CourseFormValues>({
    resolver: valibotResolver(courseSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  function onSubmit(values: CourseFormValues) {
    toast.success("Course draft created successfully!");
    console.log(values);
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-indigo-100 transition-all gap-2 uppercase tracking-widest">
          <PlusCircle size={16} />
          Create Course
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-xl p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
            Create New Course
          </DialogTitle>
          <DialogDescription className="text-sm font-medium text-slate-400">
            Fill in the details below to start drafting your new curriculum.
          </DialogDescription>
        </DialogHeader>
        <div className="p-6 pt-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Course Title
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Advanced Machine Learning"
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
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell students what they will learn..."
                        className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="pt-4 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl border-slate-100 font-bold text-xs h-10 px-6"
                >
                  Save as Draft
                </Button>
                <Button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-8"
                >
                  Create Course
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
