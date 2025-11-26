import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const BookCard3D = ({ title, author, genre, coverImage }) => {
  return (
    <CardContainer className="inter-var">
      <CardBody
        className="bg-gray-50 relative group/card dark:hover:shadow-2xl 
        dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] 
        border-black/[0.1] w-full sm:w-[22rem] h-auto rounded-xl p-6 border">

        {/* Title */}
        <CardItem translateZ="50" className="text-lg font-bold text-neutral-700 dark:text-white">
          {title}
        </CardItem>

        {/* Author */}
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm mt-1 dark:text-neutral-300">
          {author}
        </CardItem>

        {/* Genre */}
        <CardItem
          translateZ="60"
          className="text-blue-500 text-sm font-semibold mt-1">
          {genre}
        </CardItem>

        {/* Image */}
        <CardItem translateZ="100" className="w-full mt-4">
          <img
            src={coverImage}
            className="h-56 w-full object-cover rounded-xl group-hover/card:shadow-xl"
            alt={title}
          />
        </CardItem>

        {/* Button */}
        <div className="flex justify-end mt-6">
          <CardItem
            translateZ={20}
            as="button"
            className="px-4 py-2 rounded-xl bg-black dark:bg-white 
            dark:text-black text-white text-xs font-bold">
            View Details
          </CardItem>
        </div>

      </CardBody>
    </CardContainer>
  );
};

export default BookCard3D;
