# Logo Information

## Current Logo Usage

The application currently uses a single logo file located at:
- `public/logo.png` - This is the main logo used in the navbar

## Logo Types Available

Based on the request, there should be two types of logos:

1. **Logo without text** - A clean icon-only version of the CTS Environmental logo
2. **Logo with text** - The full logo including the "CTS Environmental" text

## Logo Implementation

The logo is currently used in the following location:
- `src/components/Navbar.tsx` (line 57) - Main navigation logo

## Usage Recommendations

For consistency, use:
- **Logo with text** for the main navigation and header areas
- **Logo without text** for favicons, mobile views, or areas where space is limited

## File Naming Convention

If you want to add both logo versions, consider this naming:
- `public/logo-with-text.png` - Full logo with text
- `public/logo-icon.png` - Icon-only version without text
- `public/logo.png` - Default logo (currently used)

## Implementation Notes

The current implementation in Navbar.tsx uses:
```jsx
<img src="/logo.png" alt="CTS Environmental Logo" style={{ height: "40px", width: "auto" }} />
```

To use different logos in different contexts, you would update the src path accordingly.