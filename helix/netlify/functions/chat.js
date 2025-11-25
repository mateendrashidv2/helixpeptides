exports.handler = async (event, context) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
      return {
          statusCode: 200,
          headers: {
              'Access-Control-Allow-Origin': '*',
              'Access-Control-Allow-Headers': 'Content-Type',
              'Access-Control-Allow-Methods': 'POST, OPTIONS'
          },
          body: ''
      };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
      return {
          statusCode: 405,
          headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*'
          },
          body: JSON.stringify({ error: 'Method Not Allowed' })
      };
  }

  try {
      // Check API key exists
      if (!process.env.OPENAI_API_KEY) {
          console.error('OPENAI_API_KEY not configured');
          throw new Error('Service configuration error. Please contact support.');
      }

      // Parse request body
      let payload = {};
      try {
          payload = JSON.parse(event.body || '{}');
      } catch (parseError) {
          throw new Error('Invalid request format');
      }

      const {
          messages,
          model = 'gpt-4',
          temperature = 0.7,
          max_tokens = 500
      } = payload;

      if (!Array.isArray(messages) || messages.length === 0) {
          throw new Error('Messages are required');
      }

      console.log(`Processing chat request with ${messages.length} messages`);

      // Make request to OpenAI
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
          },
          body: JSON.stringify({
              model,
              messages,
              temperature,
              max_tokens
          })
      });

      // Get response text first to handle non-JSON responses
      const responseText = await response.text();
      let data;
      
      try {
          data = JSON.parse(responseText);
      } catch (parseError) {
          console.error('Failed to parse OpenAI response:', responseText.substring(0, 200));
          throw new Error('Invalid response from AI service');
      }

      // Check for API errors
      if (!response.ok) {
          console.error('OpenAI API error:', data);
          const errorMessage = data.error?.message || data.error || 'AI service error';
          throw new Error(errorMessage);
      }

      // Return success
      return {
          statusCode: 200,
          headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*'
          },
          body: JSON.stringify(data)
      };

  } catch (error) {
      console.error('Function error:', error);
      
      // Don't expose internal errors or API keys
      const userMessage = error.message.includes('configuration') 
          ? 'Service temporarily unavailable'
          : error.message;

      return {
          statusCode: 500,
          headers: {
              'Content-Type': 'application/json',
              'Access-Control-Allow-Origin': '*'
          },
          body: JSON.stringify({ 
              error: userMessage
          })
      };
  }
};