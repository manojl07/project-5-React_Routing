import React from "react";
import { courses } from "../data/courses";
import { Link } from "react-router-dom";

const Cources = () => {

  const limitWords =(text,limit =15) => {
    const words = text.split(" ");
    return words.length > limit ? words.slice(0, limit).join(" ") + "..."  : text;
  }

  return (
    <div className="m-w-7xl mx-auto px-10 py-10">
      <h1 className="text-4xl font-bold text-center mb-10 underline">
        Courses
      </h1>

      <div className="grid gap-20 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={course.image}
              alt={course.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
              <p className="text-gray-600 text-sm mb-4">{limitWords(course.description, 15)}</p>
              <Link
                to={`/courses/${course.slug}`}
                className="inline-block bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
              >
                View course
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cources;
