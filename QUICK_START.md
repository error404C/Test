# Quick Start Guide - Connect Your Telegram Bot

## What You Have Built

You now have a complete TikTok booster system with:
- ✅ Web application with dashboard, tasks, purchases, referrals, and admin panel
- ✅ Telegram bot integration code
- ✅ User authentication between bot and web app
- ✅ Complete database schema and API endpoints

## What You Need to Do Next

### 1. Get Your Bot Token (5 minutes)

1. Open Telegram and message [@BotFather](https://t.me/botfather)
2. Send `/newbot`
3. Choose a name: `TikTok Booster` 
4. Choose username ending in 'bot': `your_name_tiktok_bot`
5. Copy the bot token (looks like: `123456789:ABCdefGhIjKlMnOpQrStUvWxYz`)

### 2. Set Up Environment Variables

In your Replit project, click on "Secrets" tab and add:

```
TELEGRAM_BOT_TOKEN = your_bot_token_here
WEB_APP_URL = https://your-replit-app.replit.app
TELEGRAM_CHANNEL_USERNAME = your_channel (optional)
```

### 3. Configure Your Bot

Send these commands to @BotFather:

**Set Web App Menu:**
```
/mybots
→ Select your bot
→ Bot Settings
→ Menu Button
→ Configure Menu Button
→ Enter your Replit app URL
```

**Set Commands:**
```
/mybots
→ Select your bot  
→ Bot Settings
→ Edit Commands
```

Copy and paste this:
```
start - Start using the bot
balance - Check coin balance
tasks - View earning tasks
boost - Boost your profile
referral - Get referral link
admin - Admin panel
help - Show help
```

### 4. Test Your Bot

1. Make sure your Replit app is running
2. Search for your bot in Telegram
3. Send `/start`
4. Bot should respond with welcome message
5. Click the menu button to open web app

## How It Works

### Bot Flow:
1. User starts bot → Welcome message
2. (Optional) User joins your channel → Verification
3. Account created → Welcome bonus (500 coins)
4. User clicks "Open Web App" → Full interface opens
5. User completes tasks/purchases → Notifications via bot
6. After first purchase → Gets referral link

### Web App Features:
- **Dashboard**: Shows stats, recent activity, welcome bonus info
- **Earn Coins**: Complete follow/like tasks to earn coins
- **Boost Profile**: Buy followers/likes with coins
- **Referrals**: Share link to earn bonus coins per referral
- **Admin Panel**: Manage settings, add tasks, view stats

### Admin Features:
- Set signup/referral bonus amounts
- Add manual follow/like tasks
- View user statistics
- Monitor system performance
- Delete completed tasks

## Quick Test Checklist

✅ Bot responds to `/start`
✅ Web app opens from menu button
✅ Can see dashboard with coin balance
✅ Tasks appear in earn section
✅ Can make test purchases
✅ Admin panel accessible (if admin)
✅ Referral links generate correctly

## Next Steps

1. **Create a channel** (optional but recommended)
2. **Add initial tasks** via admin panel
3. **Test the full user journey**
4. **Invite friends to test**
5. **Monitor and adjust settings**

## Troubleshooting

**Bot not responding?**
- Check bot token is correct in Secrets
- Ensure Replit app is running
- Look for errors in console

**Web app not opening?**
- Verify WEB_APP_URL matches your Replit URL
- Check Menu Button is configured in BotFather

**Admin panel not showing?**
- Admin access is currently set to true in mock data
- In production, you'll control this via user database

Your TikTok booster bot is ready to help users grow their social media presence!