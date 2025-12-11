import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from sklearn.preprocessing import MinMaxScaler
import sys
import json
import warnings
warnings.filterwarnings('ignore')

class CryptoPriceLSTM:
    def __init__(self, sequence_length=60):
        self.sequence_length = sequence_length
        self.scaler = MinMaxScaler(feature_range=(0, 1))
        self.model = None
        
    def prepare_data(self, prices):
        """Prepare data for LSTM training"""
        prices_array = np.array(prices).reshape(-1, 1)
        scaled_data = self.scaler.fit_transform(prices_array)
        
        X, y = [], []
        for i in range(self.sequence_length, len(scaled_data)):
            X.append(scaled_data[i-self.sequence_length:i, 0])
            y.append(scaled_data[i, 0])
            
        return np.array(X), np.array(y)
    
    def build_model(self, input_shape):
        """Build LSTM model"""
        model = Sequential([
            LSTM(50, return_sequences=True, input_shape=input_shape),
            Dropout(0.2),
            LSTM(50, return_sequences=True),
            Dropout(0.2),
            LSTM(50),
            Dropout(0.2),
            Dense(1)
        ])
        model.compile(optimizer='adam', loss='mean_squared_error')
        return model
    
    def train_and_predict(self, prices, days_ahead=1):
        """Train LSTM and make predictions"""
        if len(prices) < self.sequence_length + 10:
            return self.fallback_prediction(prices, days_ahead)
        
        try:
            X, y = self.prepare_data(prices)
            if len(X) < 10:
                return self.fallback_prediction(prices, days_ahead)
            
            # Build and train model
            self.model = self.build_model((X.shape[1], 1))
            X = X.reshape((X.shape[0], X.shape[1], 1))
            
            # Train with minimal epochs for real-time performance
            self.model.fit(X, y, epochs=20, batch_size=32, verbose=0)
            
            # Prepare prediction input
            last_sequence = np.array(prices[-self.sequence_length:]).reshape(-1, 1)
            last_sequence_scaled = self.scaler.transform(last_sequence)
            
            predictions = []
            current_sequence = last_sequence_scaled.copy()
            
            for _ in range(days_ahead):
                pred_input = current_sequence[-self.sequence_length:].reshape(1, self.sequence_length, 1)
                pred_scaled = self.model.predict(pred_input, verbose=0)[0][0]
                
                # Update sequence for next prediction
                current_sequence = np.append(current_sequence, [[pred_scaled]], axis=0)
                predictions.append(pred_scaled)
            
            # Scale back predictions
            predictions_array = np.array(predictions).reshape(-1, 1)
            predictions_actual = self.scaler.inverse_transform(predictions_array).flatten()
            
            # Calculate confidence based on recent price volatility
            recent_volatility = np.std(prices[-30:]) / np.mean(prices[-30:])
            confidence = max(65, min(90, 85 - (recent_volatility * 100)))
            
            return {
                "predictions": predictions_actual.tolist(),
                "confidence": float(confidence),
                "model_type": "LSTM"
            }
            
        except Exception as e:
            return self.fallback_prediction(prices, days_ahead)
    
    def fallback_prediction(self, prices, days_ahead):
        """Simple linear regression fallback"""
        from sklearn.linear_model import LinearRegression
        
        X = np.array(range(len(prices))).reshape(-1, 1)
        y = np.array(prices)
        
        model = LinearRegression()
        model.fit(X, y)
        
        predictions = []
        for i in range(days_ahead):
            pred = model.predict([[len(prices) + i]])[0]
            predictions.append(float(pred))
        
        return {
            "predictions": predictions,
            "confidence": 70.0,
            "model_type": "Linear"
        }

def predict_crypto_price(prices, days_ahead=1):
    """Main prediction function"""
    predictor = CryptoPriceLSTM()
    return predictor.train_and_predict(prices, days_ahead)

if __name__ == "__main__":
    prices_json = sys.argv[1]
    days_ahead = int(sys.argv[2]) if len(sys.argv) > 2 else 1
    
    prices = json.loads(prices_json)
    result = predict_crypto_price(prices, days_ahead)
    print(json.dumps(result))