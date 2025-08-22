from flask import Flask, render_template, request, redirect, jsonify
import psycopg2

# cоздаём Flask-приложение
app = Flask(__name__)

# подключаемся к базе данных
conn = psycopg2.connect(
    dbname="car_repair",
    user="postgres",
    password="123451",
    host="localhost",
    port="5432"
)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit', methods=['POST'])
def submit():
    name = request.form['name']
    phone = request.form['phone']
    description = request.form['description']

    cur = conn.cursor()
    cur.execute(
        "INSERT INTO applications (name, phone, description) VALUES (%s, %s, %s)",
        (name, phone, description)
    )
    conn.commit()
    cur.close()

    # Если запрос через fetch
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        return jsonify({"status": "ok"}), 200

    return redirect('/')

# Запуск приложения
if __name__ == '__main__':
    app.run(debug=True)
