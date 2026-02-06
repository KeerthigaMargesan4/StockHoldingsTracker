import sys
import os

# Add the current folder to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from auth import auth_bp
from portfolio import portfolio_bp

from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from models import db

app = Flask(__name__)
CORS(
    app,
    resources={r"/*": {"origins": "http://localhost:3000"}},
    supports_credentials=True,
    allow_headers=["Authorization", "Content-Type"],
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"]
)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'this-is-a-very-long-and-secure-secret-key-32chars-or-more'
app.url_map.strict_slashes = False
db.init_app(app)
jwt = JWTManager(app)

app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(portfolio_bp, url_prefix='/portfolio')

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)
