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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { Camera } from "lucide-react";

const profileSchema = v.object({
  username: v.pipe(v.string(), v.minLength(2, "Username must be at least 2 characters")),
  bio: v.pipe(v.string(), v.maxLength(160, "Bio must be at most 160 characters")),
  email: v.pipe(v.string(), v.email()),
  publicProfile: v.boolean(),
  notifications: v.boolean(),
});

type ProfileFormValues = v.InferOutput<typeof profileSchema>;

export function ProfileSettingsForm() {
  const form = useForm<ProfileFormValues>({
    resolver: valibotResolver(profileSchema),
    defaultValues: {
      username: "johndoe",
      bio: "Learning something new every day.",
      email: "john@example.com",
      publicProfile: true,
      notifications: true,
    },
  });

  function onSubmit(values: ProfileFormValues) {
    toast.success("Profile updated!");
    console.log(values);
  }

  return (
    <Card className="w-full rounded-2xl border-slate-100 shadow-md shadow-indigo-100/20 overflow-hidden">
      <CardHeader className="p-6 pb-2">
        <CardTitle className="text-xl font-black text-slate-800 tracking-tight">
          Profile Settings
        </CardTitle>
        <CardDescription className="text-sm font-medium text-slate-400">
          Manage your public profile and account preferences.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-4">
        <div className="flex items-center gap-6 mb-8 p-5 rounded-2xl border border-slate-50 bg-slate-50/30">
          <div className="relative group">
            <Avatar className="w-20 h-20 border-2 border-white shadow-sm ring-1 ring-slate-100">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="font-bold text-indigo-600 bg-indigo-50">
                JD
              </AvatarFallback>
            </Avatar>
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <Camera className="text-white w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Profile Picture
            </h3>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase tracking-widest">
              PNG, JPG or GIF. Max 2MB.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2 h-8 rounded-lg border-slate-200 text-xs font-bold text-slate-600 hover:bg-white hover:text-indigo-600 transition-all"
            >
              Change Image
            </Button>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Username
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="johndoe"
                      className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-[10px] font-medium text-slate-400">
                    Your unique identifier on the platform.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Bio
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us a bit about yourself"
                      className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                Privacy & Notifications
              </h3>
              <FormField
                control={form.control}
                name="publicProfile"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-xl border border-slate-100 bg-slate-50/20 p-4 shadow-sm">
                    <div className="space-y-0.5">
                      <FormLabel className="text-sm font-bold text-slate-800">
                        Public Profile
                      </FormLabel>
                      <FormDescription className="text-xs font-medium text-slate-400">
                        Make your profile visible to other students.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-indigo-600"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notifications"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-xl border border-slate-100 bg-slate-50/20 p-4 shadow-sm">
                    <div className="space-y-0.5">
                      <FormLabel className="text-sm font-bold text-slate-800">
                        Push Notifications
                      </FormLabel>
                      <FormDescription className="text-xs font-medium text-slate-400">
                        Receive updates about your courses.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="data-[state=checked]:bg-indigo-600"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                type="button"
                className="h-10 rounded-xl border-slate-100 font-bold text-xs text-slate-600 px-6"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-8 shadow-md shadow-indigo-100 transition-all uppercase tracking-widest"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
