export type ServicePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

function photo(number: number, width: number, height: number, alt: string): ServicePhoto {
  return {
    src: `/images/services/construction-work-${String(number).padStart(2, "0")}.jpeg`,
    width,
    height,
    alt,
  };
}

// Numbers retain the original "Construction Work [number]" photograph mapping.
// Group by the visible work without changing the company's approved services.
export const serviceGalleries = [
  {
    layout: "portrait",
    photos: [
      photo(0, 1536, 2048, "WF2 workers installing pipework in an indoor trench"),
      photo(14, 1600, 1200, "Drainage pipework arranged in an excavated construction area"),
      photo(3, 2048, 1536, "Workers forming a trench through a concrete floor"),
      photo(1, 1536, 2048, "A WF2 worker positioning pipes within an excavated trench"),
      photo(2, 1536, 2048, "Workers breaking out a concrete floor for a trench"),
      photo(4, 936, 2048, "A drainage pipe laid along an open trench at a construction site"),
      photo(10, 1536, 2048, "A WF2 worker carrying out installation work inside an excavation"),
      photo(11, 1536, 2048, "Pipe connections and formed channels inside a concrete chamber"),
      photo(19, 1600, 1200, "Pipe runs supported on blocks before reinstatement works"),
    ],
  },
  {
    layout: "portrait",
    photos: [
      photo(5, 1536, 2048, "A worker constructing an inspection chamber within reinforcement"),
      photo(6, 2048, 1536, "A completed concrete inspection chamber with internal pipe connections"),
      photo(13, 1600, 1200, "A worker forming a chamber beside drainage pipework"),
      photo(9, 1536, 2048, "Reinforcement and formwork during chamber construction"),
      photo(8, 1152, 2048, "Workers carrying out construction work within reinforcement and formwork"),
      photo(12, 1536, 2048, "A finished concrete chamber opening and surrounding concrete work"),
      photo(16, 1600, 1200, "A prepared reinforcement grid with pipe connections at a building site"),
    ],
  },
  {
    layout: "pair",
    photos: [
      photo(20, 1530, 2040, "Completed sanitary fittings and exposed pipework in a tiled room"),
      photo(15, 721, 1600, "A worker carrying out plumbing work beneath a stainless steel sink"),
    ],
  },
  {
    layout: "portrait",
    photos: [
      photo(7, 1536, 2048, "A worker wearing a hard hat and high-visibility vest during chamber works"),
      photo(18, 1600, 1200, "Workers in hard hats and high-visibility clothing coordinating pipe installation"),
      photo(17, 1600, 1200, "A worker in a hard hat and high-visibility vest attending to site pipework"),
    ],
  },
] satisfies Array<{ layout: "portrait" | "pair"; photos: ServicePhoto[] }>;
