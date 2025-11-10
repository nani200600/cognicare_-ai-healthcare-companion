Cognicare – AI Healthcare Companion

An intelligent, privacy-first AI healthcare companion that helps users understand symptoms, receive personalized well-being suggestions, and make informed lifestyle choices — powered by Google Gemini API.

📋 Overview

Cognicare is a modern AI-driven healthcare assistant designed to promote proactive health awareness and wellness tracking.
It enables users to interact naturally with an AI companion that provides reliable, informative, and non-diagnostic health insights.

⚕️ Cognicare is not a replacement for medical professionals — it’s an assistant for awareness and informed self-care.

🧰 Tech Stack
Layer	Technology
Frontend	React + TypeScript + Vite
Styling	Tailwind CSS
AI Integration	Gemini API
Runtime	Node.js
Environment Config	.env.local
Package Manager	npm
🚀 Getting Started
✅ Prerequisites

Node.js (v18 or later)

A valid Gemini API Key

⚙️ Installation

Clone the repository:

git clone https://github.com/<your-username>/cognicare-ai-healthcare-companion.git
cd cognicare-ai-healthcare-companion


Install dependencies:

npm install


Create a .env.local file in the root directory and add your Gemini API key:

GEMINI_API_KEY=your_api_key_here


Run the development server:

npm run dev


Open your app in the browser:
👉 http://localhost:5173/

📂 Project Structure
cognicare/
├── components/        # Reusable UI components
├── services/          # API logic and AI integration
├── App.tsx            # Root component
├── index.tsx          # Entry point
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript setup
├── package.json       # Dependencies and scripts
└── .env.local         # Environment variables (ignored by git)

🔑 Environment Variables
Variable	Description
GEMINI_API_KEY	Your Gemini API key for AI responses

⚠️ Do not commit .env.local to version control.

🧠 Core Features

🤖 Conversational AI for healthcare queries

🧾 Personalized lifestyle and wellness insights

🩺 Basic symptom-based awareness support

📊 Health and activity recommendations

🔐 User privacy & data safety

⚡ Built for speed and scalability with Vite

⚠️ Disclaimer

Cognicare is an AI-powered awareness tool — not a medical diagnostic or treatment system.
All insights are for informational purposes only. Always consult a licensed healthcare professional for medical concerns.

👨‍💻 Team Cognicare
Member	Role
Rishindra Chowdary	Developer / AI Integration
Sai Ram	Frontend Developer
Sai Ram Sai Ram	UI / UX Designer
Sai Ram	Project Collaborator
📬 Contact

📧 imnani2006@gmail.com

⭐ Contributing

Contributions are welcome!
If you'd like to enhance the app or report an issue:

Fork the repository

Create a feature branch

Submit a pull request

🪄 License

This project is licensed under the MIT License.
See the LICENSE
 file for more details.

🌟 Acknowledgements

Google Gemini API for AI assistance

React + Vite ecosystem for modern frontend performance

Tailwind CSS for a clean and responsive UI


This contains everything you need to run your app locally.


## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
