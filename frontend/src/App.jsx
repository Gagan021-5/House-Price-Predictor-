import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { BackgroundGradient } from "./components/ui/background-gradient";

function App() {
  const { register, handleSubmit, reset } = useForm();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", data);
      if (res.data && res.data.prediction?.length > 0) {
        setPrediction(res.data.prediction[0]);
      } else {
        setError("Prediction not returned from backend.");
      }
      reset();
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-950">
      <BackgroundGradient>
        <div className="w-full max-w-5xl mx-auto p-8 bg-gray-900/60 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-800">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-100">
            🏠 House Price Predictor
          </h1>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {["bedrooms", "bathrooms", "sqft_living", "sqft_lot", "floors"].map(
              (key) => (
                <div key={key} className="col-span-1">
                  <label className="block text-gray-300 mb-2 capitalize text-sm sm:text-base">
                    {key.replace("_", " ")}
                  </label>
                  <input
                    type="number"
                    step="any"
                    {...register(key, { required: true })}
                    className="w-full px-3 py-2 bg-gray-800 text-gray-100 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              )
            )}

            <div>
              <label className="block text-gray-300 mb-2 text-sm sm:text-base">
                View
              </label>
              <select
                {...register("view", { required: true })}
                className="w-full px-3 py-2 bg-gray-800 text-gray-100 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Select view</option>
                <option value="None">None</option>
                <option value="Poor">Poor</option>
                <option value="Average">Average</option>
                <option value="Good">Good</option>
                <option value="Excellent">Excellent</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2 text-sm sm:text-base">
                Grade
              </label>
              <select
                {...register("grade", { required: true })}
                className="w-full px-3 py-2 bg-gray-800 text-gray-100 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Select grade</option>
                <option value="Low">Low</option>
                <option value="Below Average">Below Average</option>
                <option value="Average">Average</option>
                <option value="Above Average">Above Average</option>
                <option value="Excellent">Excellent</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-300 mb-2 text-sm sm:text-base">
                Condition
              </label>
              <select
                {...register("condition", { required: true })}
                className="w-full px-3 py-2 bg-gray-800 text-gray-100 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                <option value="">Select condition</option>
                <option value="Poor">Poor</option>
                <option value="Fair">Fair</option>
                <option value="Average">Average</option>
                <option value="Good">Good</option>
                <option value="Excellent">Excellent</option>
              </select>
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3">
              <label className="block text-gray-300 mb-2 text-sm sm:text-base">
                Zipcode
              </label>
              <input
                type="text"
                {...register("zipcode", { required: true })}
                className="w-full px-3 py-2 bg-gray-800 text-gray-100 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
                placeholder="e.g. 98178"
              />
            </div>

            <div className="col-span-1 sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer bg-slate-800 text-white py-3 rounded-lg font-semibold  hover:bg-gradient-to-r hover:from-cyan-400 to-indigo-700
   transition duration-200"
              >
                {loading ? "Predicting..." : "Predict Price"}
              </button>
            </div>
          </form>

          {prediction && (
            <div className="mt-8 text-center bg-gray-800/40 border border-gray-700/30 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-200 mb-2">
                💰 Predicted Price:
              </h2>
              <p className="text-3xl font-semibold text-green-400 tracking-wide">
                {prediction.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                })}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 text-center text-red-400 font-medium">
              {error}
            </div>
          )}
        </div>
      </BackgroundGradient>
    </div>
  );
}

export default App;
