// import { SignIn } from '@clerk/nextjs'
// import Link from 'next/link'

// export default function SignInPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         {/* Header Section */}
//         <div className="text-center">
//           <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
//             <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
//             </svg>
//           </div>
//           <h2 className="text-3xl font-bold text-gray-900 mb-2">
//             Welcome Back
//           </h2>
//           <p className="text-gray-600">
//             Sign in to continue your learning journey
//           </p>
//         </div>

//         {/* Clerk Sign In Component */}
//         <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
//           <SignIn 
//             appearance={{
//               elements: {
//                 rootBox: "mx-auto",
//                 card: "shadow-none border-none bg-transparent",
//                 headerTitle: "hidden",
//                 headerSubtitle: "hidden",
//                 socialButtonsBlockButton: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium",
//                 socialButtonsBlockButtonText: "font-medium",
//                 dividerLine: "bg-gray-300",
//                 dividerText: "text-gray-500 font-medium",
//                 formFieldLabel: "text-gray-700 font-medium",
//                 formFieldInput: "border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg",
//                 formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200",
//                 footerActionLink: "text-blue-600 hover:text-blue-700",
//                 identityPreviewText: "text-gray-600",
//                 identityPreviewEditButton: "text-blue-600 hover:text-blue-700",
//                 formResendCodeLink: "text-blue-600 hover:text-blue-700",
//                 otpCodeFieldInput: "border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md",
//                 formFieldErrorText: "text-red-600 text-sm",
//                 alertClerkError: "text-red-600 bg-red-50 border border-red-200 rounded-lg",
//                 backButton: "text-blue-600 hover:text-blue-700",
//                 navbar: "hidden"
//               },
//               layout: {
//                 socialButtonsPlacement: "top",
//                 socialButtonsVariant: "blockButton",
//                 termsPageUrl: "/terms",
//                 privacyPageUrl: "/privacy"
//               }
//             }}
//             redirectUrl="/test-module"
//             signUpUrl="/sign-up"
//           />
//         </div>

//         {/* Additional Info */}
//         <div className="text-center space-y-4">
//           <div className="text-sm text-gray-600">
//             Don't have an account?{' '}
//             <Link href="/sign-up" className="font-medium text-blue-600 hover:text-blue-700 transition-colors">
//               Sign up for free
//             </Link>
//           </div>
          
//           {/* Features Preview */}
//           <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-gray-800 mb-2">Why sign in?</h3>
//             <div className="space-y-2 text-sm text-gray-600">
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Track your learning progress</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Unlock courses sequentially</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Earn completion certificates</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Access across all devices</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center">
//           <div className="text-xs text-gray-500">
//             By signing in, you agree to our{' '}
//             <Link href="/terms" className="text-blue-600 hover:text-blue-700">
//               Terms of Service
//             </Link>{' '}
//             and{' '}
//             <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
//               Privacy Policy
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }



'use client'

import { SignIn, useUser, useAuth } from '@clerk/nextjs'
import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'

