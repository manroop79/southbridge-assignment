# Modern Agent UI

A production-quality frontend application featuring an intelligent chat interface with streaming AI responses and an interactive file viewer. Built as a take-home assignment to showcase modern React/TypeScript development practices.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue) ![React](https://img.shields.io/badge/React-18.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8)

## 📸 Screenshots

### Desktop View - Split Panel Layout
![Desktop View](./public/image-1.png)
*Full-featured desktop interface with chat panel and file viewer side-by-side*

### Chat Interface with Streaming
![Chat Interface](./public/image-2.png)
*Real-time token streaming simulation with reasoning and assistant messages*

### File Viewer with Syntax Highlighting
![File Viewer](./public/image-3.png)
*Monaco Editor powered code viewer with syntax highlighting and file tree navigation*

### Mobile Responsive Design
![Mobile View](./public/image-4.png)
*Fully responsive mobile interface with tab-based navigation*

## 🎯 Features

### Chat Interface
- **Token-by-token streaming simulation** - Realistic AI response streaming with word-by-word display
- **Multiple message types** - User messages, assistant responses, and internal reasoning displays
- **Smart scroll behavior** - Auto-scrolls to bottom for new messages, with manual override
- **"Scroll to latest" button** - Appears when user scrolls up, enabling quick return to bottom
- **Copy-to-clipboard** - Hover over messages to copy content
- **Keyboard shortcuts** - Cmd/Ctrl+K to focus input
- **Toast notifications** - Beautiful feedback for user actions
- **Beautiful, responsive design** - Gradient backgrounds, glassmorphic effects, smooth animations

### File Viewer
- **Hierarchical file tree** - Expandable/collapsible directory structure with search
- **Syntax highlighting** - Powered by Monaco Editor (VS Code's editor)
- **Multiple file types** - TypeScript, JavaScript, Markdown, JSON support
- **Copy-to-clipboard** - One-click file content copying
- **File search** - Real-time filtering with auto-expand
- **Clean code display** - Optimized for readability with proper theming

### Technical Highlights
- **Production-ready architecture** - Clean component structure, custom hooks, type safety
- **EchoCode-style UI** - Modern dark theme with subtle gradients and micro-interactions
- **Fully responsive** - Works seamlessly on desktop, tablet, and mobile devices
- **Performance optimized** - React.memo, useMemo, efficient re-renders, lazy loading
- **Accessibility** - ARIA labels, keyboard navigation, reduced motion support

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (or compatible runtime)
- **npm**, **yarn**, or **pnpm** package manager

### Installation & Running

**Important:** All commands should be run from the `Southbridge AI` directory (project root).

1. **Install dependencies**
   ```bash
   npm install
   ```
   *This installs all required packages including Next.js, React, TypeScript, Tailwind CSS, Monaco Editor, and UI components.*

2. **Start the development server**
   ```bash
   npm run dev
   ```
   *The server will start on http://localhost:3000*

3. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

   You should see the Modern Agent UI with:
   - Chat panel on the left (desktop) or as a tab (mobile)
   - File viewer on the right (desktop) or as a tab (mobile)
   - Pre-populated sample messages demonstrating all features

### Building for Production

```bash
npm run build
npm start
```

The production build will be optimized and ready for deployment.

## 🏗️ Project Structure

```
Southbridge AI/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout with ToastProvider
│   ├── page.tsx           # Main application page
│   └── not-found.tsx      # 404 page
├── components/            # React components
│   ├── ui/               # Reusable UI primitives
│   │   ├── button.tsx
│   │   ├── scroll-area.tsx
│   │   └── toast.tsx
│   ├── ChatPanel.tsx     # Main chat container
│   ├── MessageBubble.tsx # Individual message display
│   ├── ChatInput.tsx     # Message input with auto-resize
│   ├── FileViewer.tsx    # File viewer container
│   ├── FileTree.tsx      # Recursive file tree
│   └── FileContent.tsx   # File content with Monaco
├── hooks/                # Custom React hooks
│   ├── useChat.ts        # Chat state & streaming logic
│   ├── useStreamingSimulation.ts  # Token streaming
│   └── useScrollStickToBottom.ts  # Smart scroll behavior
├── lib/                  # Utilities and data
│   ├── types.ts          # TypeScript type definitions
│   ├── utils.ts          # Helper functions
│   └── mock-data.ts      # Sample messages & file tree
├── public/               # Static assets
│   ├── image-1.png       # Screenshot 1
│   ├── image-2.png       # Screenshot 2
│   ├── image-3.png       # Screenshot 3
│   └── image-4.png       # Screenshot 4
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── README.md             # This file
```

## 💡 Key Features Explained

### Token Streaming Simulation

The application simulates realistic AI streaming by breaking text into words and displaying them gradually:

```typescript
const { startStreaming } = useStreamingSimulation();

startStreaming({
  fullText: "Hello, I'm an AI assistant...",
  onChunk: (partial, tokens) => {
    // Update message content as it streams
  },
  onComplete: () => {
    // Mark streaming as complete
  },
  delayMs: 20  // Milliseconds between words
});
```

### Smart Scroll Behavior

The scroll-to-bottom feature intelligently tracks user position:

- **Auto-scroll**: If user is at bottom, new messages auto-scroll
- **Manual control**: If user scrolls up, layout stays stable
- **Scroll button**: Appears when not at bottom for easy navigation

### Message Types

Three distinct message roles with unique styling:

1. **User** - Blue gradient, right-aligned, with user icon
2. **Assistant** - Slate gradient with border, left-aligned, with bot icon
3. **Reasoning** - Purple-tinted, border, "internal" label, with brain icon

### Responsive Design

- **Desktop (≥1024px)**: Side-by-side split panel layout
- **Tablet/Mobile (<1024px)**: Tab-based navigation with full-screen views
- **Touch-optimized**: Larger tap targets, optimized spacing for mobile

## 🎨 Design System

### Color Palette
- **Background**: Slate 950 (`#020617`)
- **Primary**: Blue 600 (`#2563eb`)
- **Secondary**: Slate 800 (`#1e293b`)
- **Accent**: Purple/Emerald for reasoning/assistant
- **Borders**: White/10 opacity for subtle separation

### Typography
- **Sans-serif**: Inter (Google Fonts)
- **Monospace**: JetBrains Mono, Fira Code, Courier New (for code)

### Spacing & Layout
- Consistent 4px base unit (Tailwind's default)
- Rounded corners: 12px-16px for cards
- Responsive breakpoints: `sm` (640px), `md` (768px), `lg` (1024px)

## 🔧 Customization

### Adding Real AI Integration

The architecture is designed to easily swap mock streaming with real API calls:

1. Create `app/api/chat/route.ts`:
   ```typescript
   export async function POST(req: Request) {
     // Call OpenAI, Anthropic, etc.
     // Return streaming response
   }
   ```

2. Update `hooks/useChat.ts`:
   ```typescript
   const response = await fetch('/api/chat', {
     method: 'POST',
     body: JSON.stringify({ prompt })
   });
   
   const reader = response.body?.getReader();
   // Stream response chunks...
   ```

### Changing Theme Colors

Edit `app/globals.css` CSS variables:

```css
:root {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  /* ... other variables */
}
```

### Adding More File Types

Update `lib/mock-data.ts` and add to the `mockFileTree`:

```typescript
{
  id: 'new-file',
  name: 'script.py',
  type: 'file',
  language: 'python',
  content: 'def hello():\n    print("Hello")'
}
```

## 📱 Mobile Features

### Tab Navigation
- Switch between Chat and Files with smooth slide transitions
- Full-screen views for optimal mobile experience

### File Viewer
- Collapsible sidebar that auto-hides when file is selected
- Toggle button to show/hide file tree
- Optimized spacing and touch targets

### Chat Interface
- Compact header with icon-only buttons on small screens
- Responsive message bubbles (85% width on mobile)
- Optimized input area with smaller padding

## ⚡ Performance Optimizations

- **React.memo** - Prevents unnecessary re-renders of MessageBubble and FileContent
- **useMemo** - Memoizes expensive computations (message lists, filtered trees)
- **Code splitting** - Monaco Editor lazy-loaded to reduce initial bundle
- **Debounced scroll** - Uses requestAnimationFrame for smooth scrolling
- **Targeted updates** - Only streaming message re-renders during streaming

## 🤖 AI Assistance Disclosure

This project was developed with AI assistance from Anthropic's Claude (Sonnet 4.5) as part of a take-home assignment. The AI was used to:

- **Architecture & Planning**: Initial project structure, component breakdown, hook design
- **Code Generation**: Majority of TypeScript/React code, Tailwind styling, configuration files
- **Best Practices**: TypeScript typing, React patterns, accessibility considerations
- **Documentation**: README structure, inline code comments, architecture explanations

### Human Contributions
- Project requirements definition and specifications
- Design aesthetic choices (EchoCode-inspired theme)
- Feature prioritization and trade-offs
- Review and validation of AI-generated code
- Mobile optimization and spacing adjustments

The goal was to demonstrate how AI tools can be leveraged effectively for rapid, high-quality development while maintaining code clarity and production standards.

## 📝 Technical Decisions

### Why Next.js App Router?
- Modern React Server Components architecture
- Built-in optimizations (image, font, script loading)
- File-based routing with layouts
- Easy API routes for future backend integration

### Why Monaco Editor?
- Industry-standard (powers VS Code)
- Excellent TypeScript/JavaScript support
- Rich API for customization
- Active maintenance and community

### Why Mock Streaming?
- Demonstrates UI/UX patterns without requiring API keys
- Faster development iteration
- Easy to swap with real streaming later
- Suitable for portfolio/demo purposes

## 🐛 Known Limitations

- File tree is static (no file uploads or editing)
- Streaming is simulated (not connected to real AI)
- No message persistence (refreshing clears history)
- No user authentication or multi-user support

These are intentional simplifications for the take-home scope, but the architecture supports these features with minimal changes.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub repository
2. Import to Vercel: [vercel.com/new](https://vercel.com/new)
3. Configure build settings (defaults work)
4. Deploy!

### Environment Variables (for real AI)

If adding real AI endpoints:

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
```

Add these in Vercel dashboard under Settings → Environment Variables.

## 📜 License

MIT License - Feel free to use this project as a reference or starting point for your own applications.

## 🙏 Acknowledgments

- **Next.js** team for the excellent framework
- **Vercel** for shadcn/ui component patterns
- **Microsoft** for Monaco Editor
- **Lucide** for beautiful icons
- **Tailwind CSS** for utility-first styling

---

**Built with ❤️ for a real company take-home assignment**

For questions or feedback, please refer to the inline code comments or reach out to the repository maintainer.
