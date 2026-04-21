"use client";

import * as React from "react";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Clock } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const activitySchema = v.object({
  title: v.pipe(v.string(), v.minLength(3, "Judul minimal 3 karakter")),
  time: v.pipe(
    v.string(),
    v.regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Format waktu harus HH:MM"),
  ),
});

type ActivityFormValues = v.InferOutput<typeof activitySchema>;

interface CreateActivityModalProps {
  selectedDate: number;
}

export function CreateActivityModal({
  selectedDate,
}: CreateActivityModalProps) {
  const [open, setOpen] = React.useState(false);

  const form = useForm<ActivityFormValues>({
    resolver: valibotResolver(activitySchema),
    defaultValues: {
      title: "",
      time: "09:00",
    },
  });

  const hours = Array.from({ length: 24 }, (_, i) =>
    i.toString().padStart(2, "0"),
  );
  const minutes = Array.from({ length: 12 }, (_, i) =>
    (i * 5).toString().padStart(2, "0"),
  );

  function onSubmit(values: ActivityFormValues) {
    toast.success(
      `Aktivitas "${values.title}" berhasil dibuat untuk ${selectedDate} Maret pukul ${values.time}!`,
    );
    console.log(values);
    setOpen(false);
    form.reset();
  }

  const handleTimeChange = (type: "hour" | "minute", value: string) => {
    const currentTime = form.getValues("time");
    const [h, m] = currentTime.split(":");
    if (type === "hour") {
      form.setValue("time", `${value}:${m}`);
    } else {
      form.setValue("time", `${h}:${value}`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-indigo-600 hover:bg-indigo-50 rounded-lg"
        >
          <Plus size={14} />
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-md p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
            Buat Aktivitas Baru
          </DialogTitle>
          <DialogDescription className="text-sm font-medium text-slate-400">
            Tambah jadwal baru untuk tanggal {selectedDate} Maret.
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
                      Judul Aktivitas
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Sesi Belajar Mandiri"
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
                name="time"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                      Pilih Waktu
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between rounded-xl border-slate-100 font-medium text-slate-700",
                              !field.value && "text-slate-400",
                            )}
                          >
                            {field.value || "Pilih waktu"}
                            <Clock className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl"
                        align="start"
                      >
                        <div className="flex h-64 overflow-hidden">
                          <ScrollArea className="w-24 border-r border-slate-50">
                            <div className="p-2 space-y-1">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2 pt-1">
                                Jam
                              </p>
                              {hours.map((h) => (
                                <Button
                                  key={h}
                                  variant="ghost"
                                  className={cn(
                                    "w-full rounded-lg text-xs font-bold h-8",
                                    field.value.split(":")[0] === h
                                      ? "bg-indigo-50 text-indigo-600"
                                      : "text-slate-600",
                                  )}
                                  onClick={() => handleTimeChange("hour", h)}
                                >
                                  {h}
                                </Button>
                              ))}
                            </div>
                          </ScrollArea>
                          <ScrollArea className="w-24">
                            <div className="p-2 space-y-1">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2 pt-1">
                                Menit
                              </p>
                              {minutes.map((m) => (
                                <Button
                                  key={m}
                                  variant="ghost"
                                  className={cn(
                                    "w-full rounded-lg text-xs font-bold h-8",
                                    field.value.split(":")[1] === m
                                      ? "bg-indigo-50 text-indigo-600"
                                      : "text-slate-600",
                                  )}
                                  onClick={() => handleTimeChange("minute", m)}
                                >
                                  {m}
                                </Button>
                              ))}
                            </div>
                          </ScrollArea>
                        </div>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className="pt-4 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border-slate-100 font-bold text-xs h-10 px-6"
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-8 transition-all"
                >
                  Simpan Aktivitas
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