export default function SignInPage() {
  const { user, isSignedIn, isLoaded } = useUser();
  const { getToken } = useAuth(); // Use useAuth for getToken method
  const router = useRouter();

  // 🔥 FIXED: API integration to match your backend exactly
  useEffect(() => {
    const syncUserAfterSignIn = async () => {
      if (!isLoaded || !isSignedIn || !user) return;

      try {
        const token = await getToken(); // Use getToken from useAuth
        
        // 🔧 FIXED: Send only the data your backend expects
        const response = await axios.post('http://localhost:5000/api/users/sync', {
          clerkId: user.id, // Your backend expects 'clerkId' (not 'clerkUserId')
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'New User', // Combined name
          email: user.primaryEmailAddress?.emailAddress || `${user.id}@temp.com` // Fallback email
          // Removed: firstName, lastName, profileImageUrl (your backend doesn't use these)
        }, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log('✅ User synced from sign-in page:', response.data);
        
        // Store sync status
        sessionStorage.setItem(`userSynced_${user.id}`, 'true');
        
        // Redirect to test module after successful sync
        setTimeout(() => {
          router.push('/test-module');
        }, 1000);
        
      } catch (error: any) { // Fix TypeScript error by typing as 'any'
        console.error('❌ Failed to sync user from sign-in:', error);
        // Still redirect even if sync fails
        setTimeout(() => {
          router.push('/test-module');
        }, 1000);
      }
    };

    syncUserAfterSignIn();
  }, [isLoaded, isSignedIn, user, router, getToken]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
            <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-600">
            Sign in to continue your learning journey
          </p>
          
          {/* Show sync status after sign in */}
          {isSignedIn && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 text-sm font-medium">
                  Welcome {user?.firstName}! Syncing your account...
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Clerk Sign In Component */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <SignIn 
            appearance={{
              elements: {
                rootBox: "mx-auto",
                card: "shadow-none border-none bg-transparent",
                headerTitle: "hidden",
                headerSubtitle: "hidden",
                socialButtonsBlockButton: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium",
                socialButtonsBlockButtonText: "font-medium",
                dividerLine: "bg-gray-300",
                dividerText: "text-gray-500 font-medium",
                formFieldLabel: "text-gray-700 font-medium",
                formFieldInput: "border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg",
                formButtonPrimary: "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200",
                footerActionLink: "text-blue-600 hover:text-blue-700",
                identityPreviewText: "text-gray-600",
                identityPreviewEditButton: "text-blue-600 hover:text-blue-700",
                formResendCodeLink: "text-blue-600 hover:text-blue-700",
                otpCodeFieldInput: "border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md",
                formFieldErrorText: "text-red-600 text-sm",
                alertClerkError: "text-red-600 bg-red-50 border border-red-200 rounded-lg",
                backButton: "text-blue-600 hover:text-blue-700",
                navbar: "hidden"
              },
              layout: {
                socialButtonsPlacement: "top",
                socialButtonsVariant: "blockButton",
                termsPageUrl: "/terms",
                privacyPageUrl: "/privacy"
              }
            }}
            redirectUrl="/test-module"
            signUpUrl="/sign-up"
          />
        </div>

        {/* Additional Info */}
        <div className="text-center space-y-4">
          <div className="text-sm text-gray-600">
            Don't have an account?{' '}
            <Link href="/sign-up" className="font-medium text-blue-600 hover:text-blue-700 transition-colors">
              Sign up for free
            </Link>
          </div>
          
          {/* Features Preview */}
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-2">Why sign in?</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Track your learning progress</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Unlock courses sequentially</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Earn completion certificates</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Access across all devices</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <div className="text-xs text-gray-500">
            By signing in, you agree to our{' '}
            <Link href="/terms" className="text-blue-600 hover:text-blue-700">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}




// 'use client'

// import { useState } from 'react'
// import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'
// import { auth, db } from '@/lib/firebase' // You'll need to create this config file
// import { doc, setDoc, getDoc } from 'firebase/firestore'
// import { useRouter } from 'next/navigation'
// import Link from 'next/link'

// export default function SignInPage() {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const router = useRouter()

//   // Save user to Firestore when they sign in
//   const saveUserToFirestore = async (user: any) => {
//     try {
//       const userRef = doc(db, 'users', user.uid)
//       const userSnap = await getDoc(userRef)
      
//       // Only create if user doesn't exist
//       if (!userSnap.exists()) {
//         await setDoc(userRef, {
//           uid: user.uid,
//           email: user.email,
//           displayName: user.displayName || '',
//           photoURL: user.photoURL || '',
//           createdAt: new Date(),
//           lastSignIn: new Date(),
//         })
//       } else {
//         // Update last sign in
//         await setDoc(userRef, {
//           lastSignIn: new Date(),
//         }, { merge: true })
//       }
//     } catch (error) {
//       console.error('Error saving user to Firestore:', error)
//     }
//   }

//   const handleEmailSignIn = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       const userCredential = await signInWithEmailAndPassword(auth, email, password)
//       await saveUserToFirestore(userCredential.user)
//       router.push('/test-module')
//     } catch (error: any) {
//       setError(error.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleGoogleSignIn = async () => {
//     setLoading(true)
//     setError('')

//     try {
//       const provider = new GoogleAuthProvider()
//       const userCredential = await signInWithPopup(auth, provider)
//       await saveUserToFirestore(userCredential.user)
//       router.push('/test-module')
//     } catch (error: any) {
//       setError(error.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md w-full space-y-8">
//         {/* Header Section */}
//         <div className="text-center">
//           <div className="mx-auto h-16 w-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
//             <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
//             </svg>
//           </div>
//           <h2 className="text-3xl font-bold text-gray-900 mb-2">
//             Welcome Back
//           </h2>
//           <p className="text-gray-600">
//             Sign in to continue your learning journey
//           </p>
//         </div>

//         {/* Firebase Sign In Form */}
//         <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
//           <form onSubmit={handleEmailSignIn} className="space-y-6">
//             {/* Error Message */}
//             {error && (
//               <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
//                 {error}
//               </div>
//             )}

//             {/* Google Sign In Button */}
//             <button
//               type="button"
//               onClick={handleGoogleSignIn}
//               disabled={loading}
//               className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 hover:bg-gray-50 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
//                 <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                 <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                 <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                 <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//               </svg>
//               Continue with Google
//             </button>

//             {/* Divider */}
//             <div className="relative">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-gray-300" />
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-2 bg-white text-gray-500 font-medium">Or continue with email</span>
//               </div>
//             </div>

//             {/* Email Input */}
//             <div>
//               <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
//                 Email address
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 autoComplete="email"
//                 required
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                 placeholder="Enter your email"
//               />
//             </div>

//             {/* Password Input */}
//             <div>
//               <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
//                 Password
//               </label>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 autoComplete="current-password"
//                 required
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                 placeholder="Enter your password"
//               />
//             </div>

//             {/* Forgot Password Link */}
//             <div className="text-right">
//               <Link href="/forgot-password" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
//                 Forgot your password?
//               </Link>
//             </div>

//             {/* Sign In Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//             >
//               {loading ? (
//                 <div className="flex items-center justify-center">
//                   <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                   Signing in...
//                 </div>
//               ) : (
//                 'Sign in'
//               )}
//             </button>
//           </form>
//         </div>

//         {/* Additional Info */}
//         <div className="text-center space-y-4">
//           <div className="text-sm text-gray-600">
//             Don't have an account?{' '}
//             <Link href="/sign-up" className="font-medium text-blue-600 hover:text-blue-700 transition-colors">
//               Sign up for free
//             </Link>
//           </div>
          
//           {/* Features Preview */}
//           <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
//             <h3 className="font-semibold text-gray-800 mb-2">Why sign in?</h3>
//             <div className="space-y-2 text-sm text-gray-600">
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Track your learning progress</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Unlock courses sequentially</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Earn completion certificates</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//                 <span>Access across all devices</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center">
//           <div className="text-xs text-gray-500">
//             By signing in, you agree to our{' '}
//             <Link href="/terms" className="text-blue-600 hover:text-blue-700">
//               Terms of Service
//             </Link>{' '}
//             and{' '}
//             <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
//               Privacy Policy
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }