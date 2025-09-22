# Chrome Extension Design Guidelines

## Design Approach
**Reference-Based Approach**: Following modern productivity tools like Notion and Linear, with emphasis on clean interfaces and efficient workflows. The extension requires a professional, trustworthy appearance that integrates seamlessly with browser environments.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 85% 15% (deep navy blue)
- Background: 0 0% 98% (off-white)
- Surface: 0 0% 100% (pure white)
- Border: 220 15% 92% (light gray)
- Text: 220 25% 25% (dark charcoal)

**Dark Mode:**
- Primary: 220 85% 65% (bright blue)
- Background: 220 15% 8% (very dark blue-gray)
- Surface: 220 15% 12% (dark surface)
- Border: 220 15% 20% (medium gray)
- Text: 220 15% 85% (light gray)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Monospace**: JetBrains Mono for code/technical content
- **Sizes**: text-xs, text-sm, text-base, text-lg for hierarchy

### Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, h-8)
- Consistent 4-unit rhythm for most spacing
- 2-unit for tight spacing within components
- 6-8 units for section separation

### Component Library

**Navigation:**
- Compact sidebar with collapsible sections
- Tab-based navigation for main content areas
- Breadcrumb navigation for deep features

**Core Components:**
- **Cards**: Subtle shadows, rounded corners (rounded-lg)
- **Buttons**: Primary (filled), secondary (outline), ghost variants
- **Form Inputs**: Clean borders, focus rings matching primary color
- **Status Indicators**: Colored dots for connection status, processing states
- **Data Tables**: Zebra striping, sortable headers
- **Modals**: Backdrop blur, centered positioning

**Chrome Extension Specific:**
- **Popup Window**: 380px width, compact height with scrolling
- **Settings Panel**: Tabbed interface for different configuration areas
- **Real-time Indicators**: Subtle animations for active states
- **Notification Toasts**: Non-intrusive feedback messages

### Key Design Principles

1. **Minimal Cognitive Load**: Clean, uncluttered interface focusing on essential functions
2. **Browser Integration**: Matches Chrome's native UI patterns and behaviors
3. **Status Clarity**: Clear visual feedback for connection, processing, and error states
4. **Accessibility**: High contrast ratios, keyboard navigation support
5. **Responsive Scaling**: Adapts to different popup sizes and screen densities

### Visual Hierarchy
- **Primary Actions**: Use primary blue color
- **Secondary Actions**: Outline buttons with subtle backgrounds
- **Destructive Actions**: Red accent (0 75% 50%) used sparingly
- **Success States**: Green accent (120 75% 40%) for confirmations

### Animations
Use minimal, purposeful animations:
- Smooth transitions (150ms ease-in-out) for state changes
- Subtle loading spinners for processing states
- No elaborate entrance/exit animations

This design system ensures the extension feels professional, integrates well with browser environments, and provides clear user guidance while maintaining technical credibility.