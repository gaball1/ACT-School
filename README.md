## ACT School

### AI Chatbot (Gemini)

This project includes an **AI Assistant** at route **`/chatbot`**:

- **Student**: recommends suitable **approved** activities and allows **Join** from the chat.
- **Teacher/Admin**: suggests new activity ideas and allows **Create activity** from the chat.

### Setup

Create backend env file:

- Copy `backend/.env.example` to `backend/.env`
- Fill:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `GEMINI_API_KEY`

Install dependencies:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Run:

```bash
# terminal 1
cd backend
npm run dev

# terminal 2
cd frontend
npm run dev
```

Open the app, sign in, then visit **`/chatbot`**.
