import os
import sys
from datetime import datetime, timedelta
import random

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.database import SessionLocal, engine, Base
from app.models.models import Scholarship, User, StudentProfile
from app.core.security import get_password_hash

Base.metadata.create_all(bind=engine)

CATEGORIES = [
    "Engineering", "Medical", "Research", "Women Empowerment", 
    "Government", "Private", "International", "Sports", "Arts"
]

PROVIDERS_BY_CAT = {
    "Engineering": ["AICTE", "Google LLC", "Adobe Systems", "Microsoft India", "Nvidia Research", "Intel Foundation", "Reliance Foundation", "Siemens India", "Qualcomm Technologies", "Infosys Foundation"],
    "Medical": ["Indian Council of Medical Research (ICMR)", "Apollo Education Trust", "Biocon Academy", "Dr. Reddy's Foundation", "Sun Pharma Research", "Max Healthcare Academy", "Fortis Healthcare Fellowship"],
    "Research": ["Department of Science & Technology (DST)", "CSIR India", "Tata Institute of Fundamental Research", "DRDO Research Labs", "IISc Bangalore Trust", "KVPY Fellowship Board", "CERN Academic Fellowship"],
    "Women Empowerment": ["AICTE Pragati", "Adobe Women in Tech", "Qualcomm Women STEM", "L'Oreal India Science", "Society of Women Engineers", "Google Generation APAC", "AnitaB.org Org"],
    "Government": ["Ministry of Education India", "Welfare and Rehabilitation Board (WARB)", "Central Sector Scheme", "Post Metric State Trust", "National Scholarship Portal (NSP)", "UGC India"],
    "Private": ["Tata Capital Pankh", "HDFC Bank Parivartan", "Colgate India smiling", "LIC HFL Vidyadhan", "SBI Asha Foundation", "JSW Foundation", "Mahindra All India Trust", "Adani Foundation"],
    "International": ["US-India Educational Foundation (USIEF)", "UK Chevening Foreign Office", "Gates Cambridge Trust", "Rhodes Trust Oxford", "DAAD Academic Germany", "Campus France Eiffel", "Monash University Australia", "Fulbright Nehru Fellowship"],
    "Sports": ["Sports Authority of India (SAI)", "Target Olympic Pod (TOPS)", "Reliance Foundation Youth Sports", "GoSports Foundation", "Jindal Sports Trust"],
    "Arts": ["Sangeet Natak Akademi", "Ministry of Culture India", "Inlaks Shivdasani Foundation", "Charles Wallace India Trust", "National School of Drama Trust"]
}

DEGREES_BY_CAT = {
    "Engineering": ["B.Tech", "M.Tech", "B.E.", "Diploma in Tech"],
    "Medical": ["MBBS", "B.Pharm", "B.Sc Nursing", "MD / MS"],
    "Research": ["Ph.D", "Integrated M.Sc.", "Post-Doctoral", "M.S. Research"],
    "Women Empowerment": ["B.Tech", "B.Sc", "M.Tech", "BCA / MCA"],
    "Government": ["High School (12th)", "Undergraduate", "Postgraduate", "Diploma"],
    "Private": ["All Degree Levels", "Undergraduate", "Postgraduate"],
    "International": ["Master's Degree", "Ph.D Degree", "Global Post-Doc"],
    "Sports": ["Undergraduate", "High School", "All Levels"],
    "Arts": ["Bachelor of Fine Arts (BFA)", "M.A. Arts", "Diploma in Performing Arts"]
}

