import { GifsList } from "./gifs/components/GifsList.tsx";
import { CustomHeader } from "./generic/components/CustomHeader.tsx";
import { SearchBar } from "./generic/components/SearchBar.tsx";
import { PreviousSearches } from "./gifs/components/PreviousSearches.tsx";
import useGifs from "./gifs/hooks/useGifs.tsx";

export const GifsApp = () => {
  const { previousTerms, gifsList, found, handleTermClick, handleSearch } =
    useGifs();

  return (
    <>
      {/*Header*/}
      <CustomHeader
        title="BUSCADOR DE GIFS"
        description="Descubre y comparte el gif perfecto"
      />

      {/*SearchBar*/}
      <SearchBar placeHolder="Busca lo que quieras" onQuery={handleSearch} />

      {/*PreviousSearches*/}
      <PreviousSearches
        searches={previousTerms}
        onLabelClick={handleTermClick}
      />

      {/*Gifs*/}
      <GifsList gifs={gifsList} found={found} />
    </>
  );
};
