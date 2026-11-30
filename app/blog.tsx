"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const blogs = [
  {
    id: 1,
    title: "CI/CD",
    summary: "Continuous Integration (CI) and Continuous Delivery/Deployment (CD) are software development practices that aim to improve the speed, quality, and reliability of software releases.",
    image: "/blog1.jpg",
    link: "https://medium.com/@hridoyhasan14/ci-cd-fe907c7ec6b7",
  },
  {
    id: 2,
    title: "Stray Dogs: Do they matter?",
    summary: "Dogs are one of the first animals that are being domesticated by our ancestors for thousands of years. They have been identified as a loyal and useful animal that stayed with human society for ages.",
    image: "/blog2.jpg",
    link: "https://medium.com/@hridoyhasan14/stray-dogs-do-they-matter-9b0e844b94fd",
  },
  {
    id: 3,
    title: "Understanding Software Development to Step Up in SQA",
    summary: "My First ASP.NET Core Journey",
    image: "/blog3.webp",
    link: "https://medium.com/@hridoyhasan14/understanding-software-development-to-step-up-in-sqa-my-first-asp-net-core-journey-9663443f53df",
  },
];

type Blog = (typeof blogs)[number];

const BlogItem = ({ title, summary, image, link }: Blog) => (
  <article className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8 my-10 first:mt-0 last:mb-0">
    <div className="w-full md:w-1/2">
      <Image
        src={image}
        alt={title}
        width={800}
        height={400}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="w-full h-auto max-h-80 rounded-md shadow-lg object-cover"
      />
    </div>
    <div className="w-full md:w-1/2">
      <h3 className="text-2xl sm:text-3xl font-bold mb-4">{title}</h3>
      <p className="text-gray-400 mb-4">{summary}</p>
      <Link
        href={link}
        className="text-green-400 underline hover:text-green-600"
        target="_blank"
        rel="noopener noreferrer"
      >
        Read the full blog →
      </Link>
    </div>
  </article>
);

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10">Blogs</h2>
      {blogs.map((blog) => (
        <BlogItem key={blog.id} {...blog} />
      ))}
    </div>
  );
}
