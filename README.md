# 🧠 AI-Powered Complaint Management System

A smart complaint management system that uses AI to analyze user complaints and generate dynamic responses based on whether the issue is already reported or new.

---

-live link: https://ai-complaint-manag.onrender.com

## 🚀 Features

- 🤖 AI-generated responses for user complaints  
- 🔍 Detects existing complaints from database  
- 🔁 Smart response system:
  - Existing complaint → "In Progress" response  
  - New complaint → "Register complaint" response  
- 📊 Structured JSON output for frontend integration  
- 🔐 Authentication using JWT  
- ⚠️ Centralized error handling using middleware  

---

## 🧠 How It Works

1. User submits a complaint  
2. Backend checks database for similar complaint  
3. Based on result:
   - If exists → AI generates "In Progress" response  
   - If new → AI asks user to register complaint  
4. Response is returned in structured JSON format  

---

## 🛠️ Tech Stack

- **Frontend:** React.js  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **AI Integration:** OpenAI API  
- **Authentication:** JWT  
- **Other:** Middleware (Auth & Error Handling)  

---

## 📦 Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
