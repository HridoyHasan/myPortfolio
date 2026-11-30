"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";

const projects = [
  {
    name: "Portfolio Website",
    year: "2024",
    builtWith: ["Next.js", "Tailwind CSS", "TypeScript"],
    image: "/project1.png",
    link: "https://my-portfolio-p5xk.vercel.app/#home",
  },
  {
    name: "Employee Management",
    year: "2024",
    builtWith: ["ASP.net", "PostgreSQL"],
    image: "/project.jpg",
    link: "https://github.com/HridoyHasan/Employee-Database",
  },
  // {
  //   name: "Portfolio Website",
  //   year: "2024",
  //   builtWith: ["Next.js", "Tailwind CSS", "TypeScript"],
  //   image: "/project2.png",
  //   link: "https://yourportfolio.com",
  // },
  // {
  //   name: "E-commerce Platform",
  //   year: "2023",
  //   builtWith: ["React", "Node.js", "MongoDB"],
  //   image: "/project.jpg",
  //   link: "https://ecommerce.com",
  // },
  // {
  //   name: "Portfolio Website",
  //   year: "2024",
  //   builtWith: ["Next.js", "Tailwind CSS", "TypeScript"],
  //   image: "/project.jpg",
  //   link: "https://yourportfolio.com",
  // },
  // {
  //   name: "E-commerce Platform",
  //   year: "2023",
  //   builtWith: ["React", "Node.js", "MongoDB"],
  //   image: "/project.jpg",
  //   link: "https://ecommerce.com",
  // },
  // Add more projects as needed
];

const ProjectSection = () => (
  <div className="mx-auto max-w-6xl px-4 sm:px-6">
    <h2 className="text-3xl sm:text-4xl font-bold text-center text-black mb-10">
      Projects
    </h2>
    <Swiper
      modules={[Autoplay, Navigation]}
      navigation
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      spaceBetween={16}
      slidesPerView={1}
      className="projects-swiper w-full"
      breakpoints={{
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
      }}
    >
      {projects.map((project) => (
        <SwiperSlide key={project.name} className="relative">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-64 sm:h-80 object-cover rounded-lg shadow-lg"
          />
          <div className="absolute inset-0 rounded-lg bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-12">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              {project.name}
            </h3>
            <p className="text-gray-300 mb-2">Year: {project.year}</p>
            <p className="text-gray-300 mb-4">
              Built with: {project.builtWith.join(", ")}
            </p>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-white text-white rounded hover:bg-white hover:text-black transition"
            >
              View Project
            </a>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default ProjectSection;
