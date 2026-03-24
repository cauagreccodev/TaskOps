import sqlite3 as sql

class TransactionObject():
    database = "database/BD_Tasks.db"
    connection = None
    curs = None
    connected = False

    def connect(self):
        TransactionObject.connection = sql.connect(TransactionObject.database,check_same_thread=False)
        TransactionObject.curs = TransactionObject.connection.cursor()
        TransactionObject.connected = True

    def disconnect(self):
        TransactionObject.connection.close()
        TransactionObject.connected = False

    def execute(self,sql,parms = None):     #sql ira receber o codigo do banco SQL em formato de texto string
        if TransactionObject.connected:
            if parms == None:               #pars de parameters, ira passar os dados para preencher a requisicao SQL
                TransactionObject.curs.execute(sql)
            else:
                TransactionObject.curs.execute(sql,parms)
            return True
        else:
            return False
        
    def fetchall(self):  #manda o cursor "buscar tudo"
        return TransactionObject.curs.fetchall()
    
    def persist(self): #anota memoria do bd temporariamente no rascunho
        if TransactionObject.connected:
            TransactionObject.connection.commit() #commit e igual a um salvar, ou um ctrl + s
            return True
        else:
            return False