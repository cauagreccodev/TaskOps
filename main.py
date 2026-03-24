from fastapi import FastAPI
from functions import tasks
from functions import users
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"], # Permite qualquer origem
    allow_credentials=True,
    allow_methods=["*"], # Permite todos os verbos (GET, POST, etc.)
    allow_headers=["*"], # Permite todos os cabeçalhos
)

@app.get("/")

def rota_principal():
    return {"mensagem":"API Rodando"}

class Task(BaseModel):
    titulo: str
    descricao: str
    status: str
    prioridade:str
    responsavel_id:int


@app.post("/tasks")
def create_tasks(newTask:Task):
    return tasks.insert_tasks(newTask.titulo,newTask.descricao,newTask.status,newTask.prioridade,newTask.responsavel_id)

@app.get("/tasks")
def read_tasks():
    raw_tasks = tasks.view_tasks()

    format_tasks =[]

    for i in raw_tasks:
        format_tasks.append({
            "id": i[0],
            "titulo": i[1],
            "descricao": i[2],
            "status": i[3],
            "prioridade": i[4],
            "responsavel_id": i[5],
            "criado_em": i[6] if len(i) > 6 else None,
            "responsavel_nome": i[7] if len(i) > 7 else None,
            "responsavel_email": i[8] if len(i) > 8 else None,
            
        })
    return format_tasks

@app.put("/tasks/{id}")
def update_tasks(id:int,newTask:Task):
    return tasks.update_tasks(id,newTask.titulo,newTask.descricao,newTask.status,newTask.prioridade,newTask.responsavel_id)

@app.delete("/tasks/{id}")
def delete_tasks(id: int):
    return tasks.delete_tasks(id)

class User(BaseModel):
    nome: str
    email: str

@app.post("/users")
def create_users(newUser:User):
    return users.insert_users(newUser.nome,newUser.email)

@app.get("/users")
def read_users():
    raw_users = users.view_users()

    format_users = []

    for i in raw_users:
        format_users.append({
            "id": i[0],
            "nome": i[1],
            "email": i[2]
    })
    return format_users

@app.put("/users/{id}")
def update_users(id:int,newUser:User):
    return users.update_users(id,newUser.nome,newUser.email)

@app.delete("/users/{id}")
def delete_users(id: int):
    return users.delete_users(id)
