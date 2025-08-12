// 'use client';

// import { useState, useEffect } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
// import { Menu, X, ChevronDown } from 'lucide-react';

// interface NavItem {
//   id: string;
//   label: string;
// }

// const Navbar: React.FC = () => {
//   const [isOpen, setIsOpen] = useState<boolean>(false);
//   const [activeSection, setActiveSection] = useState<string>('overview');
//   const [scrolled, setScrolled] = useState<boolean>(false);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
  
//   // Clerk auth state
//   const { isSignedIn, user, isLoaded } = useUser();

//   // Loading animation - wait for Clerk to load
//   useEffect(() => {
//     if (isLoaded) {
//       const timer = setTimeout(() => {
//         setIsLoading(false);
//       }, 800);
//       return () => clearTimeout(timer);
//     }
//   }, [isLoaded]);

//   // Handle scroll effect for navbar opacity
//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 10;
//       setScrolled(isScrolled);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Handle active section detection
//   useEffect(() => {
//     const handleScroll = () => {
//       const sections = ['overview', 'modules', 'iec-material', 'certification'];
//       const scrollPosition = window.scrollY + 100;

//       for (const section of sections) {
//         const element = document.getElementById(section);
//         if (element) {
//           const offsetTop = element.offsetTop;
//           const offsetHeight = element.offsetHeight;
          
