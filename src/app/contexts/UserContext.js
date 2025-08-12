'use client'
import { createContext, useContext } from 'react';
import { useUser as useClerkUser } from '@clerk/nextjs';

const UserContext = createContext();

export const useUser = () => {
  // Use Clerk's useUser hook
  const { user: clerkUser, isLoaded, isSignedIn } = useClerkUser();
  
  if (!isLoaded) {
    return {
      user: null,
      isLoading: true,
      loginUser: () => {},
      logoutUser: () => {}
    };
  }

  if (!isSignedIn || !clerkUser) {
    // Create anonymous user for non-signed in users
    const anonymousUser = {
      id: 'anonymous_user',
      name: 'Guest User',
      email: null,
      isAnonymous: true
    };

    return {
      user: anonymousUser,
      isLoading: false,
      loginUser: () => {},
      logoutUser: () => {}
    };
  }

  // Transform Clerk user to our user format
  const transformedUser = {
    id: clerkUser.id,
    name: clerkUser.fullName || clerkUser.firstName || 'User',
    email: clerkUser.primaryEmailAddress?.emailAddress || null,
    isAnonymous: false
  };

  return {
    user: transformedUser,
    isLoading: false,
    loginUser: () => {}, // Handled by Clerk
    logoutUser: () => {} // Handled by Clerk
  };
};

// Optional: You can still provide a context if needed for other purposes
export const UserProvider = ({ children }) => {
  return (
    <UserContext.Provider value={{}}>
      {children}
    </UserContext.Provider>
  );
};
