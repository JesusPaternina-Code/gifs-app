import { useState, useRef } from "react";
import type { Gif } from "../interfaces/gif-interface";
import { getGifsByQuery } from "../actions/get-gif-by-query.action";

export const useGifs = () => {
  //States

  const [previousTerms, setPreviousTerms] = useState<string[]>([]);

  const [gifsList, setGifsList] = useState<Gif[]>([]);

  const gifsCache = useRef<Record<string, Gif[]>>({});

  const [found, setFound] = useState(false);

  //Methods

  const handleTermClick = (term: string) => {
    if (gifsCache.current[term]) {
      setFound(false);
      setGifsList(gifsCache.current[term]);
    }
  };

  const handleSearch = async (query: string) => {
    if (gifsCache.current[query]) {
      handleTermClick(query);
      return;
    }

    const gifs = await getGifsByQuery(query);

    if (gifs.length === 0) {
      setFound(true);
      return;
    } else {
      setFound(false);
    }

    setPreviousTerms([query, ...previousTerms].splice(0, 8));

    setGifsList(gifs);
    gifsCache.current[query] = gifs;
    console.log(gifsCache);
  };

  return {
    //Values
    previousTerms,
    gifsList,
    found,

    //Methods / Actions
    handleTermClick,
    handleSearch,
  };
};

export default useGifs;
