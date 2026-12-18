# Google OAuth Setup Guide for Fitzo Fitness

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API and Google Identity API

## Step 2: Create OAuth 2.0 Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Configure the OAuth consent screen:
   - User Type: External
   - App name: Fitzo Fitness
   - User support email: your-email@example.com
   - Developer contact information: your-email@example.com
   - Add scopes: email, profile, openid
4. Create the OAuth client ID:
   - Application type: Web application
   - Name: Fitzo Fitness Web
   - Authorized JavaScript origins: `http://localhost:5179` (or your production domain)
   - Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`

## Step 3: Get Your Credentials

After creating the OAuth client, you'll get:
- **Client ID**: A long string like `123456789-abcdef.apps.googleusercontent.com`
- **Client Secret**: Another long string

## Step 4: Configure Environment Variables

### Frontend (.env file)
```
VITE_GOOGLE_CLIENT_ID=your_actual_client_id_here
```

### Backend (.env file)
```
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
```

## Step 5: Test the Setup

1. Restart your development servers
2. Try logging in with Google
3. The OAuth should work properly now

## Troubleshooting

### Error: "The OAuth client was not found"
- Check that your Client ID is correct
- Make sure the authorized origins match your development URL

### Error: "redirect_uri_mismatch"
- Ensure the redirect URI in Google Console matches your backend callback URL
- For development: `http://localhost:5000/api/auth/google/callback`

### Error: "invalid_client"
- Verify your Client ID is correct
- Make sure you're using the correct Client ID (not Client Secret)

## Production Deployment

When deploying to production:
1. Add your production domain to authorized origins
2. Update the redirect URI to your production backend URL
3. Create separate credentials for production if needed

## Security Notes

- Never commit your `.env` files to version control
- Keep your Client Secret secure (only needed for backend)
- Regularly rotate your OAuth credentials
- Monitor your OAuth usage in Google Cloud Console