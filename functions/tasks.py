from database.database import TransactionObject
        
def insert_tasks(titulo,descricao,status,prioridade,responsavel_id):
    trans = TransactionObject()
    trans.connect()
    trans.execute("INSERT INTO TASKS (TITULO,DESCRICAO,STATUS,PRIORIDADE,RESPONSAVEL_ID) VALUES (?,?,?,?,?)",(titulo,descricao,status,prioridade,responsavel_id)) #"NULL" cria um id automatico para mim
    trans.persist()
    trans.disconnect()

def view_tasks():
    trans = TransactionObject()
    trans.connect()
    trans.execute("SELECT t.ID, t.TITULO,t.DESCRICAO,t.STATUS,t.PRIORIDADE,t.RESPONSAVEL_ID,t.CRIADO_EM,u.NOME,u.EMAIL FROM TASKS t LEFT JOIN USERS u ON t.RESPONSAVEL_ID = u.ID")
    rows = trans.fetchall()
    trans.disconnect()
    return rows

def search_tasks(titulo="",descricao="",status="",prioridade="",responsavel_id=""):
    trans = TransactionObject()
    trans.connect()
    trans.execute("SELECT * FROM TASKS WHERE TITULO=? OR DESCRICAO=? OR STATUS=? OR PRIORIDADE=? OR RESPONSAVEL_ID=?",(titulo,descricao,status,prioridade,responsavel_id))
    rows = trans.fetchall()
    trans.disconnect()
    return rows

def delete_tasks(id):
    trans = TransactionObject()
    trans.connect()
    trans.execute("DELETE FROM TASKS WHERE ID = ?",(id,))
    trans.persist()
    trans.disconnect()

def update_tasks(id,titulo,descricao,status,prioridade,responsavel_id):
    trans = TransactionObject()
    trans.connect()
    trans.execute("UPDATE TASKS SET TITULO=?,DESCRICAO=?,STATUS=?,PRIORIDADE=?, RESPONSAVEL_ID=? WHERE ID=?",(titulo,descricao,status,prioridade,responsavel_id,id))
    trans.persist()
    trans.disconnect()

def initDB():
    trans = TransactionObject()
    trans.connect()
    
    trans.persist()
    trans.disconnect()

initDB()

    
