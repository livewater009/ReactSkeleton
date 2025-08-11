import { PalmAnalyzeType } from '@/types';
import { API_BASE_URL } from '../config';

class PalmAnalyzeService {
  // Submit Image to Python Backend
  palmDetect = async (image: string): Promise<PalmAnalyzeType> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/detect-palm`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': '*/*',
          'Accept-Encoding': 'gzip, deflate, br',
          'Connection': 'keep-alive'
        },
        body: JSON.stringify({
          image
        }),
        credentials: "omit"
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.json();
    } catch (error) {
      console.error('Error submitting image:', error);
      throw error;
    }
  }
}

const palmAnalyzeService = new PalmAnalyzeService();

export default palmAnalyzeService;