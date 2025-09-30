# Social Connect - Nền tảng Mạng Xã Hội

Một nền tảng mạng xã hội hiện đại được xây dựng với Next.js, lấy cảm hứng từ Threads với thiết kế tối giản và chuyên nghiệp.

## Tính năng

### Đã hoàn thành
- ✅ **Authentication System**: Đăng ký, đăng nhập, quên mật khẩu, JWT token management
- ✅ **Feed & Posts**: Tạo bài viết, infinite scroll, like/unlike, privacy settings
- ✅ **User Profiles**: Xem profile, upload avatar, chỉnh sửa thông tin
- ✅ **Friend Management**: Gửi/chấp nhận/từ chối lời mời kết bạn, tìm kiếm người dùng
- ✅ **Comments System**: Bình luận, trả lời bình luận (nested), like comments
- ✅ **Real-time Chat**: Tin nhắn real-time với SignalR
- ✅ **Real-time Notifications**: Thông báo real-time cho likes, comments, friend requests

## Cấu trúc Project

\`\`\`
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, register)
│   ├── messages/                 # Chat pages
│   ├── notifications/            # Notifications page
│   ├── posts/                    # Post detail pages
│   ├── profile/                  # User profile pages
│   ├── search/                   # Search & friend requests
│   ├── settings/                 # User settings
│   └── page.tsx                  # Home feed
├── components/                   # React components
│   ├── chat/                     # Chat components
│   ├── comments/                 # Comment components
│   ├── layout/                   # Layout components (nav, app-layout)
│   ├── notifications/            # Notification components
│   ├── posts/                    # Post components
│   ├── ui/                       # shadcn/ui components
│   └── users/                    # User components
├── contexts/                     # React contexts
│   ├── auth-context.tsx          # Authentication state
│   ├── chat-context.tsx          # Chat SignalR connection
│   └── notification-context.tsx  # Notification SignalR connection
├── hooks/                        # Custom React hooks
│   ├── use-infinite-scroll.ts    # Infinite scroll hook
│   ├── use-mobile.tsx            # Mobile detection
│   └── use-toast.ts              # Toast notifications
├── lib/                          # Utilities & services
│   ├── api-client.ts             # API client wrapper
│   ├── auth.ts                   # Auth service
│   ├── chat.ts                   # Chat service
│   ├── comments.ts               # Comments service
│   ├── env.ts                    # Environment config
│   ├── friendships.ts            # Friendships service
│   ├── notifications.ts          # Notifications service
│   ├── posts.ts                  # Posts service
│   ├── signalr.ts                # SignalR connection manager
│   ├── types.ts                  # TypeScript types
│   ├── users.ts                  # Users service
│   └── utils.ts                  # Utility functions
└── globals.css                   # Global styles & theme
\`\`\`

## Cài đặt

### Yêu cầu
- Node.js 18+
- Backend API đang chạy (xem API document)

### Bước 1: Clone và cài đặt dependencies

\`\`\`bash
npm install
\`\`\`

### Bước 2: Cấu hình Environment Variables

Tạo file `.env.local`:

\`\`\`env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/v1
NEXT_PUBLIC_SIGNALR_HUB_URL=http://localhost:5000
\`\`\`

### Bước 3: Chạy development server

\`\`\`bash
npm run dev
\`\`\`

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

## Công nghệ sử dụng

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Real-time**: SignalR (@microsoft/signalr)
- **Date formatting**: date-fns
- **Icons**: Lucide React

## API Integration

Project này tích hợp với backend API theo document đã cung cấp:

- **Base URL**: `/v1`
- **Authentication**: JWT Bearer Token
- **Response Pattern**: ApiResponse, PaginatedApiResponse, CursorApiResponse
- **SignalR Hubs**: ChatHub, NotificationHub, FeedHub

### Các endpoint chính:
- `/auth/*` - Authentication
- `/users/*` - User management
- `/posts/*` - Posts & feed
- `/comments/*` - Comments
- `/friendships/*` - Friend management
- `/chat/*` - Messaging
- `/notifications/*` - Notifications

## Thiết kế

### Theme
- **Dark mode first**: Thiết kế tối ưu cho dark mode
- **Color palette**: Monochrome với accent colors tinh tế
- **Typography**: Geist Sans & Geist Mono
- **Layout**: Mobile-first, responsive design

### Design Principles
- Minimalist & clean interface (inspired by Threads)
- Focus on content
- Smooth interactions & animations
- Consistent spacing & typography
- Accessible UI components

## Tính năng nổi bật

### 1. Infinite Scroll
- Tự động load thêm posts khi scroll
- Sử dụng Intersection Observer API
- Cursor-based pagination

### 2. Real-time Updates
- SignalR connections cho chat và notifications
- Automatic reconnection
- Optimistic UI updates

### 3. Nested Comments
- Hỗ trợ trả lời bình luận (2 levels)
- Like/unlike comments
- Edit/delete own comments

### 4. Friend Management
- Search users
- Send/accept/decline friend requests
- View friendship status

### 5. Professional Structure
- Separation of concerns
- Reusable components
- Type-safe with TypeScript
- Easy to maintain and extend

## Bảo trì & Mở rộng

### Thêm tính năng mới
1. Tạo service trong `lib/` cho API calls
2. Tạo components trong `components/`
3. Tạo pages trong `app/`
4. Cập nhật types trong `lib/types.ts`

### Debugging
- Sử dụng `console.log("[v0] ...")` để debug
- Check browser console cho SignalR connection status
- Verify API responses trong Network tab

## Lưu ý

- Đảm bảo backend API đang chạy trước khi start frontend
- SignalR connections cần JWT token hợp lệ
- Environment variables phải được set đúng
- Một số tính năng cần authentication

## License

MIT
\`\`\`

```json file="" isHidden
