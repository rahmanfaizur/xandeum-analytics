# Xandeum pNode Analytics Platform

A modern, real-time analytics dashboard for Xandeum Provider Nodes (pNodes). This platform retrieves live data from the Xandeum Devnet gossip network to visualize node status, distribution, and health.

## 🚀 Features

- **Real-time Node Tracking**: Fetches active pNodes directly from the Xandeum gossip network.
- **Interactive Dashboard**:
    - **Search**: Filter nodes by Public Key, Gossip IP, or RPC address.
    - **Filtering**: Filter nodes by software version.
    - **Export**: Download node list as CSV for offline analysis.
- **Network Statistics**:
    - Total Node Count
    - Active Node Count
    - Version Distribution Charts
- **Premium UI/UX**:
    - Dark mode aesthetic with glassmorphism effects.
    - Responsive grid layout for mobile and desktop.
    - Smooth animations and transitions.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Blockchain Interaction**: `@solana/web3.js` (RPC)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/rahmanfaizur/xandeum-pnode-analytics.git
   cd xandeum-pnode-analytics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

The application is pre-configured to connect to the Xandeum Devnet.
- **RPC Endpoint**: `https://api.devnet.xandeum.com:8899`

To change the endpoint, modify `src/lib/xandeum.ts`:
```typescript
const RPC_ENDPOINT = 'YOUR_CUSTOM_RPC_URL';
```

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## 🏆 Bounty Submission

This project was built for the **Xandeum Labs: Build Analytics Platform for Xandeum pNodes** bounty on Superteam Earn.

- **Scope**: Retrieves pNodes via `getClusterNodes` RPC call.
- **Innovation**: Includes statistical analysis and interactive filtering.
- **UX**: High-quality, responsive design.

---

Built with ❤️ for the Xandeum Community.
