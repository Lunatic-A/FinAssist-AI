import json
import string
import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Load FAQ data
with open("faq_data.json", "r", encoding="utf-8") as file:
    faqs = json.load(file)

lemmatizer = WordNetLemmatizer()
stop_words = set(stopwords.words("english"))

lemmatizer = WordNetLemmatizer()
stop_words = set(stopwords.words("english"))

# Greetings
greetings = {
    "hi", "hello", "hey", "good morning",
    "good afternoon", "good evening"
}

# Thanks
thanks = {
    "thanks", "thank you", "thankyou", "thanks a lot"
}

# Goodbye
bye = {
    "bye", "goodbye", "see you", "see you later"
}

def preprocess(text):
    # Lowercase
    text = text.lower()

    # Remove punctuation
    text = text.translate(str.maketrans("", "", string.punctuation))

    # Tokenize
    words = word_tokenize(text)

    # Remove stopwords and lemmatize
    words = [
        lemmatizer.lemmatize(word)
        for word in words
        if word not in stop_words
    ]

    return " ".join(words)


# Preprocess all FAQ questions
processed_questions = [preprocess(faq["question"]) for faq in faqs]

# Create TF-IDF vectors
vectorizer = TfidfVectorizer()

faq_vectors = vectorizer.fit_transform(processed_questions)


def get_response(user_question):

    user = user_question.lower().strip()

    # Greetings
    greeting_phrases = [
        "hi",
        "hello",
        "hey",
        "good morning",
        "good afternoon",
        "good evening"
    ]

    # Thanks
    thank_phrases = [
        "thanks",
        "thank you",
        "thankyou",
        "thanks a lot"
    ]

    # Goodbye
    goodbye_phrases = [
        "bye",
        "goodbye",
        "see you",
        "see you later"
    ]

    # Greetings
    if user in greeting_phrases:
        return "👋 Hello! I'm FinAssist AI. How can I assist you with your banking needs today?"

    # Thanks
    if user in thank_phrases:
        return "😊 You're most welcome! I'm always happy to help."

    # Goodbye
    if user in goodbye_phrases:
        return "👋 Goodbye! Thank you for using FinAssist AI. Have a wonderful day!"

    # Preprocess user input
    processed_input = preprocess(user_question)

    # Convert input into TF-IDF vector
    input_vector = vectorizer.transform([processed_input])

    # Calculate cosine similarity
    similarity_scores = cosine_similarity(input_vector, faq_vectors)

    # Get best match index
    best_match = similarity_scores.argmax()

    # Similarity score
    score = similarity_scores[0][best_match]

    # Threshold to avoid wrong answers
    if score < 0.30:
        return (
            "🤔 I couldn't find an answer for that.\n\n"
            "I can help you with:\n"
            "• Account Opening\n"
            "• Debit & Credit Cards\n"
            "• UPI Services\n"
            "• Internet Banking\n"
            "• Loans\n"
            "• ATM Services\n"
            "• Account Balance\n"
            "• Password Reset"
        )

    return faqs[best_match]["answer"]