import os
from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

database_url = os.environ.get('DATABASE_URL', 'sqlite:///local.db')
if database_url.startswith('postgres://'):
    database_url = database_url.replace('postgres://', 'postgresql://', 1)

app.config['SQLALCHEMY_DATABASE_URI'] = database_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class Presente(db.Model):
    id = db.Column(db.String(100), primary_key=True)
    nome = db.Column(db.String(200), nullable=False)
    confirmado = db.Column(db.Boolean, default=False)
    confirmado_por = db.Column(db.String(120), nullable=True)


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok'}), 200


@app.route('/presentes', methods=['GET'])
def get_presentes():
    presentes = Presente.query.all()
    resultado = [
        {
            'id': p.id,
            'nome': p.nome,
            'confirmado': p.confirmado,
        }
        for p in presentes
    ]
    return jsonify(resultado)


@app.route('/presentes/<string:presente_id>/confirmar', methods=['POST'])
def confirmar_presente(presente_id):
    data = request.get_json(silent=True) or {}
    nome_convidado = (data.get('convidado') or '').strip() or None
    nome_presente = (data.get('nome') or '').strip() or presente_id.replace('-', ' ').title()

    presente = db.session.get(Presente, presente_id)

    if not presente:
        novo_presente = Presente(
            id=presente_id,
            nome=nome_presente,
            confirmado=True,
            confirmado_por=nome_convidado,
        )
        db.session.add(novo_presente)
        db.session.commit()
        return jsonify({'mensagem': 'Presente criado e confirmado com sucesso!'}), 201

    if presente.confirmado:
        return jsonify({'erro': 'Presente já foi confirmado por outro convidado.'}), 400

    presente.confirmado = True
    if nome_convidado:
        presente.confirmado_por = nome_convidado
    db.session.commit()
    return jsonify({'mensagem': 'Presente confirmado com sucesso!'}), 200


@app.route('/resetar-testes', methods=['GET'])
def resetar_testes():
    Presente.query.delete()
    db.session.commit()
    return jsonify({'mensagem': 'Banco de dados resetado com sucesso!'}), 200


with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True)
