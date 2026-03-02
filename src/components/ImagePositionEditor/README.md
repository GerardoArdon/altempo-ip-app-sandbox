# Image Position Editor Component

## Overview

The `ImagePositionEditor` component allows users to adjust how images are cropped/positioned using CSS `object-position` property. This provides a simple yet effective solution for image editing without requiring server-side image manipulation.

## Features

- **Interactive Preview**: Real-time preview of how the image will appear
- **Drag-to-Position**: Click and drag on the preview to adjust position
- **Slider Controls**: Fine-tune horizontal and vertical positioning with sliders
- **Crosshair Indicator**: Visual feedback showing the focal point
- **Reset Functionality**: Quick reset to center position (50% 50%)
- **Multiple Aspect Ratios**: Support for square, cover, and custom aspect ratios

## Usage

```tsx
import { ImagePositionEditor } from '@/components/ImagePositionEditor'

function MyComponent() {
  const [position, setPosition] = useState('50% 50%')
  
  return (
    <ImagePositionEditor
      imageUrl={imageUrl}
      aspectRatio="square" // or "cover" or "custom"
      initialPosition={position}
      onPositionChange={setPosition}
    />
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `imageUrl` | string | required | URL of the image to position |
| `aspectRatio` | 'square' \| 'cover' \| 'custom' | 'square' | Aspect ratio of the preview |
| `customAspectRatio` | number | undefined | Custom aspect ratio (width / height) |
| `initialPosition` | string | '50% 50%' | Initial position value |
| `onPositionChange` | (position: string) => void | required | Callback when position changes |
| `containerClassName` | string | '' | Additional CSS classes |

## Integration

### Profile/Cover Images

The component is integrated into `UploadImage.tsx` for profile and cover images:
- Profile images use `aspectRatio="square"`
- Cover images use `aspectRatio="cover"`
- Position is sent to backend as `thumbnail_position` field

### Gallery Images

The component is integrated into `GallerySection.tsx` for gallery images:
- All gallery images use `aspectRatio="square"`
- Position is sent to backend as `thumbnail_position` field

## Backend Integration

The component sends position data in the format `"X% Y%"` (e.g., `"30% 70%"`), which can be directly used in CSS:

```css
img {
  object-fit: cover;
  object-position: 30% 70%; /* Value from component */
}
```

### API Endpoints

The following endpoints accept the `thumbnail_position` field:

- `PATCH /musician/projects/{projectId}/profileimage/`
- `PATCH /musician/projects/{projectId}/coverimage/`
- `POST /musician/projects/{projectId}/gallery/`

## Technical Details

### Position Calculation

- X-axis: 0% = left, 50% = center, 100% = right
- Y-axis: 0% = top, 50% = center, 100% = bottom

### User Interactions

1. **Drag**: Click and drag on the preview image
2. **Sliders**: Use horizontal/vertical sliders for precise control
3. **Reset**: Click "Restablecer al centro" to reset to 50% 50%

### Visual Feedback

- Crosshair indicator shows current focal point
- Live position values displayed during drag
- Color-coded sliders (blue for active)

## Styling

The component includes inline styles for:
- Range slider thumbs (webkit and moz)
- Hover states
- Active states

Custom styling can be added via the `containerClassName` prop.

## Future Enhancements

Potential improvements for future iterations:

1. Zoom controls for better framing
2. Preset positions (center, top-left, etc.)
3. Grid overlay for rule of thirds
4. Undo/redo functionality
5. Comparison view (before/after)
