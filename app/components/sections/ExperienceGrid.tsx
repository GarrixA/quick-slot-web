import Image from 'next/image';

interface ExperienceCard {
  title: string;
  image: string;
  span?: string;
}

const experiences: ExperienceCard[] = [
  {
    title: 'Rooms',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    span: 'row-span-2'
  },
  {
    title: 'Dining',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  },
  {
    title: 'Conferences & Meetings',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
  },
  {
    title: 'Service & Facilities',
    image: 'https://images.unsplash.com/photo-1565374765476-69e5e29f3b5c?w=800&q=80',
  },
  {
    title: 'Wedding Package',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  }
];

export default function ExperienceGrid() {
  return (
    <section id="experiences" className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
        {experiences.map((experience, index) => (
          <div
            key={experience.title}
            className={`${
              index === 0 ? 'md:row-span-2' : ''
            } relative rounded-3xl overflow-hidden group cursor-pointer`}
          >
            <Image
              src={experience.image}
              alt={experience.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <h3 className={`absolute ${
              index === 0 ? 'bottom-8 left-8 text-3xl' : 'bottom-6 left-6 text-2xl'
            } text-white font-bold`}>
              {experience.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}