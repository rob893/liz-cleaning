export type Review = {author:string; text:string; rating:number; excerpt?:boolean};
export const reviews: Review[] = [
  {author:'andrewuwg',rating:5,excerpt:true,text:'I can’t say enough about what an amazing job these ladies did at our house! They brought it back from being in rough shape to absolutely beautiful. No detail was overlooked.'},
  {author:'Kenneth DiCamillo',rating:5,excerpt:true,text:'They are dependable, thorough, professional, and pay close attention to every detail. Everything always looks and feels fresh and spotless when they are finished.'},
  {author:'Rhianna “Coach Rhianna” Bailey',rating:5,text:'Liz was amazing and she cleaned my rental property extremely well. She even did all the extras to make everything even more special for the guests. I highly recommend her.'},
  {author:'Paula Hiatt',rating:5,excerpt:true,text:'The ladies recently started cleaning our home because we listed it for sale and wanted extra help keeping it super clean for showings. I have kids and animals, and I really appreciate the extra help!'},
  {author:'Daniel Bresach',rating:5,excerpt:true,text:'They clean for my mother and she absolutely loves them. They are trustworthy and always leave her place extremely clean. They even leave inspirational notes for my mom when they’re done.'},
  {author:'Robert Herber',rating:5,excerpt:true,text:'Everything was spotless, and the attention to detail really stood out. I was especially impressed with how well they handled pet hair — my cat tree and furniture look better than they have in a long time.'},
  {author:'Elizabeth W',rating:5,excerpt:true,text:'My mother in law tells me “I just love those girls!”. Highly recommend!'}
];
export const listing = 'https://www.google.com/search?kgmid=/g/11my9qbhh4&hl=en-US&q=The+Tidy+Gal#lrd=0x88f5657bf881a4f1:0x60fe687bae08144f,1';
