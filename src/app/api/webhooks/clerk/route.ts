// import { Webhook } from 'svix'
// import { NextRequest } from 'next/server'
// import { WebhookEvent } from '@clerk/nextjs/server'
// import { MongoClient, Db } from 'mongodb'

// // MongoDB connection
// let cachedClient: MongoClient | null = null;
// let cachedDb: Db | null = null;

// async function connectToDatabase() {
//   if (cachedClient && cachedDb) {
//     return { client: cachedClient, db: cachedDb };
//   }

//   const client = new MongoClient(process.env.MONGODB_URI as string);
//   await client.connect();
  
//   const db = client.db(process.env.MONGODB_DB_NAME || 'learning-platform');
  
//   cachedClient = client;
//   cachedDb = db;
  
//   return { client, db };
// }

// export async function POST(req: NextRequest) {
//   console.log('📥 Webhook received');
  
//   // Get the headers using NextRequest
//   const svix_id = req.headers.get("svix-id")
//   const svix_timestamp = req.headers.get("svix-timestamp")
//   const svix_signature = req.headers.get("svix-signature")

//   // If there are no headers, error out
//   if (!svix_id || !svix_timestamp || !svix_signature) {
//     console.error('❌ Missing svix headers');
//     return new Response('Error occurred -- no svix headers', {
//       status: 400
//     })
//   }

//   // Get the body
//   const payload = await req.text()
//   const body = JSON.parse(payload)

//   // Get the Webhook secret from environment variables
//   const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

//   if (!WEBHOOK_SECRET) {
//     console.error('❌ Missing CLERK_WEBHOOK_SECRET');
//     throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env.local')
//   }

//   // Create a new Svix instance with your secret.
//   const wh = new Webhook(WEBHOOK_SECRET)

//   let evt: WebhookEvent

//   // Verify the payload with the headers
//   try {
//     evt = wh.verify(payload, {
//       "svix-id": svix_id,
//       "svix-timestamp": svix_timestamp,
//       "svix-signature": svix_signature,
//     }) as WebhookEvent
//   } catch (err) {
//     console.error('❌ Error verifying webhook:', err)
//     return new Response('Error occurred', {
//       status: 400
//     })
//   }

//   // Handle the webhook
//   const eventType = evt.type
//   console.log(`🔔 Webhook event type: ${eventType}`);

//   if (eventType === 'user.created') {
//     const { id, email_addresses, first_name, last_name, image_url, created_at } = evt.data
    
//     console.log(`👤 Creating new user: ${email_addresses[0].email_address}`);
    
//     try {
//       const { db } = await connectToDatabase();
      
//       // Save user to MongoDB
//       const user = await db.collection('users').insertOne({
//         clerkId: id,                           // ← This is the userId your frontend uses
//         email: email_addresses[0].email_address,
//         firstName: first_name || '',
//         lastName: last_name || '',
//         imageUrl: image_url || '',
//         createdAt: new Date(created_at),
//         updatedAt: new Date(),
//         lastSignIn: new Date(),
//         // Additional fields for learning platform
//         enrolledCourses: [],
//         completedCourses: [],
//         totalProgress: 0,
//         certificatesEarned: 0,
//         isActive: true
//       });

//       console.log(`✅ User saved to MongoDB with ID: ${user.insertedId}`);
      
//     } catch (error) {
//       console.error('❌ Error saving user to MongoDB:', error);
//       return new Response('Error saving user', { status: 500 });
//     }
//   }

//   if (eventType === 'user.updated') {
//     const { id, email_addresses, first_name, last_name, image_url } = evt.data
    
//     console.log(`🔄 Updating user: ${email_addresses[0].email_address}`);
    
//     try {
//       const { db } = await connectToDatabase();
      
//       // Update user in MongoDB
//       const result = await db.collection('users').updateOne(
//         { clerkId: id },                      // ← Match by clerkId (same as frontend userId)
//         { 
//           $set: {
//             email: email_addresses[0].email_address,
//             firstName: first_name || '',
//             lastName: last_name || '',
//             imageUrl: image_url || '',
//             updatedAt: new Date(),
//           }
//         }
//       );

//       if (result.modifiedCount > 0) {
//         console.log(`✅ User updated in MongoDB`);
//       } else {
//         console.log(`⚠️ No user found to update with clerkId: ${id}`);
//       }
      
//     } catch (error) {
//       console.error('❌ Error updating user in MongoDB:', error);
//       return new Response('Error updating user', { status: 500 });
//     }
//   }

//   if (eventType === 'session.created') {
//     const { user_id } = evt.data
    
//     console.log(`🔐 User signed in: ${user_id}`);
    
//     try {
//       const { db } = await connectToDatabase();
      
//       // Update last sign in time
//       await db.collection('users').updateOne(
//         { clerkId: user_id },                // ← Match by clerkId
//         { 
//           $set: {
//             lastSignIn: new Date(),
//           }
//         }
//       );

//       console.log(`✅ Last sign-in updated for user: ${user_id}`);
      
