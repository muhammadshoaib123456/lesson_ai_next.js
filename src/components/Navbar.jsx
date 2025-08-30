// "use client";
// import React, { useState } from "react";
// import Link from "next/link";

// const Navbar = () => {
//   const [openMobile, setOpenMobile] = useState(false);

//   return (
//     <>
//       <nav className="flex flex-wrap items-center justify-between md:ml-8 md:mr-7 md:mt-2 md:py-4 sm:px-30 md:px-0 lg:px-10 xl:mb-10 text-white">
//         <div className="flex items-center md:pl-2">
//           <img
//             src="/lessnlogo.svg"
//             alt="Lessn logo"
//             className="md:w-20 h-auto lg:w-30 object-contain"
//           />
//         </div>
//         <ul className="font-inter hidden flex-grow justify-center md:text-[12px] md:gap-4 text-sm md:flex lg:text-[15px] lg:gap-6">
//           <li>
//             <Link href="/explore" className="transition hover:text-gray-200">
//               Explore Libraryyy
//             </Link>
//           </li>
//           <li>
//             <Link href="/create" className="transition hover:text-gray-200">
//               Create a Lesson
//             </Link>
//           </li>
//           <li className="relative">
//             <button
//               className="flex items-center space-x-1 transition hover:text-gray-200"
//               type="button"
//             >
//               <span>Select Grade</span>
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="currentColor"
//                 viewBox="0 0 16 16"
//                 className="mt-1 h-3 w-3"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
//                 />
//               </svg>
//             </button>
//           </li>
//           <li className="relative">
//             <button
//               className="flex items-center space-x-1 transition hover:text-gray-200"
//               type="button"
//             >
//               <span>Select Subject</span>
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="currentColor"
//                 viewBox="0 0 16 16"
//                 className="mt-1 h-3 w-3"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
//                 />
//               </svg>
//             </button>
//           </li>
//         </ul>
//         <div className="font-inter md:text-[12px] hidden items-center md:space-x-2 text-sm md:flex flex-row lg:text-[15px]">
//           <svg
//             width="12"
//             height="10"
//             viewBox="0 0 12 10"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M9.75 9.40576H7.78125C7.62656 9.40576 7.5 9.2792 7.5 9.12451V8.18701C7.5 8.03232 7.62656 7.90576 7.78125 7.90576H9.75C10.1648 7.90576 10.5 7.57061 10.5 7.15576V2.65576C10.5 2.24092 10.1648 1.90576 9.75 1.90576H7.78125C7.62656 1.90576 7.5 1.7792 7.5 1.62451V0.687012C7.5 0.532324 7.62656 0.405762 7.78125 0.405762H9.75C10.9922 0.405762 12 1.41357 12 2.65576V7.15576C12 8.39795 10.9922 9.40576 9.75 9.40576ZM8.64844 4.69482L4.71094 0.757324C4.35938 0.405762 3.75 0.651855 3.75 1.15576V3.40576H0.5625C0.250781 3.40576 0 3.65654 0 3.96826V6.21826C0 6.52998 0.250781 6.78076 0.5625 6.78076H3.75V9.03076C3.75 9.53467 4.35938 9.78076 4.71094 9.4292L8.64844 5.4917C8.86641 5.27139 8.86641 4.91514 8.64844 4.69482Z"
//               fill="white"
//             />
//           </svg>
//           <Link href="/login" className="transition hover:text-gray-200">
//             Login
//           </Link>
//           <svg
//             width="14"
//             height="12"
//             viewBox="0 0 14 12"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M13.65 4.95446H12.25V3.56039C12.25 3.3687 12.0925 3.21187 11.9 3.21187H11.2C11.0075 3.21187 10.85 3.3687 10.85 3.56039V4.95446H9.45C9.2575 4.95446 9.1 5.11129 9.1 5.30297V6.00001C9.1 6.19169 9.2575 6.34852 9.45 6.34852H10.85V7.74259C10.85 7.93428 11.0075 8.09111 11.2 8.09111H11.9C12.0925 8.09111 12.25 7.93428 12.25 7.74259V6.34852H13.65C13.8425 6.34852 14 6.19169 14 6.00001V5.30297C14 5.11129 13.8425 4.95446 13.65 4.95446ZM4.9 6.00001C6.44656 6.00001 7.7 4.75188 7.7 3.21187C7.7 1.67186 6.44656 0.423737 4.9 0.423737C3.35344 0.423737 2.1 1.67186 2.1 3.21187C2.1 4.75188 3.35344 6.00001 4.9 6.00001ZM6.86 6.69704H6.49469C6.00906 6.91922 5.46875 7.04556 4.9 7.04556C4.33125 7.04556 3.79313 6.91922 3.30531 6.69704H2.94C1.31687 6.69704 0 8.00834 0 9.62458V10.5307C0 11.108 0.470313 11.5763 1.05 11.5763H8.75C9.32969 11.5763 9.8 11.108 9.8 10.5307V9.62458C9.8 8.00834 8.48312 6.69704 6.86 6.69704Z"
//               fill="white"
//             />
//           </svg>
//           <Link href="/register" className="transition hover:text-gray-200">
//             Register
//           </Link>
//           <div className="flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium">
//             <img
//               src="/Help.svg"
//               alt="Help icon"
//               className="h-10 w-auto object-contain"
//             />
//           </div>
//         </div>
//         <button
//           className="ml-auto flex items-center text-gray-200 md:hidden"
//           aria-label="Open menu"
//           onClick={() => setOpenMobile(!openMobile)}
//           type="button"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth="1.5"
//             stroke="currentColor"
//             className="h-6 w-6"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M3.75 5h16.5m-16.5 7.5h16.5m-16.5 7.5h16.5"
//             />
//           </svg>
//         </button>
//       </nav>

//       {openMobile && (
//         <div className="fixed inset-y-0 left-0 z-50 w-[30%] bg-[#500078] text-white transform transition-transform duration-300 ease-in-out">
//           <div className="flex flex-col h-full p-4">
//             <div className="flex justify-between items-center mb-4">
//               <img
//                 src="/lessnlogo.svg"
//                 alt="Lessn logo"
//                 className="w-16 h-auto object-contain"
//               />
//               <button
//                 className="text-gray-200"
//                 aria-label="Close menu"
//                 onClick={() => setOpenMobile(false)}
//                 type="button"
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth="1.5"
//                   stroke="currentColor"
//                   className="h-6 w-6"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M6 18L18 6M6 6l12 12"
//                   />
//                 </svg>
//               </button>
//             </div>
//             <div className="flex flex-col space-y-4 text-sm">
//               <Link href="/ExploreLibrary" className="hover:text-gray-200" onClick={() => setOpenMobile(false)}>
//                 Explore Libraryyy
//               </Link>
//               <Link href="/create" className="hover:text-gray-200" onClick={() => setOpenMobile(false)}>
//                 Create a Lesson
//               </Link>
//               <button className="text-left hover:text-gray-200" type="button">
//                 Select Grade
//               </button>
//               <button className="text-left hover:text-gray-200" type="button">
//                 Select Subject
//               </button>
//               <div className="flex flex-col space-y-2 pt-2">
//                 <Link href="/login" className="hover:text-gray-200" onClick={() => setOpenMobile(false)}>
//                   Login
//                 </Link>
//                 <Link href="/register" className="hover:text-gray-200" onClick={() => setOpenMobile(false)}>
//                   Register
//                 </Link>
//                 <div className="rounded-full bg-[#24C864] px-3 py-1 text-xs font-medium text-center w-fit">
//                   HELP
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Navbar;
