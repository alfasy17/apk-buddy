import { supabase } from './supabase'

// ============================================
// POSTS OPERATIONS
// ============================================

export async function createPost(userId: string, caption: string, imageUrl: string) {
  const { data, error } = await supabase
    .from('posts')
    .insert([{ user_id: userId, caption, image_url: imageUrl }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getPosts(limit = 20) {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      users (name, username, avatar_url)
    `)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) throw error
  return data
}

export async function getUserPosts(userId: string) {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function deletePost(postId: string) {
  const { error } = await supabase
    .from('posts')
    .delete()
    .eq('id', postId)

  if (error) throw error
}

// ============================================
// LIKES OPERATIONS
// ============================================

export async function likePost(userId: string, postId: string) {
  const { error } = await supabase
    .from('likes')
    .insert([{ user_id: userId, post_id: postId }])

  if (error) throw error
}

export async function unlikePost(userId: string, postId: string) {
  const { error } = await supabase
    .from('likes')
    .delete()
    .eq('user_id', userId)
    .eq('post_id', postId)

  if (error) throw error
}

export async function checkIfLiked(userId: string, postId: string) {
  const { data, error } = await supabase
    .from('likes')
    .select('id')
    .eq('user_id', userId)
    .eq('post_id', postId)
    .single()

  return !!data
}

// ============================================
// COMMENTS OPERATIONS
// ============================================

export async function addComment(userId: string, postId: string, content: string) {
  const { data, error } = await supabase
    .from('comments')
    .insert([{ user_id: userId, post_id: postId, content }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getComments(postId: string) {
  const { data, error } = await supabase
    .from('comments')
    .select(`
      *,
      users (name, username, avatar_url)
    `)
    .eq('post_id', postId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

// ============================================
// STORIES OPERATIONS
// ============================================

export async function createStory(userId: string, imageUrl: string) {
  const { data, error } = await supabase
    .from('stories')
    .insert([{ user_id: userId, image_url: imageUrl }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getActiveStories() {
  const { data, error } = await supabase
    .from('stories')
    .select(`
      *,
      users (name, username, avatar_url)
    `)
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getUserStories(userId: string) {
  const { data, error } = await supabase
    .from('stories')
    .select('*')
    .eq('user_id', userId)
    .gt('expires_at', new Date().toISOString())
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// ============================================
// MESSAGES OPERATIONS
// ============================================

export async function sendMessage(senderId: string, receiverId: string, content: string) {
  const { data, error } = await supabase
    .from('messages')
    .insert([{ sender_id: senderId, receiver_id: receiverId, content }])
    .select()
    .single()

  if (error) throw error
  return data
}

export async function getMessages(userId1: string, userId2: string) {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .or(`and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1})`)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function markMessageAsRead(messageId: string) {
  const { error } = await supabase
    .from('messages')
    .update({ read: true })
    .eq('id', messageId)

  if (error) throw error
}

// ============================================
// FOLLOW OPERATIONS
// ============================================

export async function followUser(followerId: string, followingId: string) {
  const { error } = await supabase
    .from('follows')
    .insert([{ follower_id: followerId, following_id: followingId }])

  if (error) throw error
}

export async function unfollowUser(followerId: string, followingId: string) {
  const { error } = await supabase
    .from('follows')
    .delete()
    .eq('follower_id', followerId)
    .eq('following_id', followingId)

  if (error) throw error
}

export async function checkIfFollowing(followerId: string, followingId: string) {
  const { data } = await supabase
    .from('follows')
    .select('id')
    .eq('follower_id', followerId)
    .eq('following_id', followingId)
    .single()

  return !!data
}

export async function getFollowers(userId: string) {
  const { data, error } = await supabase
    .from('follows')
    .select(`
      follower_id,
      users!follows_follower_id_fkey (name, username, avatar_url)
    `)
    .eq('following_id', userId)

  if (error) throw error
  return data
}

export async function getFollowing(userId: string) {
  const { data, error } = await supabase
    .from('follows')
    .select(`
      following_id,
      users!follows_following_id_fkey (name, username, avatar_url)
    `)
    .eq('follower_id', userId)

  if (error) throw error
  return data
}

// ============================================
// USER OPERATIONS
// ============================================

export async function updateUserProfile(userId: string, updates: {
  name?: string
  username?: string
  bio?: string
  avatar_url?: string
}) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function searchUsers(query: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .or(`name.ilike.%${query}%,username.ilike.%${query}%`)
    .limit(20)

  if (error) throw error
  return data
}

// ============================================
// STORAGE OPERATIONS
// ============================================

export async function uploadAvatar(userId: string, file: File) {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(fileName, file)

  if (uploadError) throw uploadError

  const { data } = supabase.storage
    .from('avatars')
    .getPublicUrl(fileName)

  return data.publicUrl
}

export async function uploadPostImage(userId: string, file: File) {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('posts')
    .upload(fileName, file)

  if (uploadError) throw uploadError

  const { data } = supabase.storage
    .from('posts')
    .getPublicUrl(fileName)

  return data.publicUrl
}

export async function uploadStoryImage(userId: string, file: File) {
  const fileExt = file.name.split('.').pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('stories')
    .upload(fileName, file)

  if (uploadError) throw uploadError

  const { data } = supabase.storage
    .from('stories')
    .getPublicUrl(fileName)

  return data.publicUrl
}

// ============================================
// REALTIME SUBSCRIPTIONS
// ============================================

export function subscribeToMessages(userId: string, callback: (message: any) => void) {
  return supabase
    .channel('messages')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `receiver_id=eq.${userId}`
      },
      callback
    )
    .subscribe()
}

export function subscribeToNewPosts(callback: (post: any) => void) {
  return supabase
    .channel('posts')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'posts'
      },
      callback
    )
    .subscribe()
}
