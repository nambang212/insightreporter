// netlify/functions/instagram-auth.js
exports.handler = async (event, context) => {
  const INSTAGRAM_APP_ID = process.env.INSTAGRAM_APP_ID;
  const REDIRECT_URI = process.env.REDIRECT_URI; // Contoh: https://nama-app-anda.netlify.app/
  
  const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${INSTAGRAM_APP_ID}&redirect_uri=${REDIRECT_URI}&scope=user_profile,user_media&response_type=code`;

  return {
    statusCode: 302,
    headers: {
      Location: authUrl,
    },
  };
};
