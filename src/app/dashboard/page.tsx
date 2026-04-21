"use client";

import * as React from "react";
import { StatsCards } from "@/features/dashboard/components/StatsCards";
import { StudyOverview } from "@/features/dashboard/components/StudyOverview";
import { WeeklyCalendar } from "@/features/dashboard/components/WeeklyCalendar";
import { EnrolledCourses } from "@/features/dashboard/components/EnrolledCourses";
import { ClassSchedule } from "@/features/dashboard/components/ClassSchedule";
import { RecentAssignments } from "@/features/dashboard/components/RecentAssignments";

export default function StudentDashboard() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Top Stats Section */}
        <StatsCards />

        {/* Middle Section: Overview & Calendar */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 min-h-[450px]">
            <StudyOverview />
          </div>
          <div className="min-h-[450px]">
            <WeeklyCalendar />
          </div>
        </section>

        {/* Bottom Section: Courses, Schedule, Assignments */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8">
          <div className="min-h-[450px]">
            <EnrolledCourses />
          </div>
          <div className="min-h-[450px]">
            <ClassSchedule />
          </div>
          <div className="min-h-[450px]">
            <RecentAssignments />
          </div>
        </section>
      </div>
    </div>
  );
}
