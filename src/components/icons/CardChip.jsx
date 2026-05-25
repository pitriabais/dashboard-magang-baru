// import React from 'react';

// function CardChip({ theme }) {
//   // Logika filter CSS Tailwind untuk mengubah warna chip SVG base64
//   let filterClass = '';

//   if (theme === 'gradient' || theme === 'dark-blue') {
//     // Membuat chip berwarna putih/silver terang agar kontras di kartu gelap
//     filterClass = 'invert brightness-200 opacity-85';
//   } else if (theme === 'white') {
//     // Membuat chip berwarna gelap/tembaga agar kontras di kartu putih
//     filterClass = 'contrast-125 brightness-75 opacity-90';
//   }

//   return (
//     <div className={`w-8 h-8 transition-all duration-300 ${filterClass}`}>
//       <svg 
//         width="100%" 
//         height="100%" 
//         viewBox="0 0 35 35" 
//         fill="none" 
//         xmlns="http://www.w3.org/2000/svg" 
//         xmlnsXlink="http://www.w3.org/1999/xlink"
//       >
//         <rect width="34.7713" height="34.7713" fill="url(#pattern0_2001_3002)"/>
//         <defs>
//           <pattern id="pattern0_2001_3002" patternContentUnits="objectBoundingBox" width="1" height="1">
//             <use xlinkHref="#image0_2001_3002" transform="scale(0.01)"/>
//           </pattern>
//           <image 
//             id="image0_2001_3002" 
//             width="100" 
//             height="100" 
//             preserveAspectRatio="none" 
//             xlinkHref="data:image/png;base64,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" 
//           />
//         </defs>
//       </svg>
//     </div>
//   );
// }

// export default CardChip;