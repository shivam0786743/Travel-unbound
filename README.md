# Travel Unbound

India's most trusted experiential travel experts. Travel Unbound offers curated, hand-crafted itineraries to exclusive destinations across Incredible India and the rest of the globe.

## Overview

This project is a modern web application designed for a luxury travel agency, offering beautiful destination showcases and an interactive booking/enquiry platform.

### Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Lucide Icons
- **Database**: MongoDB (Serverless connection pooling via Mongoose)
- **Forms**: Client-side validation with `react-phone-number-input`

## Architecture & Assumptions

- **App Router**: Uses Next.js 14 App Router for optimized server/client rendering and layouts.
- **Serverless DB Connection**: Uses a global connection caching mechanism in `lib/dbConnect.ts` to prevent exhausting connection limits during hot reloads and Next.js serverless functions.
- **API Structure**: 
  - `POST /api/enquiry`: Receives payload, validates data (email formatting, date rules, minimum pax), writes to MongoDB and returns 201 Created.
  - `GET /api/enquiry`: Fetches all leads from the database ordered by creation date descending.
- **Data Model**: The Enquiry schema ensures data integrity before saving, tracking requirements like Full Name, Contact, Email, Travel Dates, and Passenger count.

## Environment Setup

1. Rename the provided `.env.example` file to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Open `.env.local` and configure the following environment variable with your MongoDB connection string:

### Environment Variables

| Variable | Description | Example |
| :--- | :--- | :--- |
| `MONGODB_URI` | Your standard MongoDB connection string | `mongodb+srv://<user>:<password>@cluster0...` |

## Local Setup Instructions

1. **Install Dependencies**
   Run the following command to install all the required npm packages:
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **View the Application**
   Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to see the result.
