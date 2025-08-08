# Telegram Bot Setup Guide

This guide will help you set up your TikTok Booster Telegram bot and connect it to the web application.

## Step 1: Create a Telegram Bot

1. Open Telegram and search for [@BotFather](https://t.me/botfather)
2. Start a chat with BotFather and use the `/newbot` command
3. Follow the instructions:
   - Choose a name for your bot (e.g., "TikTok Booster")
   - Choose a username ending in "bot" (e.g., "tiktokbooster_bot")
4. BotFather will give you a **Bot Token** - save this securely!

## Step 2: Configure Bot Settings

Send these commands to BotFather:

```
/mybots
[Select your bot]
Bot Settings → Menu Button → Configure Menu Button
```

Set the Web App URL to your Replit app URL (e.g., `https://your-app-name.replit.app`)

## Step 3: Create a Telegram Channel (Optional)

1. Create a new Telegram channel for your community
2. Make note of the channel username (e.g., @your_channel)
3. Add your bot as an administrator to the channel

## Step 4: Configure Environment Variables

In your Replit project, go to the "Secrets" tab and add these environment variables:

```
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHANNEL_USERNAME=your_channel_username
TELEGRAM_CHANNEL_ID=@your_channel_username
WEB_APP_URL=https://your-app-name.replit.app
```

## Step 5: Update Bot Commands

Send this to BotFather to set up bot commands:

```
/mybots
[Select your bot]
Bot Settings → Edit Commands
```

Add these commands:
```
start - Start the bot and get welcome message
balance - Check your coin balance
tasks - View available tasks
boost - Open boost profile menu
referral - Get your referral link
admin - Admin panel (for admins only)
help - Show help information
```

## Step 6: Test Your Bot

1. Start your Replit application
2. Search for your bot in Telegram using its username
3. Send `/start` to test the bot
4. The bot should respond with a welcome message and channel join button

## Bot Features

### User Commands:
- `/start` - Welcome message and channel verification
- `/balance` - Show coin balance and stats
- `/tasks` - List available earning tasks
- `/boost` - Quick access to boost services
- `/referral` - Get referral link (after first purchase)
- `/admin` - Admin panel access (admins only)

### Admin Commands:
- `/admin` - Access admin statistics and web interface

### Inline Keyboard Features:
- **Join Channel** button - Verifies user joined your channel
- **Open Web App** button - Opens the full web interface
- **Share buttons** - Easy sharing for referrals

## Channel Verification Flow

1. User starts the bot
2. Bot asks them to join your official channel
3. User clicks "Join Channel" button
4. User clicks "I Joined" button
5. Bot verifies membership and creates account
6. User gets welcome bonus and access to web app

## Web App Integration

The bot seamlessly integrates with your web application:
- Users authenticate through Telegram
- Coin balance syncs between bot and web app
- Purchase notifications sent via bot
- Referral links shared through bot

## Troubleshooting

### Bot not responding:
- Check that TELEGRAM_BOT_TOKEN is correctly set
- Ensure your Replit app is running
- Check the console for error messages

### Channel verification not working:
- Make sure bot is admin in the channel
- Check TELEGRAM_CHANNEL_ID is correctly set
- Verify channel username format (@channel_name)

### Web app not opening:
- Confirm WEB_APP_URL matches your Replit app URL
- Check that Menu Button is configured in BotFather

## Security Notes

- Keep your bot token secret
- Never share environment variables
- Set up proper admin verification
- Monitor bot usage and user activity

## Next Steps

After setup:
1. Test all bot functions
2. Invite initial users to test
3. Monitor performance and user feedback
4. Scale up your channel and marketing

Your TikTok Booster bot is now ready to help users grow their social media presence!