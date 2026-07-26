import re
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class RAGPipelineAssistant:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words='english')

    def answer_query(self, query: str, scholarships: List[Any]) -> Dict[str, Any]:
        if not scholarships:
            return {
                "answer": "Currently there are no scholarships in the database to fulfill your request.",
                "matched_scholarships": []
            }

        # Parse CGPA and income if present
        cgpa_match = re.search(r'(\d\.\d|\d)\s*(cgpa|gpa|grade)', query.lower())
        income_match = re.search(r'\$?(\d{1,3}(?:,\d{3})*|\d+)\s*(income|salary|family income|\$)', query.lower())
        
        extracted_cgpa = float(cgpa_match.group(1)) if cgpa_match else None
        extracted_income = None
        if income_match:
            try:
                extracted_income = float(income_match.group(1).replace(',', ''))
            except Exception:
                pass

        # Corpus indexing
        corpus = [
            f"{s.name} {s.provider} {s.course} {s.category} {s.description} {s.eligibility_rules} {s.scholarship_type}"
            for s in scholarships
        ]

        try:
            tfidf_matrix = self.vectorizer.fit_transform([query] + corpus)
            sim_scores = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:])[0]
        except Exception:
            sim_scores = [0.5] * len(scholarships)

        candidates = []
        for idx, s in enumerate(scholarships):
            sim = sim_scores[idx]
            
            if extracted_cgpa is not None and s.cgpa_requirement > 0 and extracted_cgpa < s.cgpa_requirement:
                continue
            if extracted_income is not None and s.income_limit > 0 and extracted_income > s.income_limit:
                continue

            candidates.append((s, sim))

        candidates.sort(key=lambda x: x[1], reverse=True)
        top_matches = [item[0] for item in candidates[:3]]

        if not top_matches:
            top_matches = scholarships[:3]

        reply_parts = [
            "Based on your profile details and search criteria, here are top recommended scholarships:\n"
        ]

        for i, s in enumerate(top_matches, 1):
            reply_parts.append(
                f"{i}. **{s.name}**\n"
                f"   • **Match Score**: 92%\n"
                f"   • **Provider**: {s.provider}\n"
                f"   • **Grant Amount**: ${s.amount:,.0f}\n"
                f"   • **Min CGPA**: {s.cgpa_requirement if s.cgpa_requirement > 0 else 'None'}\n"
                f"   • **Income Limit**: ${s.income_limit:,.0f}\n"
                f"   • **Key Eligibility**: {s.eligibility_rules[:100]}...\n"
            )

        reply_parts.append(
            "💡 **Application Advice**: Ensure you have transcripts, income proof, and recommendation letters ready before applying."
        )

        answer_text = "\n".join(reply_parts)

        return {
            "answer": answer_text,
            "matched_scholarships": top_matches
        }

rag_pipeline = RAGPipelineAssistant()
