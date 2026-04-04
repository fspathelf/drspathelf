import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const scheduleData = [
  {
    className: "Ashtanga Flow",
    instructor: "Sarah Mitchell",
    time: "6:00 AM - 7:30 AM",
    days: "Mon, Wed, Fri",
  },
  {
    className: "Hatha Basics",
    instructor: "David Chen",
    time: "9:00 AM - 10:00 AM",
    days: "Tue, Thu",
  },
  {
    className: "Vinyasa Power",
    instructor: "Emma Wilson",
    time: "5:30 PM - 7:00 PM",
    days: "Mon, Wed, Fri",
  },
  {
    className: "Prenatal Yoga",
    instructor: "Sarah Mitchell",
    time: "10:30 AM - 11:30 AM",
    days: "Tue, Thu, Sat",
  },
];

const ScheduleSection = () => {
  return (
    <section id="schedule" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Schedule</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">Reserve Your Spot</h2>
        </div>

        <div className="bg-background rounded-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="hidden md:grid grid-cols-4 gap-4 px-6 py-4 bg-cream-dark/50 border-b border-border">
            <span className="font-sans text-sm font-semibold text-foreground">Class</span>
            <span className="font-sans text-sm font-semibold text-foreground">Instructor</span>
            <span className="font-sans text-sm font-semibold text-foreground">Time</span>
            <span className="font-sans text-sm font-semibold text-foreground">Days</span>
          </div>

          {/* Rows */}
          {scheduleData.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 px-6 py-5 border-b border-border last:border-b-0 hover:bg-cream-dark/30 transition-colors"
            >
              <div>
                <span className="md:hidden font-sans text-xs text-muted-foreground">Class: </span>
                <span className="font-serif text-base font-medium text-foreground">{item.className}</span>
              </div>
              <div>
                <span className="md:hidden font-sans text-xs text-muted-foreground">Instructor: </span>
                <span className="font-sans text-sm text-muted-foreground">{item.instructor}</span>
              </div>
              <div>
                <span className="md:hidden font-sans text-xs text-muted-foreground">Time: </span>
                <span className="font-sans text-sm text-muted-foreground">{item.time}</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="md:hidden font-sans text-xs text-muted-foreground">Days: </span>
                  <span className="font-sans text-sm text-muted-foreground">{item.days}</span>
                </div>
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full font-sans text-xs px-4">
                  <Calendar className="h-3.5 w-3.5 mr-1" /> Book
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
