# Anonymous Messenger

A secure, privacy-first anonymous messaging platform built with Next.js and modern web technologies.

## 🚀 Features

- **Complete Anonymity** - No registration required, no personal data collected
- **Real-time Messaging** - Instant message delivery with WebSocket connections
- **Room-based Conversations** - Join public rooms or create private ones
- **Message Reactions** - Express yourself with emoji reactions
- **Auto-deletion** - Messages automatically expire after 24 hours
- **Dark/Light Mode** - Customizable theme preferences
- **Mobile Responsive** - Works seamlessly on all devices
- **End-to-end Encryption** - All messages are encrypted in transit

## 🛡️ Privacy & Security

- **No Account Creation** - Start messaging immediately without any personal information
- **Zero Data Collection** - We don't store IP addresses, browser fingerprints, or user behavior
- **Temporary Messages** - All messages are automatically deleted after 24 hours
- **No Message History** - Once you close your browser, your conversation history is gone
- **Secure Headers** - HTTPS only, with CSP and other security headers implemented

## 🔧 Tech Stack

- **Frontend:** ReactJS 19, TypeScript, Tailwind CSS
- **Backend:** Node.js, Socket.io, Redis
- **Database:** MongoDB (for temporary message storage only)
- **Hosting:** Vercel (Frontend), Railway (Backend & Database)
- **Security:** Helmet.js, CORS, Rate limiting

## 📱 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Redis (for real-time features)
- PostgreSQL (for temporary storage)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/Nits-frontend.git
cd Nits-frontend
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

4. Configure your `.env.local`:
<!-- ```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL=postgresql://username:password@localhost:5432/anonymous_db
REDIS_URL=redis://localhost:6379
ENCRYPTION_KEY=your-secret-encryption-key
RATE_LIMIT_MAX=100
``` -->

5. Run database migrations
```bash
npm run db:migrate
```

6. Start the development server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the app in action.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy automatically with every push

### Manual Deployment

```bash
npm run build
npm start
```

## 🎨 Features Roadmap

- [ ] Voice messages (anonymous voice modulation)
- [ ] File sharing (automatic deletion)
- [ ] Room moderation tools
- [ ] Custom room themes
- [ ] Message translation
- [ ] Anonymous polls
- [ ] Temporary video chat rooms

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting
<!-- 
## 📖 API Documentation

### WebSocket Events

```javascript
// Join a room
socket.emit('join-room', { roomId: 'room-123' });

// Send a message
socket.emit('send-message', { 
  roomId: 'room-123', 
  message: 'Hello world!',
  encrypted: true 
});

// Receive messages
socket.on('new-message', (data) => {
  console.log('New message:', data);
});
```

### REST API Endpoints

- `GET /api/rooms` - Get list of public rooms
- `POST /api/rooms` - Create a new room
- `GET /api/rooms/[id]/messages` - Get recent messages (last 50)
 -->
## 🔒 Security Considerations

- All messages are encrypted using AES-256
- Rate limiting prevents spam and abuse
- No persistent user sessions
- Regular security audits and updates
- OWASP security guidelines followed

## 📊 Analytics & Monitoring

This app uses privacy-focused analytics:
- **No user tracking** - We only collect aggregate usage statistics
- **No IP logging** - IP addresses are never stored
- **Open source analytics** - Using Plausible or similar privacy-focused tools

## 🆘 Support

- **Bug Reports**: Open an issue on GitHub
- **Feature Requests**: Use GitHub discussions
- **Security Issues**: Email security@yourdomain.com
- **General Questions**: Check our FAQ or open a discussion

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to the privacy and security community for guidance
- Built with love for anonymous communication
- Inspired by the need for safe, private conversations online

---

**⚠️ Disclaimer**: While we implement strong privacy measures, please be aware that true anonymity on the internet is difficult to achieve. Use responsibly and follow your local laws and regulations.