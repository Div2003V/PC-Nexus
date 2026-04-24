const RandomForestRegressor = require('scikit-learn').RandomForestRegressor;

const model = new RandomForestRegressor();
model.fit(X_train, y_train);

async function benchmark(cpu, gpu, ram) {
  const prediction = model.predict([[cpu, gpu, ram]]);
  return {
    predicted_fps: prediction[0]
  };
}

module.exports = benchmark;
