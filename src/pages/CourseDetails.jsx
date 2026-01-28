import React from "react";
import { useParams } from "react-router-dom";
import { courses } from "../data/courses";

const CourseDetails = () => {
  const { slug } = useParams();

  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    return (
      <h2 className="text-8xl text-center mt-10 text-red-800 font-medium underline absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap italic">
        Course not found !
      </h2>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-80 object-cover rounded-xl mb-6"
      />

      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>

      {course.description.split("\n\n").map((para, index) => (
        <p key={index} className="mb-4 text-gray-700">
          {para}
        </p>
      ))}
    </div>
  );
};

export default CourseDetails;
