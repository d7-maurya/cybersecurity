import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
import pickle
import os

# Create a very simple ML model to classify URLs
def train():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    data_path = os.path.join(current_dir, 'phishing_dataset.csv')
    
    if not os.path.exists(data_path):
        print(f"Dataset not found at {data_path}")
        return

    # Load dataset
    df = pd.read_csv(data_path)
    X = df['url']
    y = df['label'] # 1 is phishing, 0 is safe

    # Create an ML Pipeline: TF-IDF for term extraction followed by Logistic Regression
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(analyzer='char', ngram_range=(2, 4))),
        ('clf', LogisticRegression())
    ])

    print("Training model...")
    pipeline.fit(X, y)
    print("Model trained successfully.")

    # Save model
    model_path = os.path.join(current_dir, 'phishing_model.pkl')
    with open(model_path, 'wb') as f:
        pickle.dump(pipeline, f)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train()
