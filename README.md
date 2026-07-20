# 🤖 FinAssist AI - Banking FAQ Chatbot

![FinAssist AI Banner](https://img.shields.io/badge/FinAssist-AI-blue?style=for-the-badge&logo=robot)

FinAssist AI is an intelligent **Banking FAQ Chatbot** that helps users get quick answers to common banking-related queries. The chatbot uses **Natural Language Processing (NLP)** techniques to understand user questions and returns the most relevant response using **TF-IDF vectorization and Cosine Similarity**.

The project provides a modern AI-style chat interface built with Flask, Bootstrap, and JavaScript, making banking assistance simple, interactive, and user-friendly.

---

## ✨ Features

### 🧠 NLP-Based Question Matching
- Text preprocessing using NLP techniques
- Tokenization and cleaning
- TF-IDF based feature extraction
- Cosine Similarity for finding the closest FAQ match

### 💬 AI Chat Experience
- Real-time chatbot interaction
- AI-style conversation interface
- Typing animation
- Message timestamps
- Chat history persistence using browser storage

### 🏦 Banking Assistance
Supports queries related to:

- Account Opening
- Account Balance
- Debit Cards
- Credit Cards
- UPI Services
- Internet Banking
- Loans
- Password Reset
- General Banking FAQs

### 🎨 Modern UI
- Glassmorphism design
- Responsive layout
- AI assistant style interface
- Quick question suggestions
- Online status indicator
- Clear chat functionality

---

# 🛠️ Tech Stack

## Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Font Awesome

## Backend
- Python
- Flask

## NLP & Machine Learning
- NLTK
- Scikit-learn
- TF-IDF Vectorization
- Cosine Similarity

## Data Storage
- JSON (FAQ Dataset)

---

# 📂 Project Structure

```
FinAssist AI/
│
├── app.py                 # Flask application
├── chatbot.py             # NLP chatbot logic
├── faq_data.json          # Banking FAQ dataset
├── requirements.txt       # Python dependencies
├── README.md
├── .gitignore
│
├── static/
│   ├── style.css          # Chatbot styling
│   └── script.js          # Frontend logic
│
└── templates/
    └── index.html         # Chatbot interface
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/Lunatic-A/FinAssist-AI

Navigate into the project:

```bash
cd "FinAssist AI"
```

---

## 2. Create Virtual Environment

```bash
python -m venv venv
```

Activate environment:

### Windows PowerShell

```powershell
.\venv\Scripts\Activate.ps1
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Download Required NLTK Resources

Run Python:

```bash
python
```

Then:

```python
import nltk

nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')
```

Exit:

```python
exit()
```

---

## 5. Run the Application

```bash
python app.py
```

The application will start at:

```
http://127.0.0.1:5000/
```

---

# 💡 Example Questions

Try asking:

```
Hi
```

```
How can I open a bank account?
```

```
What is UPI?
```

```
How can I apply for a debit card?
```

```
How do I reset my internet banking password?
```

```
How can I apply for a loan?
```

---

# 🧠 How It Works

```
User Question
       |
       ↓
Text Preprocessing
       |
       ↓
TF-IDF Vectorization
       |
       ↓
Cosine Similarity Matching
       |
       ↓
Best FAQ Selection
       |
       ↓
Chatbot Response
```

---


# 🚀 Future Improvements

Possible enhancements:

- Integration with Large Language Models (LLMs)
- Voice-based interaction
- User authentication
- Database integration
- Multilingual support
- Sentiment analysis
- Context-aware conversations

---

# 👩‍💻 Author

**Ayesha Zahid**

B.Sc. Information Technology Graduate

Interested in:
- Artificial Intelligence
- Machine Learning
- Software Development

---

# 📄 License

This project is created for educational and learning purposes.