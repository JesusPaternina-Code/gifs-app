import type { Gif } from "../interfaces/gif-interface";

interface Props {
  gifs: Gif[];
  found: boolean;
}

export const GifsList = ({ gifs, found }: Props) => {
  if (found) {
    return (
      <div className="content-center">
        <p style={{ color: "red" }}>GIF NO ENCONTRADO.</p>
      </div>
    );
  }

  return (
    <>
      <div className="gifs-container">
        {gifs.map((gif) => (
          <div key={gif.id} className="gif-card">
            <img src={gif.url} alt={gif.title} />
            <h3>{gif.title}</h3>
            <p>
              {gif.height}x{gif.width}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default GifsList;
