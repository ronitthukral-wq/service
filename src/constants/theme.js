// PressGO Design Tokens
// All colors, typography, spacing, and radius values live here.
// No screen or component should hard-code any value that appears below.

export const Colors = {
  // Core palette — black & white, deliberately no color
  ink: '#0A0A0A',      // primary text, primary buttons, icons
  paper: '#FFFFFF',    // app background
  surface: '#F5F5F3',  // card backgrounds, input fields, chips
  line: '#E4E2DD',     // hairline dividers / borders (prefer over shadows)
  faint: '#9A9A95',    // placeholder text, disabled states
  muted: '#6B6B6B',    // secondary text (captions, metadata)
  white: '#FFFFFF',
  black: '#0A0A0A',

  // Status colors — ONLY for order status badges and the order tracker.
  // Never use these as decorative UI elements.
  success: '#1F8A4C',  // accepted, ready, delivered
  warning: '#B8740A',  // pending, in-progress
  danger: '#B23B3B',   // rejected, cancelled
};

export const Typography = {
  display: {
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: Colors.ink,
  },
  h1: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: Colors.ink,
  },
  h2: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
    color: Colors.ink,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 21,
    color: Colors.ink,
  },
  bodyMuted: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 21,
    color: Colors.muted,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Colors.muted,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.muted,
  },
  button: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: Colors.white,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const Radius = {
  sm: 6,    // small elements (badges, chips)
  md: 10,   // cards
  lg: 16,   // large containers
  pill: 100, // fully rounded — buttons, badges
};

export const Shadow = {
  // Avoid shadows; use hairline borders with Colors.line instead.
  // Kept here as a reference if ever needed.
  sm: {
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
};
