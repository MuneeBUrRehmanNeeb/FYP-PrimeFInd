# from flask import Flask, request, jsonify
import sys
import json
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics.pairwise import cosine_similarity
from scipy.sparse import hstack
# from flask_cors import CORS

# app = Flask(_name_)
# CORS(app)

df = pd.read_csv("products.csv")
df['image_url'] = df['image_url'].fillna('https://via.placeholder.com/150')
# Just Cleaning hi krni ha tamam Columns ki
# Pehle String sahi rhega q k maximum columns iss k hein
text_cols = ['name', 'main_category', 'sub_category', 'description', 'brand', 'features']
for col in text_cols:
    df[col] = df[col].fillna('')
# Aaj Numeric data ko clean krna ha
df['ratings'] = pd.to_numeric(df['ratings'], errors='coerce').fillna(0)
df['no_of_ratings'] = pd.to_numeric(df['no_of_ratings'], errors='coerce').fillna(0)
df['actual_price'] = pd.to_numeric(df['actual_price'], errors='coerce').fillna(df['actual_price'].mean())
df['clean_description'] = df['description'].apply(lambda x: x if len(x.split()) > 5 else '')
# Lecture k mutabiq , takay achi matching ho TF - IDF 
df['text'] = (
    (df['name'] + ' ') * 5 + (df['main_category'] + ' ') * 1 + (df['sub_category'] + ' ') * 1 +
    (df['brand'] + ' ') * 3 + (df['features'] + ' ') + df['clean_description']
)
tfidf = TfidfVectorizer(stop_words='english', ngram_range=(1, 3), max_features=10000)
tfidf_matrix = tfidf.fit_transform(df['text'])
# Machine Learning m hamesha values ka differnce kaam kia kro
# aik tou yeh ha is ki prediction achi hogi 
scaler = MinMaxScaler()
df['log_no_of_ratings'] = np.log1p(df['no_of_ratings'])
df['norm_num_reviews'] = scaler.fit_transform(df[['log_no_of_ratings']])
df['norm_price'] = scaler.fit_transform(df[['actual_price']])
df['inv_price'] = 1 - df['norm_price']
# Balance krna ha aab hus Smaller ratings ka b
C = df['ratings'].mean()
m = df['no_of_ratings'].quantile(0.50)
df['bayesian_rating'] = (df['no_of_ratings'] / (df['no_of_ratings'] + m) * df['ratings']) + (m / (df['no_of_ratings'] + m) * C)
df['norm_bayesian'] = scaler.fit_transform(df[['bayesian_rating']])

# [Date 18 March 2025]
# region
numeric_features = np.hstack([
    df[['norm_bayesian', 'norm_num_reviews', 'inv_price']].values
])
combined_features = hstack([tfidf_matrix, numeric_features])
# endregion
# issy baad mein integrate b kroon ga

def recommend_products(user_query, top_n=5, cold_threshold=100, strict_thresh=0.65, loose_thresh=0.35):
    query_vec = tfidf.transform([user_query])
    text_sim = cosine_similarity(query_vec, tfidf_matrix).flatten()
    name_boost = df['name'].str.lower().str.contains(user_query.lower()).astype(int)
    brand_boost = df['brand'].str.lower().str.contains(user_query.lower()).astype(int)

    df_local = df.copy()
    # 0.15 instead of 0.3
    df_local['similarity'] = text_sim + 0.3 * name_boost + 0.1 * brand_boost

    tier1 = df_local[df_local['similarity'] >= strict_thresh]
    if len(tier1) < top_n:
        tier2 = df_local[(df_local['similarity'] >= loose_thresh) & (df_local['similarity'] < strict_thresh)]
        matched_df = pd.concat([tier1, tier2]).drop_duplicates().sort_values('similarity', ascending=False)
    else:
        matched_df = tier1

    if matched_df.empty:
        return [], []

    matched_df['adjusted_score'] = (
        0.5 * matched_df['similarity'] +
        0.27 * matched_df['norm_bayesian'] +
        0.13 * matched_df['norm_num_reviews'] +
        0.1 * matched_df['inv_price']
    )

    best_df = matched_df[matched_df['no_of_ratings'] > cold_threshold]
    cold_df = matched_df[matched_df['no_of_ratings'] <= cold_threshold]

    columns_to_return = [
        'name', 'brand', 'main_category', 'sub_category', 'actual_price',
        'ratings', 'no_of_ratings', 'image_url', 'similarity', 'adjusted_score' ,'Product_URL'
    ]

    return (best_df.sort_values('adjusted_score', ascending=False).head(top_n)[columns_to_return].to_dict(orient='records'),
            cold_df.sort_values('adjusted_score', ascending=False).head(top_n)[columns_to_return].to_dict(orient='records'))

if __name__ == "__main__":
    query = sys.argv[1] if len(sys.argv) > 1 else ""
    
    if not query:
        print(json.dumps({"error": "Missing query"}))
        sys.exit(1)
    
    best, cold = recommend_products(query)
    print(json.dumps({"best": best, "cold": cold}))
