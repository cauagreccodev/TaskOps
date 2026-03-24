from database.database import TransactionObject

def insert_users(nome,email):
    trans = TransactionObject()
    trans.connect()
    #especificar colunas
    
    trans.execute("INSERT INTO USERS(NOME, EMAIL) VALUES (?,?)",(nome,email)) #"NULL" cria um id automatico para mim
    trans.persist()
    
    #capturar o novo id
    novo_id = trans.curs.lastrowid

    trans.disconnect()
    return {"id": novo_id}

def view_users():
    trans = TransactionObject()
    trans.connect()
    trans.execute("SELECT * FROM USERS")
    rows = trans.fetchall()
    trans.disconnect()
    return rows

def search_users(nome,email):
    trans = TransactionObject()
    trans.connect()
    trans.execute("SELECT * FROM USERS WHERE NOME=? OR EMAIL=?",(nome,email))
    rows = trans.fetchall()
    trans.disconnect()
    return rows

def delete_users(id):
    trans = TransactionObject()
    trans.connect()
    trans.execute("DELETE FROM USERS WHERE ID = ?",(id,))
    trans.persist()
    trans.disconnect()

def update_users(id,nome,email):
    trans = TransactionObject()
    trans.connect()
    trans.execute("UPDATE USERS SET NOME=?,EMAIL=? WHERE ID=?",(nome,email,id))
    trans.persist()
    trans.disconnect()

def initDB():
    trans = TransactionObject()
    trans.connect()
    
    trans.persist()
    trans.disconnect()

initDB()