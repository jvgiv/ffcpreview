import { notFound } from 'next/navigation'

// Menu Board is retired for now; show the 404 page until it's rebuilt as real text.
export default function MenuBoard() {
  notFound()
}

// import React from 'react'
// import Image from 'next/image'

// export default function MenuBoard() {
//   return (
//     <div className="menu-container">
//       <Image 
//         src="/menu.png"
//         alt="Menu Board"
//         width={795}
//         height={1227}
//         className='hero-image'
//         // sizes="(max-width: 600px) 100vw"
//       />
//     </div>
//   )
// }