//     } catch (error) {
//       console.error('❌ Error updating last sign-in:', error);
//       // Don't return error for this, it's not critical
//     }
//   }

//   if (eventType === 'user.deleted') {
//     const { id } = evt.data
    
//     console.log(`🗑️ Deleting user: ${id}`);
    
//     try {
//       const { db } = await connectToDatabase();
      
//       // Delete user and all related data
//       await Promise.all([
//         db.collection('users').deleteOne({ clerkId: id }),
//         db.collection('userProgress').deleteMany({ userId: id }),
//         db.collection('assessmentAttempts').deleteMany({ userId: id })
//       ]);

//       console.log(`✅ User and related data deleted from MongoDB: ${id}`);
      
//     } catch (error) {
//       console.error('❌ Error deleting user from MongoDB:', error);
//       return new Response('Error deleting user', { status: 500 });
//     }
//   }

//   console.log(`✅ Webhook processed successfully`);
//   return new Response('', { status: 200 });
// }


import { Webhook } from 'svix'
import { NextRequest } from 'next/server'
import { WebhookEvent } from '@clerk/nextjs/server'

export async function POST(req: NextRequest) {
  console.log('📥 Webhook received');
  
  // Get the headers
  const svix_id = req.headers.get("svix-id")
  const svix_timestamp = req.headers.get("svix-timestamp")
  const svix_signature = req.headers.get("svix-signature")

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error('❌ Missing svix headers');
    return new Response('Error occurred -- no svix headers', {
      status: 400
    })
  }

  // Get the body
  const payload = await req.text()
  const body = JSON.parse(payload)

  // Get the Webhook secret from environment variables
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    console.error('❌ Missing CLERK_WEBHOOK_SECRET');
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env.local')
  }

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET)

  let evt: WebhookEvent

  // Verify the payload with the headers
  try {
    evt = wh.verify(payload, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('❌ Error verifying webhook:', err)
    return new Response('Error occurred', {
      status: 400
    })
  }

  // Handle the webhook
  const eventType = evt.type
  console.log(`🔔 Webhook event type: ${eventType}`);

  // ⬇️ YOUR BACKEND API ENDPOINTS ⬇️
  const BACKEND_BASE_URL = 'http://localhost:5000'; // Your backend URL
  const BACKEND_API_KEY = process.env.BACKEND_API_KEY; // Optional, if you have backend auth

  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name, image_url, created_at } = evt.data
    
    console.log(`👤 Creating new user: ${email_addresses[0].email_address}`);
    
    try {
      // Call your existing backend API endpoint
      const response = await fetch(`${BACKEND_BASE_URL}/api/users/webhook-create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(BACKEND_API_KEY && { 'Authorization': `Bearer ${BACKEND_API_KEY}` })
        },
        body: JSON.stringify({
          clerkId: id,                              // ← This becomes the userId in your backend
          name: `${first_name || ''} ${last_name || ''}`.trim() || 'User',
          email: email_addresses[0].email_address,
          createdAt: created_at,
        })
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Backend API error: ${response.status} - ${errorData}`);
      }

      const result = await response.json();
      console.log(`✅ User created via backend API:`, result);
      
    } catch (error) {
      console.error('❌ Error calling backend API to create user:', error);
      return new Response('Error creating user via backend', { status: 500 });
    }
  }

  if (eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name, image_url } = evt.data
    
    console.log(`🔄 Updating user: ${email_addresses[0].email_address}`);
    
    try {
      // Call your backend API to update user
      const response = await fetch(`${BACKEND_BASE_URL}/api/users/webhook-update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(BACKEND_API_KEY && { 'Authorization': `Bearer ${BACKEND_API_KEY}` })
        },
        body: JSON.stringify({
          clerkId: id,                              // ← Find user by this clerkId
          name: `${first_name || ''} ${last_name || ''}`.trim() || 'User',
          email: email_addresses[0].email_address,
        })
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Backend API error: ${response.status} - ${errorData}`);
      }

      console.log(`✅ User updated via backend API`);
      
    } catch (error) {
      console.error('❌ Error calling backend API to update user:', error);
      return new Response('Error updating user via backend', { status: 500 });
    }
  }

  if (eventType === 'user.deleted') {
    const { id } = evt.data
    
    console.log(`🗑️ Deleting user: ${id}`);
    
    try {
      // Call your backend API to delete user
      const response = await fetch(`${BACKEND_BASE_URL}/api/users/webhook-delete`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(BACKEND_API_KEY && { 'Authorization': `Bearer ${BACKEND_API_KEY}` })
        },
        body: JSON.stringify({
          clerkId: id                               // ← Delete user with this clerkId
        })
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Backend API error: ${response.status} - ${errorData}`);
      }

      console.log(`✅ User deleted via backend API: ${id}`);
      
    } catch (error) {
      console.error('❌ Error calling backend API to delete user:', error);
      return new Response('Error deleting user via backend', { status: 500 });
    }
  }

  console.log(`✅ Webhook processed successfully`);
  return new Response('', { status: 200 });
}