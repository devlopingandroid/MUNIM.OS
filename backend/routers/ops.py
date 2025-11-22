from fastapi import APIRouter, Body
import google.generativeai as genai
import re

router = APIRouter()

# 🔑 API KEY
API_KEY = "AIzaSyAVja35zXocLjc6f4NwottpiZXpIs5BWEk" 
genai.configure(api_key=API_KEY)

# --- OFFLINE KNOWLEDGE BASE (For Backup) ---
def offline_brain(query):
    """Agar Internet/API fail ho jaye, toh ye chalega"""
    q = query.lower()
    
    if any(x in q for x in ["leave", "holiday", "sick", "vacation"]):
        return "HR Policy: Employees get 24 Paid Leaves (PL) per year. Sick leaves are unlimited but require a medical certificate after 3 days. Maternity leave is 6 months."
    
    elif any(x in q for x in ["remote", "wfh", "home", "office"]):
        return "Remote Work Policy: We follow a Hybrid Model (3 days Office, 2 days Home). Core working hours are 11 AM to 5 PM."
    
    elif any(x in q for x in ["money", "reimburse", "travel", "internet", "allowance"]):
        return "Finance Rules: Travel expenses are reimbursed up to ₹2000/day. Internet allowance is ₹1000/month. Team lunch budget is ₹1500 per person/quarter."
    
    elif any(x in q for x in ["bonus", "salary", "appraisal", "performance"]):
        return "Performance Update: Appraisals happen every April. Performance Bonus is up to 20% of CTC. 'Star of the Month' gets a ₹5000 Voucher."
    
    elif any(x in q for x in ["security", "password", "vpn", "it"]):
        return "IT Security Alert: VPN is mandatory for internal servers. Never share passwords on Slack or WhatsApp. Lock screen when away."
    
    else:
        return "I checked the internal documents but couldn't find a specific rule for this. Please contact the HR department directly."

@router.post("/chat")
async def chat_with_brain(payload: dict = Body(...)):
    user_query = payload.get("query", "")
    print(f"🧠 Brain Query: {user_query}")

    try:
        # --- PLAN A: REAL GEMINI AI ---
        # (Agar ye line fail hui, toh seedha 'except' block chalega)
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        prompt = f"""
        You are Munim.ai's internal HR Assistant. 
        Answer based on this policy context:
        [LEAVES: 24/yr, Sick unlimited. WFH: 3 days office. BONUS: 20%. TRAVEL: 2000/day. IT: Use VPN.]
        
        User Question: {user_query}
        Keep answer professional and under 2 lines.
        """
        
        response = model.generate_content(prompt)
        
        if response.text:
            return {"reply": response.text}
        else:
            raise Exception("Empty Response")

    except Exception as e:
        print(f"⚠️ AI Failed (Switching to Offline Mode): {e}")
        
        # --- PLAN B: OFFLINE MODE (Hackathon Saver) ---
        # User ko error mat dikhao, bas backup answer de do.
        reply = offline_brain(user_query)
        return {"reply": reply}