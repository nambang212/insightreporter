// netlify/functions/instagram-callback.js
const fetch = require('node-fetch');

exports.handler = async (event, context) => {
    const { code } = event.queryStringParameters;

    const INSTAGRAM_APP_ID = process.env.INSTAGRAM_APP_ID;
    const INSTAGRAM_APP_SECRET = process.env.INSTAGRAM_APP_SECRET;
    const REDIRECT_URI = process.env.REDIRECT_URI;

    try {
        // Tukar kode dengan access token
        const response = await fetch('https://api.instagram.com/oauth/access_token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                client_id: INSTAGRAM_APP_ID,
                client_secret: INSTAGRAM_APP_SECRET,
                grant_type: 'authorization_code',
                redirect_uri: REDIRECT_URI,
                code: code,
            }),
        });

        const data = await response.json();

        if (data.error_message) {
            throw new Error(data.error_message);
        }

        // Di sini, Anda akan menggunakan data.access_token untuk mengambil data dari Instagram Graph API
        // Untuk sekarang, kita kembalikan tokennya saja sebagai bukti berhasil
        return {
            statusCode: 200,
            body: JSON.stringify({ accessToken: data.access_token, userId: data.user_id }),
        };

    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message }),
        };
    }
};
