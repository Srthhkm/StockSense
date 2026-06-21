# StockSense

StockSense is an AI-powered modern stock market tracking and analysis application built with Next.js. It allows users to track real-time prices, set personalized alerts, explore company insights, and manage watchlists.

## Features

- **Real-Time Tracking**: Monitor live stock prices with interactive charts.
- **Personalized Watchlists**: Add your favorite stocks to a customized watchlist for quick access.
- **Smart Alerts**: Set thresholds for price changes and receive instant notifications via email.
- **Company Insights**: Access fundamental financial data, earnings, and news.
- **AI Integration**: Receive intelligent daily digests and market summaries powered by AI.

## Tech Stack

- **Framework**: Next.js (React)
- **Styling**: TailwindCSS & Shadcn UI
- **Database**: MongoDB
- **Authentication**: Better Auth
- **Financial Data**: Finnhub API for real-time market data
- **Background Jobs**: Inngest for event-driven workflows & alerts
- **Emails**: Nodemailer

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/Srthhkm/StockSense.git
   cd StockSense
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure environment variables
   Create a `.env` file in the root directory and add the necessary environment variables (MongoDB URI, Finnhub API Key, Better Auth configuration, Gemini API Key, etc.).

4. Run the development server
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
