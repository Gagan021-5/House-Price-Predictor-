from flask import request,jsonify,Flask
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
app = Flask(__name__)

mymodel = joblib.load("models/housepred.pkl")

CORS(app)

@app.route("/")
def hello():
 return jsonify({"msg":"hello backend!"})

@app.route("/predict",methods=["POST"])
def predict():
  try:
        data = request.get_json()
        print("📥 Received data:", data)  
        df = pd.DataFrame([data])
        prediction = mymodel.predict(df)[0]

        print(" Prediction:", prediction)
        return jsonify({"prediction": [float(prediction)]})
  except Exception as e:
      print("Prediction Error:", e)
      return jsonify({"error": str(e)})


if __name__ == "__main__":
    app.run(debug=True)