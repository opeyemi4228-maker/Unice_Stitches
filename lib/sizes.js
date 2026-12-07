// Body measurements in centimetres, [min, max] for each size.
export const SIZE_CHARTS = {
  women: {
    label: "Women",
    columns: ["bust", "waist", "hip"],
    rows: [
      { size: "XS", bust: [80, 84], waist: [62, 66], hip: [86, 90] },
      { size: "S", bust: [85, 89], waist: [67, 71], hip: [91, 95] },
      { size: "M", bust: [90, 94], waist: [72, 76], hip: [96, 100] },
      { size: "L", bust: [95, 101], waist: [77, 83], hip: [101, 107] },
      { size: "XL", bust: [102, 108], waist: [84, 90], hip: [108, 114] },
      { size: "XXL", bust: [109, 116], waist: [91, 98], hip: [115, 122] },
    ],
  },
  men: {
    label: "Men",
    columns: ["chest", "waist"],
    rows: [
      { size: "XS", chest: [84, 88], waist: [70, 74] },
      { size: "S", chest: [89, 94], waist: [75, 80] },
      { size: "M", chest: [95, 100], waist: [81, 86] },
      { size: "L", chest: [101, 107], waist: [87, 93] },
      { size: "XL", chest: [108, 114], waist: [94, 100] },
      { size: "XXL", chest: [115, 122], waist: [101, 108] },
    ],
  },
  kids: {
    label: "Kids",
    columns: ["height", "chest"],
    rows: [
      { size: "2-3Y", height: [92, 98], chest: [52, 54] },
      { size: "4-5Y", height: [104, 110], chest: [55, 58] },
      { size: "6-7Y", height: [116, 122], chest: [59, 62] },
      { size: "8-9Y", height: [128, 134], chest: [63, 67] },
      { size: "10-11Y", height: [140, 146], chest: [68, 72] },
      { size: "12-13Y", height: [152, 158], chest: [73, 78] },
    ],
  },
};

// Picks the smallest size that fits every measurement given (in cm).
export function recommendSize(chartKey, measurements) {
  const chart = SIZE_CHARTS[chartKey];
  const entered = chart.columns.filter((c) => Number(measurements[c]) > 0);
  if (entered.length === 0) return null;

  let index = 0;
  for (const col of entered) {
    const value = Number(measurements[col]);
    const fit = chart.rows.findIndex((r) => value <= r[col][1]);
    if (fit === -1) return { size: null, outOfRange: true };
    index = Math.max(index, fit);
  }
  return { size: chart.rows[index].size, outOfRange: false };
}