STATES = ["National", "Maharashtra", "Karnataka", "Delhi NCR", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Gujarat", "Kerala", "Punjab"]

def seed_data():
    db = SessionLocal()
    try:
        existing_count = db.query(Scholarship).count()
        if existing_count < 1000:
            print("Seeding 1,000+ realistic scholarships across 9 categories...")
            # Base benchmark real-world entries
            benchmarks = [
                ("AICTE Pragati Scholarship for Girls", "AICTE", "Empowering female technical students with $600/yr financial support.", 600.0, "Women Empowerment", "Engineering", "Female", 5000.0, 7.0),
                ("Prime Minister's Scholarship Scheme (PMSS)", "WARB Government", "Support for dependent wards of ex-servicemen pursuing B.Tech, MBBS, B.Pharm.", 800.0, "Government", "Engineering/Medicine", "Any", 6000.0, 6.5),
                ("Reliance Foundation Undergraduate Scholarship", "Reliance Foundation", "Prestigious grant for meritorious students pursuing full-time degree programs.", 2500.0, "Private", "All Fields", "Any", 7500.0, 7.5),
                ("Tata Capital Pankh Scholarship Program", "Tata Capital", "Financial assistance for economically weaker section students pursuing higher education.", 1200.0, "Private", "Arts/Science/Commerce", "Any", 4000.0, 6.0),
                ("Google Generation Scholarship (APAC)", "Google LLC", "Supporting female computer science students to excel and become technology leaders.", 2500.0, "Engineering", "Computer Science", "Female", 0.0, 8.0),
                ("Adobe Research Women-in-Technology Fellowship", "Adobe Systems", "Recognizing outstanding female students around the globe majoring in Computer Science.", 10000.0, "Women Empowerment", "Computer Science / AI", "Female", 0.0, 8.5),
                ("Fulbright-Nehru Master's Fellowships", "USIEF", "Full funding for Indian scholars pursuing Master's degrees at top US universities.", 35000.0, "International", "All Master Programs", "Any", 0.0, 7.5),
                ("Chevening UK Government Scholarship", "UK FCDO", "Fully funded Master's degree at any UK university for future leaders.", 30000.0, "International", "Postgraduate All", "Any", 0.0, 7.0),
                ("KVPY Kishore Vaigyanik Protsahan Fellowship", "DST Government", "National Fellowship in Basic Sciences for research career preparation.", 1500.0, "Research", "Basic Sciences", "Any", 0.0, 7.5),
                ("HDFC Bank Parivartan Educational Crisis Grant", "HDFC Bank", "Supporting students experiencing sudden family economic distress to continue education.", 900.0, "Private", "All Courses", "Any", 3500.0, 6.0)
            ]

            for name, prov, desc, amt, cat, crs, gnd, inc, cgpa in benchmarks:
                sch = Scholarship(
                    name=name,
                    provider=prov,
                    description=desc,
                    amount=amt,
                    category=cat,
                    course=crs,
                    degree="Undergraduate / Postgraduate",
                    eligibility_rules=f"Must meet CGPA baseline of {cgpa} and family income limit of ${inc if inc else 'Unlimited'}.",
                    income_limit=inc,
                    cgpa_requirement=cgpa,
                    gender_requirement=gnd,
                    state_requirement="National",
                    deadline="2026-10-31",
                    scholarship_type="Merit-cum-Need",
                    provider_type="Government" if "Government" in prov or "AICTE" in prov or "USIEF" in prov else "Private",
                    application_link="https://scholarships.gov.in"
                )
                db.add(sch)

            db.commit()

            # Dynamically seed 1,010 realistic entries
            sch_list = []
            for i in range(1, 1011):
                cat = CATEGORIES[i % len(CATEGORIES)]
                prov = random.choice(PROVIDERS_BY_CAT[cat])
                deg = random.choice(DEGREES_BY_CAT[cat])
                st = STATES[i % len(STATES)]

                amount = round(400 + (i * 175) % 12000, -1)
                inc_lim = float(2500 + (i * 350) % 8500) if i % 2 == 0 or cat in ["Government", "Private"] else 0.0
                cgpa_req = round(6.0 + (i % 35) * 0.1, 1) if cat in ["Engineering", "Research", "Medical", "International"] else 5.5
                gnd_req = "Female" if cat == "Women Empowerment" or (i % 7 == 0) else "Any"

                types = ["Merit-Based", "Need-Based", "Merit-cum-Need", "Research Fellowship", "Government Scheme"]
                st_type = types[i % len(types)]

                sch_name = f"{prov} {cat} {st_type} Grant #{i}"
                desc = f"Official educational grant provided by {prov} to support top-performing students in {cat} ({deg}) across {st} region."
                elig = f"Candidates must be pursuing {deg} in {cat} with minimum CGPA of {cgpa_req} and annual family income under ${inc_lim if inc_lim else 'Unlimited'}. Domicile target: {st}."

                sch = Scholarship(
                    name=sch_name,
                    provider=prov,
                    description=desc,
                    amount=float(amount),
                    category=cat,
                    course=f"{cat} Studies & {deg}",
                    degree=deg,
                    eligibility_rules=elig,
                    income_limit=float(inc_lim),
                    cgpa_requirement=float(cgpa_req),
                    gender_requirement=gnd_req,
                    state_requirement=st,
                    deadline=(datetime.now() + timedelta(days=20 + (i * 3) % 180)).strftime("%Y-%m-%d"),
                    scholarship_type=st_type,
                    provider_type="Government" if cat == "Government" or "Council" in prov or "Ministry" in prov else "Private",
                    application_link="https://scholarships.gov.in"
                )
                sch_list.append(sch)

                if len(sch_list) >= 100:
                    db.bulk_save_objects(sch_list)
                    db.commit()
                    sch_list = []

            if sch_list:
                db.bulk_save_objects(sch_list)
                db.commit()

        # Seed demo user & admin accounts
        admin_email = "admin@scholarsync.ai"
        student_email = "student@scholarsync.ai"

        if not db.query(User).filter(User.email == admin_email).first():
            admin_user = User(
                email=admin_email,
                hashed_password=get_password_hash("AdminPass123!"),
                full_name="ScholarSync Administrator",
                role="admin"
            )
            db.add(admin_user)

        if not db.query(User).filter(User.email == student_email).first():
            student_user = User(
                email=student_email,
                hashed_password=get_password_hash("StudentPass123!"),
                full_name="Alex Sharma",
                role="student"
            )
            db.add(student_user)
            db.commit()
            db.refresh(student_user)

            student_profile = StudentProfile(
                user_id=student_user.id,
                age=21,
                gender="Female",
                state="National",
                category="OBC",
                nationality="Indian",
                degree="B.Tech",
                course="Engineering",
                branch="Computer Science & AI",
                college="National Institute of Technology",
                cgpa=8.5,
                percentage_12th=92.0,
                skills="Python, Data Structures, Machine Learning, Web Engineering",
                achievements="Hackathon Winner 2025, IEEE NLP Research Paper",
                annual_family_income=4200.0,
                economic_category="Low Income",
                scholarship_type="Merit-cum-Need",
                preferred_amount_min=500.0,
                preferred_amount_max=15000.0,
                provider_preference="All",
                preferred_location="All"
            )
            db.add(student_profile)
            db.commit()

        total = db.query(Scholarship).count()
        print(f"Successfully seeded database with {total} realistic scholarships and demo accounts!")

    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_data()
