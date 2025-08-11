// Type definitions for the application
export type LineType = 'life' | 'head' | 'heart' | 'fate' | 'money' | 'marriage';

export interface PalmAnalyzeType {
  success: boolean;
  fingertips: Array<{
    position: [number, number];
  }>;
  palm_lines: Array<{
    class: string,
    keypoints: Array<{
      x: number;
      y: number;
    }>;
    center: {
      x: number;
      y: number;
    }
  }>;
  image_shape: {
    height: number;
    width: number;
  }
}
