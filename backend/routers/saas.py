from fastapi import APIRouter
from datetime import datetime

router = APIRouter()

# --- HARDCODED MOCK DATA (Corrected Keys) ---
MOCK_DATA = [
  {
    "id": 1,
    "name": "Rahul Sharma",
    "email": "rahul.sharma@munim.ai",
    "department": "Engineering",
    "employmentStatus": "employed",
    "status": "active",
    "apps": [
      { "name": "Slack", "lastLogin": "2025-11-22", "cost": 3000, "loginFrequency": "Daily" },
      { "name": "Zoom", "lastLogin": "2025-08-20", "cost": 2500, "loginFrequency": "Never" },
      { "name": "GitHub", "lastLogin": "2025-11-21", "cost": 2500, "loginFrequency": "Daily" },
      { "name": "Jira", "lastLogin": "2025-11-22", "cost": 3500, "loginFrequency": "Daily" },
      { "name": "Adobe CC", "lastLogin": "2025-08-25", "cost": 3500, "loginFrequency": "Rarely" }
    ]
  },
  {
    "id": 2,
    "name": "Priya Verma",
    "email": "priya.verma@munim.ai",
    "department": "Marketing",
    "employmentStatus": "left",
    "leftDate": "2025-10-15",
    "status": "inactive",
    "apps": [
      { "name": "Slack", "lastLogin": "2025-09-15", "cost": 3000, "loginFrequency": "Never" },
      { "name": "Adobe CC", "lastLogin": "2025-09-10", "cost": 3500, "loginFrequency": "Never" },
      { "name": "Zoom", "lastLogin": "2025-09-12", "cost": 2500, "loginFrequency": "Never" },
      { "name": "Canva Pro", "lastLogin": "2025-09-10", "cost": 3000, "loginFrequency": "Never" }
    ]
  },
  {
    "id": 3,
    "name": "Amit Kumar",
    "email": "amit.kumar@munim.ai",
    "department": "Design",
    "employmentStatus": "employed",
    "status": "warning",
    "apps": [
      { "name": "Figma", "lastLogin": "2025-11-22", "cost": 4000, "loginFrequency": "Daily" },
      { "name": "Adobe CC", "lastLogin": "2025-10-05", "cost": 3500, "loginFrequency": "Monthly" },
      { "name": "Slack", "lastLogin": "2025-09-20", "cost": 3000, "loginFrequency": "Rarely" },
      { "name": "Zoom", "lastLogin": "2025-09-15", "cost": 3000, "loginFrequency": "Rarely" }
    ]
  },
  {
    "id": 4,
    "name": "Sneha Patel",
    "email": "sneha.patel@munim.ai",
    "department": "Sales",
    "employmentStatus": "employed",
    "status": "active",
    "apps": [
      { "name": "Salesforce", "lastLogin": "2025-11-22", "cost": 3500, "loginFrequency": "Daily" },
      { "name": "Slack", "lastLogin": "2025-11-22", "cost": 3000, "loginFrequency": "Daily" },
      { "name": "Zoom", "lastLogin": "2025-11-20", "cost": 2000, "loginFrequency": "Weekly" }
    ]
  },
  {
    "id": 5,
    "name": "Vikram Singh",
    "email": "vikram.singh@munim.ai",
    "department": "Engineering",
    "employmentStatus": "left",
    "leftDate": "2025-09-20",
    "status": "inactive",
    "apps": [
      { "name": "GitHub", "lastLogin": "2025-08-15", "cost": 2500, "loginFrequency": "Never" },
      { "name": "Jira", "lastLogin": "2025-08-14", "cost": 3500, "loginFrequency": "Never" },
      { "name": "Slack", "lastLogin": "2025-08-16", "cost": 3000, "loginFrequency": "Never" },
      { "name": "AWS Console", "lastLogin": "2025-08-12", "cost": 4000, "loginFrequency": "Never" },
      { "name": "Zoom", "lastLogin": "2025-08-15", "cost": 2500, "loginFrequency": "Never" },
      { "name": "Postman", "lastLogin": "2025-08-10", "cost": 2500, "loginFrequency": "Never" }
    ]
  }
]

@router.get("/audit")
async def audit_saas():
    raw_data = MOCK_DATA
    
    # Fixed date for Hackathon demo consistency (Nov 22, 2025)
    current_date = datetime(2025, 11, 22) 
    
    processed_users = []

    for user in raw_data:
        processed_apps = []
        user_total_cost = 0
        user_potential_savings = 0
        zombie_app_count = 0
        
        for app in user["apps"]:
            # FIX: Corrected key access to match MOCK_DATA ("lastLogin")
            last_login_date = datetime.strptime(app["lastLogin"], "%Y-%m-%d")
            days_inactive = (current_date - last_login_date).days
            
            # Determine Status
            status = "active"
            if days_inactive > 30:
                status = "zombie"
                zombie_app_count += 1
                user_potential_savings += app["cost"]
            
            user_total_cost += app["cost"]

            # Create the App object expected by Frontend
            processed_apps.append({
                "name": app["name"],
                "lastLogin": app["lastLogin"],
                "status": status,
                "cost": app["cost"],
                "loginFrequency": app["loginFrequency"],
                "daysInactive": days_inactive
            })

        # Create the User object
        processed_users.append({
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "department": user["department"],
            "status": user["status"],
            "employmentStatus": user["employmentStatus"],
            "leftDate": user.get("leftDate", None),
            "totalApps": len(processed_apps),
            "zombieApps": zombie_app_count,
            "totalCost": user_total_cost,
            "potentialSavings": user_potential_savings,
            "apps": processed_apps
        })

    return processed_users