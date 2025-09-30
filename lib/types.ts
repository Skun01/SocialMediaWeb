// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  statusCode: number
  message: string
  data: T | null
  errors: string[] | null
  timestamp: string
  traceId: string
}

export interface PaginatedApiResponse<T = any> extends ApiResponse<T[]> {
  pagination: {
    totalCount: number
    pageNumber: number
    pageSize: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

export interface CursorApiResponse<T = any> extends ApiResponse<T[]> {
  cursor: {
    nextCursor: string | null
    hasNextPage: boolean
  }
}

// User Types
export interface UserResponse {
  id: string
  userName: string
  email: string
  firstName: string
  lastName: string
  dateOfBirth: string | null
  gender: "Male" | "Female" | "Other"
  profilePictureUrl: string | null
  isEmailVerified: boolean
  role: "User" | "Moderator" | "Admin"
}

// Post Types
export interface PostFileResponse {
  id: string
  url: string
  fileSizeBytes: number
  mimeType: string
}

export interface PostResponse {
  id: string
  authorId: string
  authorName: string
  authorAvatar: string | null
  content: string
  privacy: "Public" | "Friends" | "OnlyMe"
  likeCount: number
  isLikedByMe: boolean
  commentCount: number
  files: PostFileResponse[]
  createdAt: string
  updatedAt: string
}

// Comment Types
export interface CommentResponse {
  id: string
  postId: string
  userId: string
  userName?: string
  userAvatar?: string | null
  parentCommentId: string | null
  content: string
  createdAt: string
  updatedAt: string
  likeCount: number
  replyCount: number
}

// Friendship Types
export interface FriendshipStatusResponse {
  status: "None" | "Friend" | "RequestSent" | "RequestReceived"
  message: string
}

// Notification Types
export interface NotificationResponse {
  id: string
  triggeredByUser: UserResponse
  type: "NewPostCreated" | "NewLikeOnPost" | "NewCommentOnPost" | "NewFriendRequest" | "FriendRequestAccepted"
  message: string
  link: string
  isRead: boolean
  createdAt: string
}

// Chat Types
export interface MessageResponse {
  id: string
  content: string
  timestamp: string
  parentMessageId: string | null
  senderId: string
}

export interface ConversationResponse {
  id: string
  displayName: string
  type: "OneToOne" | "Group"
  lastMessage: MessageResponse | null
}

// Request Types
export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  userName: string
  email: string
  password: string
  firstName: string
  lastName: string
  dateOfBirth?: string
  gender: "Male" | "Female" | "Other"
  profilePictureUrl?: string
}

export interface CreatePostRequest {
  content: string
  privacy: "Public" | "Friends" | "OnlyMe"
}

export interface UpdatePostRequest {
  content: string
  privacy: "Public" | "Friends" | "OnlyMe"
}

export interface CreateCommentRequest {
  content: string
}

export interface UpdateCommentRequest {
  content: string
}
