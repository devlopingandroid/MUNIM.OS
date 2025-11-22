from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
# UPDATE: ops router bhi import kar liya (saas, fraud ke sath)
from routers import saas, fraud, ops

app = FastAPI(title="Munim.ai Backend")

# CORS Setup (Frontend ko allow karne ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Hackathon mode: Allow sab kuch
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect Routes
# 1. Module: SaaS Audit (Zombie Killer)
app.include_router(saas.router, prefix="/api/saas", tags=["SaaS Audit"])

# 2. Module: Fraud Detective (Bill Scanner)
app.include_router(fraud.router, prefix="/api/fraud", tags=["Fraud Detective"])

# 3. Module: Company Brain (RAG Chatbot) - YE NAYA ADD KIYA HAI
app.include_router(ops.router, prefix="/api/ops", tags=["Company Brain"])

@app.get("/")
def home():
    return {"message": "Munim.ai Backend is Running 🚀"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)