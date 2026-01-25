export interface Playlist {
  type: "album" | "playlist";
  label: string;
  id: string;
  year?: number;
}

export const playlists: Playlist[] = [
  {
    type: "album",
    label: "Habitable Zone",
    id: "5R1T2Y89wwXLNgxeAoZREA",
    year: 2021,
  },
  {
    type: "album",
    label: "Self-Titled EP",
    id: "2fIlIJkL10C6IMDhxa7bms",
    year: 2018,
  },
  {
    type: "album",
    label: "Malbec",
    id: "0ZOzvLIsvAL1dP5Ed01TEE",
    year: 2019,
  },
];
