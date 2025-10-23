const analyzeResume = async (resumeContent) => {
  try {
    if (!import.meta.env.VITE_AI_API_KEY) {
      throw new Error('AI API key not configured');
    }

    // Configure your AI API endpoint and headers here
    const response = await fetch(import.meta.env.VITE_AI_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: import.meta.env.VITE_AI_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are a professional resume reviewer. Analyze the resume and provide detailed feedback on its strengths and areas for improvement.'
          },
          {
            role: 'user',
            content: resumeContent
          }
        ]
      })
    });

    if (!response.ok) {
      throw new Error('Failed to analyze resume');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error analyzing resume:', error);
    throw error;
  }
};

export const aiService = {
  analyzeResume
};