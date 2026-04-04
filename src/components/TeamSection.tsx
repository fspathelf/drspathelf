import { Button } from "@/components/ui/button";
import teacher1 from "@/assets/teacher-1.jpg";
import teacher2 from "@/assets/teacher-2.jpg";
import teacher3 from "@/assets/teacher-3.jpg";

const teachers = [
  {
    image: teacher1,
    name: "Sarah Mitchell",
    role: "Lead Yoga Instructor",
    experience: "12+ Years Experience",
    description: "Specializing in Ashtanga and Vinyasa, Sarah brings a dynamic and nurturing approach to every class.",
  },
  {
    image: teacher2,
    name: "David Chen",
    role: "Hatha & Meditation Guide",
    experience: "8+ Years Experience",
    description: "David's calm presence and deep knowledge of meditation make his classes truly transformative.",
  },
  {
    image: teacher3,
    name: "Emma Wilson",
    role: "Vinyasa & Prenatal Specialist",
    experience: "10+ Years Experience",
    description: "Emma combines her expertise in Vinyasa flow with specialized prenatal yoga training.",
  },
];

const TeamSection = () => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Our Team</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">Meet Our Teachers</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <div key={teacher.name} className="text-center">
              <div className="rounded-2xl overflow-hidden mb-5">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-80 object-cover"
                  loading="lazy"
                  width={512}
                  height={640}
                />
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground">{teacher.name}</h3>
              <p className="font-sans text-sm text-primary font-medium mt-1">{teacher.role}</p>
              <p className="font-sans text-xs text-muted-foreground mt-1">{teacher.experience}</p>
              <p className="font-sans text-sm text-muted-foreground mt-3 leading-relaxed">{teacher.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-6 text-base font-sans">
            Meet the Team
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