//           if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
//             setActiveSection(section);
//             break;
//           }
//         }
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (sectionId: string): void => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({ 
//         behavior: 'smooth',
//         block: 'start',
//       });
//     }
//     setIsOpen(false); // Close mobile menu after clicking
//   };

//   const navItems: NavItem[] = [
//     { id: 'overview', label: 'Overview' },
//     { id: 'modules', label: 'Modules' },
//     { id: 'iec-material', label: 'IEC Material' },
//     { id: 'certification', label: 'Certification' },
//   ];

//   // Loading Skeleton Component
//   const LoadingSkeleton: React.FC = () => (
//     <div className="animate-pulse">
//       <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
//         <div className="h-8 w-24 bg-gray-300 rounded"></div>
//         <div className="flex items-center space-x-6">
//           <div className="hidden md:flex space-x-6">
//             {[1, 2, 3, 4].map((i) => (
//               <div key={i} className="h-6 w-16 bg-gray-300 rounded"></div>
//             ))}
//           </div>
//           <div className="w-px h-6 bg-gray-300"></div>
//           <div className="hidden md:flex space-x-3">
//             <div className="h-8 w-16 bg-gray-300 rounded-full"></div>
//             <div className="h-8 w-16 bg-gray-300 rounded-full"></div>
//           </div>
//         </div>
//         <div className="md:hidden h-6 w-6 bg-gray-300 rounded"></div>
//       </div>
//     </div>
//   );

//   // Show loading until Clerk is ready
//   if (!isLoaded || isLoading) {
//     return (
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
//         <div className="max-w-7xl mx-auto">
//           <LoadingSkeleton />
//         </div>
//       </nav>
//     );
//   }

//   return (
//     <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out transform ${
//       scrolled 
//         ? 'bg-white/65 backdrop-blur-lg shadow-xl translate-y-0' 
//         : 'bg-white/60 backdrop-blur-md shadow-xl translate-y-0'
//     }`}>
//       {/* Background Image - Remove this section if you don't have the image yet */}
      
//       <div className="absolute inset-0 -z-10">
//         <Image
//           src="/nav-background.jpg" // Replace with your image path
//           alt="Navbar background"
//           fill
//           className="object-cover opacity-50"
//           priority
//         />
//       </div>
     

//       <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
//         <div className="flex justify-between items-center h-14 sm:h-16 lg:h-18">
//           {/* Logo - Animated */}
//           {/* <div className="flex-shrink-0 transform transition-all duration-300 hover:scale-105">
//             <Link href="/" className="flex items-center group">
//               <div className="relative">
//                 <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600 tracking-wide transition-all duration-300 group-hover:text-blue-700">
//                   BSV LOGO
//                 </span>
//                 <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></div>
//               </div>
//             </Link>
//           </div> */}
//           <div className="flex-shrink-0 transform transition-all duration-300 hover:scale-105">
//             <Link href="/" className="flex items-center group">
//                 <div className="relative">
//                 <img
//                     src="/logo-removebg-preview.png" // Make sure the image is in the /public folder
//                     alt="BSV Logo"
//                     className="h-10 md:h-18 lg:h-22 w-auto transition-all duration-300 group-hover:opacity-90"
//                 />
//                 {/* <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></div> */}
//                 </div>
//             </Link>
//         </div>

//           {/* Desktop and Tablet Navigation with Auth Buttons */}
//           <div className="hidden md:flex items-center">
//             {/* Navigation Items */}
//             <div className="flex items-center space-x-1 lg:space-x-2">
//               {navItems.map((item, index) => (
//                 <button
//                   key={item.id}
//                   onClick={() => scrollToSection(item.id)}
//                   className={`px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-all duration-300 relative group ${
//                     activeSection === item.id
//                       ? 'text-blue-600 bg-blue-50 rounded-lg shadow-sm'
//                       : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg'
//                   }`}
//                   style={{
//                     animationDelay: `${index * 100}ms`,
//                     animation: 'slideInDown 0.6s ease-out forwards'
//                   }}
//                 >
//                   {item.label}
//                   <div className="absolute inset-0 rounded-lg bg-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
//                 </button>
//               ))}
//             </div>

//             {/* Vertical Divider */}
//             <div className="mx-4 lg:mx-6 w-px h-8 bg-orange-600"></div>

//             {/* Auth Buttons */}
//             <div className="flex items-center space-x-2 lg:space-x-3">
//               {isSignedIn ? (
//                 <div className="flex items-center space-x-2 lg:space-x-3">
//                   <UserButton 
//                     appearance={{
//                       elements: {
//                         avatarBox: "w-8 h-8 lg:w-10 lg:h-10 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105",
//                         userButtonPopoverCard: "shadow-xl border-0",
//                         userButtonPopoverActionButton: "hover:bg-blue-50"
//                       }
//                     }}
//                     afterSignOutUrl="/"
//                   />
//                   <span className="text-xs lg:text-sm text-gray-600 font-medium hidden lg:block">
//                     {user?.firstName || 'User'}
//                   </span>
//                 </div>
//               ) : (
//                 <div className="flex space-x-2 lg:space-x-3">
//                   {/* <SignUpButton mode="modal">
//                     <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-3 lg:px-6 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg animate-slideInRight">
//                       Sign Up
//                     </button>
//                   </SignUpButton> */}
//                   <SignInButton mode="modal">
//                     <button 
//                       className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-3 lg:px-6 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 transform hover:scale-105 animate-slideInRight"
//                       style={{ animationDelay: '100ms' }}
//                     >
//                       Sign In
//                     </button>
//                   </SignInButton>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-all duration-200 transform hover:scale-110"
//             >
//               <div className="relative w-6 h-6">
//                 <Menu className={`block h-6 w-6 transition-all duration-300 ${isOpen ? 'opacity-0 rotate-45' : 'opacity-100 rotate-0'}`} />
//                 <X className={`block h-6 w-6 absolute top-0 left-0 transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-45'}`} />
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile menu */}
//       <div className={`md:hidden transition-all duration-500 ease-in-out ${
//         isOpen 
//           ? 'max-h-screen opacity-100 translate-y-0' 
//           : 'max-h-0 opacity-0 -translate-y-4'
//       } overflow-hidden bg-white/98 backdrop-blur-lg border-t border-gray-200/50`}>
//         <div className="px-4 pt-4 pb-6 space-y-2">
//           {navItems.map((item, index) => (
//             <button
//               key={item.id}
//               onClick={() => scrollToSection(item.id)}
//               className={`block w-full text-left px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl transform ${
//                 activeSection === item.id
//                   ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100 shadow-sm scale-105'
//                   : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50 hover:scale-102'
//               }`}
//               style={{
//                 animationDelay: `${index * 100}ms`,
//                 animation: isOpen ? 'slideInLeft 0.4s ease-out forwards' : ''
//               }}
//             >
//               <div className="flex items-center justify-between">
//                 {item.label}
//                 {activeSection === item.id && (
//                   <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
//                 )}
//               </div>
//             </button>
//           ))}
          
//           {/* Mobile Auth Buttons - Clerk Integration */}
//           <div className="pt-6 border-t border-gray-200 space-y-3">
//             {isSignedIn ? (
//               <div className="flex items-center px-4 py-3 bg-blue-50 rounded-xl">
//                 <UserButton 
//                   appearance={{
//                     elements: {
//                       avatarBox: "w-10 h-10 shadow-md",
//                       userButtonPopoverCard: "shadow-xl border-0"
//                     }
//                   }}
//                   afterSignOutUrl="/"
//                 />
//                 <div className="ml-3">
//                   <p className="text-sm font-medium text-gray-900">
//                     {user?.firstName} {user?.lastName}
//                   </p>
//                   <p className="text-xs text-gray-500">
//                     {user?.primaryEmailAddress?.emailAddress}
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <div className="flex flex-row space-x-3 px-2">
//                 {/* <SignUpButton mode="modal">
//                   <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-105 shadow-lg animate-slideInUp">
//                     Sign Up
//                   </button>
//                 </SignUpButton> */}
//                 <SignInButton mode="modal">
//                   <button 
//                     className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-105 animate-slideInUp"
//                     style={{ animationDelay: '100ms' }}
//                   >
//                     Sign In
//                   </button>
//                 </SignInButton>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Custom CSS for animations */}
//       <style jsx>{`
//         @keyframes slideInDown {
//           from {
//             opacity: 0;
//             transform: translateY(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideInUp {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fadeInScale {
//           from {
//             opacity: 0;
//             transform: scale(0.95);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         @keyframes bounce-subtle {
//           0%, 100% {
//             transform: translateY(0);
//           }
//           50% {
//             transform: translateY(-2px);
//           }
//         }

//         .animate-slideInRight {
//           animation: slideInRight 0.6s ease-out forwards;
//         }

//         .animate-slideInLeft {
//           animation: slideInLeft 0.4s ease-out forwards;
//         }

//         .animate-slideInUp {
//           animation: slideInUp 0.5s ease-out forwards;
//         }

//         .animate-fadeInScale {
//           animation: fadeInScale 0.2s ease-out forwards;
//         }

//         .animate-bounce-subtle {
//           animation: bounce-subtle 2s infinite;
//         }

//         .hover\\:scale-102:hover {
//           transform: scale(1.02);
//         }
//       `}</style>
//     </nav>
//   );
// };

// export default Navbar;


'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SignInButton, SignUpButton, UserButton, useUser, useAuth } from '@clerk/nextjs';
import { Menu, X, ChevronDown } from 'lucide-react';
import axios from 'axios';

interface NavItem {
  id: string;
  label: string;
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSynced, setIsSynced] = useState<boolean>(false);
  
  // Clerk auth state - using both useUser and useAuth
  const { isSignedIn, user, isLoaded } = useUser();
  const { getToken } = useAuth(); // This provides the getToken method

  // 🔥 USER SYNC LOGIC - DIRECTLY IN COMPONENT (FIXED)
  useEffect(() => {
    const syncUserToDatabase = async () => {
      if (!isLoaded || !isSignedIn || !user || isSynced) return;

      try {
        // Get Clerk token for authenticated request
        const token = await getToken(); // Use getToken from useAuth hook
        
        if (!token) {
          console.error('No token available from Clerk');
          return;
        }
        
        // Sync user data to your MongoDB
        const response = await axios.post('http://localhost:5000/api/users/sync', {
          clerkId: user.id,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
          email: user.primaryEmailAddress?.emailAddress,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.imageUrl
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ User synced to database from navbar:', response.data);
        setIsSynced(true);
        
        // Store sync status to avoid re-syncing
        sessionStorage.setItem(`userSynced_${user.id}`, 'true');
        
      } catch (error: any) { // Fix TypeScript error by typing as 'any'
        console.error('❌ Failed to sync user from navbar:', error.response?.data || error.message);
      }
    };

    // Check if already synced in this session
    const alreadySynced = sessionStorage.getItem(`userSynced_${user?.id}`) === 'true';
    if (alreadySynced) {
      setIsSynced(true);
      return;
    }

    // Sync user when they sign in
    syncUserToDatabase();
  }, [isLoaded, isSignedIn, user, isSynced, getToken]);

  // Loading animation - wait for Clerk to load
  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  // Handle scroll effect for navbar opacity
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'modules', 'iec-material', 'certification'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start',
      });
    }
    setIsOpen(false); // Close mobile menu after clicking
  };

  const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'modules', label: 'Modules' },
    { id: 'iec-material', label: 'IEC Material' },
    { id: 'certification', label: 'Certification' },
  ];

  // Loading Skeleton Component
  const LoadingSkeleton: React.FC = () => (
    <div className="animate-pulse">
      <div className="flex justify-between items-center h-16 px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-24 bg-gray-300 rounded"></div>
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 w-16 bg-gray-300 rounded"></div>
            ))}
          </div>
          <div className="w-px h-6 bg-gray-300"></div>
          <div className="hidden md:flex space-x-3">
            <div className="h-8 w-16 bg-gray-300 rounded-full"></div>
            <div className="h-8 w-16 bg-gray-300 rounded-full"></div>
          </div>
        </div>
        <div className="md:hidden h-6 w-6 bg-gray-300 rounded"></div>
      </div>
    </div>
  );

  // Show loading until Clerk is ready
  if (!isLoaded || isLoading) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <LoadingSkeleton />
        </div>
      </nav>
    );
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out transform ${
      scrolled 
        ? 'bg-white/65 backdrop-blur-lg shadow-xl translate-y-0' 
        : 'bg-white/60 backdrop-blur-md shadow-xl translate-y-0'
    }`}>
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/nav-background.jpg"
          alt="Navbar background"
          fill
          className="object-cover opacity-50"
          priority
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-18">
          {/* Logo */}
          <div className="flex-shrink-0 transform transition-all duration-300 hover:scale-105">
            <Link href="/" className="flex items-center group">
                <div className="relative">
                <img
                    src="/logo-removebg-preview.png"
                    alt="BSV Logo"
                    className="h-10 md:h-18 lg:h-22 w-auto transition-all duration-300 group-hover:opacity-90"
                />
                </div>
            </Link>
        </div>

          {/* Desktop and Tablet Navigation with Auth Buttons */}
          <div className="hidden md:flex items-center">
            {/* Navigation Items */}
            <div className="flex items-center space-x-1 lg:space-x-2">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-all duration-300 relative group ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50 rounded-lg shadow-sm'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: 'slideInDown 0.6s ease-out forwards'
                  }}
                >
                  {item.label}
                  <div className="absolute inset-0 rounded-lg bg-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </button>
              ))}
            </div>

            {/* Vertical Divider */}
            <div className="mx-4 lg:mx-6 w-px h-8 bg-orange-600"></div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 lg:space-x-3">
              {isSignedIn ? (
                <div className="flex items-center space-x-2 lg:space-x-3">
                  <UserButton 
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8 lg:w-10 lg:h-10 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105",
                        userButtonPopoverCard: "shadow-xl border-0",
                        userButtonPopoverActionButton: "hover:bg-blue-50"
                      }
                    }}
                    afterSignOutUrl="/"
                  />
                  <span className="text-xs lg:text-sm text-gray-600 font-medium hidden lg:block">
                    {user?.firstName || 'User'}
                  </span>
                  {/* Sync Status Indicator */}
                  <div className={`w-2 h-2 rounded-full ${isSynced ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} 
                       title={isSynced ? 'Synced with database' : 'Syncing...'}></div>
                </div>
              ) : (
                <div className="flex space-x-2 lg:space-x-3">
                  <SignInButton mode="modal">
                    <button 
                      className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-3 lg:px-6 py-1.5 lg:py-2 rounded-full text-xs lg:text-sm font-medium transition-all duration-300 transform hover:scale-105 animate-slideInRight"
                      style={{ animationDelay: '100ms' }}
                    >
                      Sign In
                    </button>
                  </SignInButton>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-all duration-200 transform hover:scale-110"
            >
              <div className="relative w-6 h-6">
                <Menu className={`block h-6 w-6 transition-all duration-300 ${isOpen ? 'opacity-0 rotate-45' : 'opacity-100 rotate-0'}`} />
                <X className={`block h-6 w-6 absolute top-0 left-0 transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-45'}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-500 ease-in-out ${
        isOpen 
          ? 'max-h-screen opacity-100 translate-y-0' 
          : 'max-h-0 opacity-0 -translate-y-4'
      } overflow-hidden bg-white/98 backdrop-blur-lg border-t border-gray-200/50`}>
        <div className="px-4 pt-4 pb-6 space-y-2">
          {navItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`block w-full text-left px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl transform ${
                activeSection === item.id
                  ? 'text-blue-600 bg-gradient-to-r from-blue-50 to-blue-100 shadow-sm scale-105'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50 hover:scale-102'
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: isOpen ? 'slideInLeft 0.4s ease-out forwards' : ''
              }}
            >
              <div className="flex items-center justify-between">
                {item.label}
                {activeSection === item.id && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                )}
              </div>
            </button>
          ))}
          
          {/* Mobile Auth Buttons */}
          <div className="pt-6 border-t border-gray-200 space-y-3">
            {isSignedIn ? (
              <div className="flex items-center px-4 py-3 bg-blue-50 rounded-xl">
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-10 h-10 shadow-md",
                      userButtonPopoverCard: "shadow-xl border-0"
                    }
                  }}
                  afterSignOutUrl="/"
                />
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {user?.primaryEmailAddress?.emailAddress}
                  </p>
                </div>
                {/* Mobile Sync Status */}
                <div className={`w-2 h-2 rounded-full ${isSynced ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} 
                     title={isSynced ? 'Synced' : 'Syncing...'}></div>
              </div>
            ) : (
              <div className="flex flex-row space-x-3 px-2">
                <SignInButton mode="modal">
                  <button 
                    className="w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-xl text-base font-medium transition-all duration-300 transform hover:scale-105 animate-slideInUp"
                    style={{ animationDelay: '100ms' }}
                  >
                    Sign In
                  </button>
                </SignInButton>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.4s ease-out forwards;
        }

        .animate-slideInUp {
          animation: slideInUp 0.5s ease-out forwards;
        }

        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;