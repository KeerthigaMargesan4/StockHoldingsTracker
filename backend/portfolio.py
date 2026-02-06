from flask import Blueprint, request, jsonify
from models import db, StockHolding
from flask_jwt_extended import jwt_required, get_jwt_identity
import yfinance as yf

portfolio_bp = Blueprint('portfolio', __name__, url_prefix='/portfolio')

@portfolio_bp.route('', methods=['GET'], strict_slashes=False)
@jwt_required()
def get_portfolio():
    user_id = get_jwt_identity()
    stocks = StockHolding.query.filter_by(user_id=user_id).all()
    result = [{'id': s.id, 'symbol': s.symbol, 'shares': s.shares, 'buy_price': s.buy_price} for s in stocks]
    return jsonify(result)

@portfolio_bp.route('/live', methods=['GET'], strict_slashes=False)
@jwt_required()
def get_live_portfolio():
    user_id = get_jwt_identity()
    stocks = StockHolding.query.filter_by(user_id=user_id).all()
    result = []

    for s in stocks:
        try:
            ticker = yf.Ticker(s.symbol+".NS")
            live_price = ticker.history(period="1d")['Close'].iloc[-1]
        except:
            live_price = 0
        result.append({
            'id': s.id,
            'symbol': s.symbol,
            'shares': s.shares,
            'buy_price': s.buy_price,
            'current_price': round(live_price, 2),
            'current_value': round(live_price * s.shares, 2)
        })

    total_value = round(sum([item['current_value'] for item in result]), 2)
    return jsonify({'stocks': result, 'total_portfolio_value': total_value})

@portfolio_bp.route('', methods=['POST'], strict_slashes=False)
@jwt_required()
def add_stock():
    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid JSON"}), 400

    symbol = data.get('symbol')
    quantity = data.get('quantity')
    price = data.get('price')

    if not symbol or not quantity or not price:
        return jsonify({"error": "Missing fields"}), 400

    user_id = int(get_jwt_identity())

    stock = StockHolding(
        user_id=user_id,
        symbol=symbol,
        shares=quantity,
        buy_price=price
    )

    db.session.add(stock)
    db.session.commit()

    return jsonify({"message": "Stock added successfully"}), 200

@portfolio_bp.route('/<int:stock_id>', methods=['PUT'])
@jwt_required()
def update_stock(stock_id):
    user_id = int(get_jwt_identity())
    data = request.get_json()

    stock = StockHolding.query.filter_by(
        id=stock_id, user_id=user_id
    ).first_or_404()

    stock.shares = data.get('quantity', stock.shares)
    stock.buy_price = data.get('price', stock.buy_price)

    db.session.commit()

    return jsonify({"message": "Stock updated successfully"})

@portfolio_bp.route('/<int:stock_id>', methods=['DELETE'])
@jwt_required()
def delete_stock(stock_id):
    user_id = int(get_jwt_identity())

    stock = StockHolding.query.filter_by(
        id=stock_id, user_id=user_id
    ).first_or_404()

    db.session.delete(stock)
    db.session.commit()

    return jsonify({"message": "Stock deleted successfully"})
