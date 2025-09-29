from flask import Flask
import mysql.connector
import json
from flask_cors import CORS
from flask import request

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

def favorite_colors() -> list[dict]:
    config = {
        'user': 'root',
        'password': 'root',
        'host': 'db',
        'port': '3306',
        'database': 'knights'
    }
    connection = mysql.connector.connect(**config)
    cursor = connection.cursor()
    cursor.execute('SELECT * FROM favorite_colors')
    results = [{name: color} for (name, color) in cursor]
    cursor.close()
    connection.close()

    return results

@app.route('/')
def index() -> str:
    return json.dumps({'favorite_colors': favorite_colors()})

@app.route('/add-color', methods=['POST', 'OPTIONS'])
def add_color():
    if request.method == 'OPTIONS':
        # CORS preflight response
        return '', 200
    data = request.get_json()
    name = data.get('name')
    color = data.get('color')
    if not name or not color:
        return json.dumps({'error': 'Missing name or color'}), 400
    config = {
        'user': 'root',
        'password': 'root',
        'host': 'db',
        'port': '3306',
        'database': 'knights'
    }
    connection = mysql.connector.connect(**config)
    cursor = connection.cursor()
    cursor.execute('INSERT INTO favorite_colors (name, color) VALUES (%s, %s)', (name, color))
    connection.commit()
    cursor.close()
    connection.close()
    return json.dumps({'success': True, 'name': name, 'color': color}), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0')