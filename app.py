from flask import Flask, render_template, jsonify
import random

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/data')
def data():
    return jsonify({
        "status": random.choice(["Running", "Stopped"]),
        "motor_speed": random.randint(100, 300),
        "seed_count": random.randint(50, 200),
        "soil_depth": random.randint(5, 15),
        "conveyor": random.choice(["Active", "Idle"])
    })

if __name__ == '__main__':
    app.run(debug=True)