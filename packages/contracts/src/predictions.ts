export type Prediction = {
  innings: number;
  over: number;
  bucket: '0-5' | '6-10' | '11+';
};
