import { Platform } from "react-native";

/**
 * Only the shadow properties, so an elevation can be spread into a View or a
 * Text/TextInput style without widening the style type.
 */
type Elevation = {
  shadowColor?: string;
  shadowOffset?: { width: number; height: number };
  shadowOpacity?: number;
  shadowRadius?: number;
  elevation?: number;
};

const shadow = (
  y: number,
  blur: number,
  opacity: number,
  elevation: number,
  color = "#0C3A28"
): Elevation =>
  Platform.select<Elevation>({
    android: { elevation, shadowColor: color },
    default: {
      shadowColor: color,
      shadowOffset: { width: 0, height: y },
      shadowOpacity: opacity,
      shadowRadius: blur,
    },
  })!;

/** Three elevation steps only, so the UI never reads as noisy. */
export const shadows = {
  card: shadow(6, 18, 0.07, 2),
  raised: shadow(10, 24, 0.12, 6),
  floating: shadow(14, 28, 0.24, 12),
};
