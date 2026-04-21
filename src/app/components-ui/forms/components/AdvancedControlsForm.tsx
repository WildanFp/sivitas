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
  FormDescription,
} from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

const advancedSchema = v.object({
  deadline: v.date(),
  difficulty: v.pipe(v.array(v.number()), v.minLength(1)),
});

type AdvancedFormValues = v.InferOutput<typeof advancedSchema>;

export function AdvancedControlsForm() {
  const form = useForm<AdvancedFormValues>({
    resolver: valibotResolver(advancedSchema),
    defaultValues: {
      deadline: new Date(),
      difficulty: [50],
    },
  });

  function onSubmit(values: AdvancedFormValues) {
    toast.success("Advanced settings saved!");
    console.log(values);
  }

  return (
    <Card className="w-full rounded-2xl border-slate-100 shadow-md shadow-indigo-100/20 overflow-hidden">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-xl font-black text-slate-800 tracking-tight">
          Advanced Controls
        </CardTitle>
        <CardDescription className="text-sm font-medium text-slate-400">
          Experience advanced input types and custom controls.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="deadline"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Project Deadline
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-4 text-left font-medium rounded-xl border-slate-100 h-11",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 text-indigo-600 opacity-80" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date() || date < new Date("1900-01-01")
                        }
                        className="rounded-2xl"
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormDescription className="text-[10px] font-medium text-slate-400">
                    The due date for your assigned learning modules.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="difficulty"
              render={({ field }) => (
                <FormItem className="p-6 rounded-2xl border border-slate-50 bg-indigo-50/30">
                  <FormLabel className="text-xs font-bold text-indigo-700 uppercase tracking-widest block mb-4">
                    Learning Intensity ({field.value[0]}%)
                  </FormLabel>
                  <FormControl>
                    <Slider
                      min={0}
                      max={100}
                      step={1}
                      defaultValue={field.value}
                      onValueChange={field.onChange}
                      className="py-4"
                    />
                  </FormControl>
                  <FormDescription className="text-[10px] font-medium text-indigo-600/60 mt-2">
                    Adjust how challenging you want your curriculum to be.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 shadow-md shadow-indigo-100 transition-all uppercase tracking-widest"
            >
              Apply Configuration
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
