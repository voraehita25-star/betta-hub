/** แหล่งอ้างอิงของบทความ — เลขลำดับในเนื้อหามาจากตำแหน่งใน array */
export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
};

export const sourceAnchor = (id: string): string => `source-${id}`;
