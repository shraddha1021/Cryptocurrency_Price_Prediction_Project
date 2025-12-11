import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import MinMaxScaler
import sys
import json

def predict_price(prices, days_ahead=1):
    """
    ML prediction using linear regression for multiple days
    """
    if len(prices) < 5:
        return {"predictions": [0] * days_ahead, "confidence": 0, "model_type": "Insufficient Data"}
    
    # Prepare data
    prices_array = np.array(prices).reshape(-1, 1)
    scaler = MinMaxScaler()
    scaled_prices = scaler.fit_transform(prices_array)
    
    # Create features (time series)
    X = np.array(range(len(scaled_prices))).reshape(-1, 1)
    y = scaled_prices.flatten()
    
    # Train model
    model = LinearRegression()
    model.fit(X, y)
    
    # Predict for each day
    predictions = []
    for day in range(1, days_ahead + 1):
        next_time = len(prices) + day - 1
        prediction_scaled = model.predict([[next_time]])[0]
        prediction = scaler.inverse_transform([[prediction_scaled]])[0][0]
        predictions.append(float(prediction))
    
    # Calculate confidence based on R-squared
    confidence = max(60, min(95, model.score(X, y) * 100))
    
    return {
        "predictions": predictions,
        "confidence": float(confidence),
        "model_type": "Linear Regression"
    }

if __name__ == "__main__":
    # Get prices and days from command line arguments
    prices_json = sys.argv[1]
    days_ahead = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    prices = json.loads(prices_json)
    
    result = predict_price(prices, days_ahead)
    print(json.dumps(result))