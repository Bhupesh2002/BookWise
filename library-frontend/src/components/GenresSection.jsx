import React from "react";
import { Button } from "@/components/ui/button";

const genres = ["All","Classic","Mystery","Romance","Fantasy","Sci-Fi","Thriller","Horror",];

const GenresSection = ({ onSelect }) => {
  return (
    <div className="w-full flex justify-center">
        <div className="flex gap-3 overflow-x-auto px-6 py-10 scrollbar-hide">
            {genres.map((genre) => (
            <Button
                key={genre}
                variant="outline"
                className="rounded-full px-6 hover:bg-blue-600 hover:text-white transition-all"
                onClick={() => onSelect(genre)}>
                {genre}
            </Button>
            ))}
        </div>
    </div>
  );
};

export default GenresSection;
