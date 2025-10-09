import { icons } from "@/constants/icons";
import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: Movie) => {
  // keep logs outside of the return to avoid unexpected JSX expressions
  console.log("poster_path", poster_path);

  const uri = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png";

  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{ uri }}
          className="w-full rounded-lg"
          resizeMode="cover"
          // ensure the Image has an explicit height on RN by giving it an aspect ratio
          style={{ width: "100%", aspectRatio: 2 / 3 }}
        />
        <Text
          className="mt-2 text-sm text-white font-semibold"
          numberOfLines={1}
        >
          {title}
        </Text>
        <View className="flex-row items-center justify-start gap-x-1">
          <Image source={icons.star} className="w-4 h-4" />
          <Text className="text-xs text-white font-bold uppercase">
            {Math.round(vote_average / 2)}
          </Text>
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-white font-semibold">
            {release_date?.split("-")[0]}
          </Text>
          {/* <Text className="text-xs text-light-300 uppercase font-medium">
            Movie
          </Text> */}
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
