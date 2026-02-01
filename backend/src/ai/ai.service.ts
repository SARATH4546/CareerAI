import { Injectable } from '@nestjs/common';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AiService {
    private genAI: GoogleGenerativeAI;
    private model: any;

    constructor(private configService: ConfigService) {
        const apiKey = this.configService.get<string>('GEMINI_API_KEY');
        // Initialize Gemini only if key exists (handled gracefully via environment)
        if (apiKey) {
            this.genAI = new GoogleGenerativeAI(apiKey);
            // Use gemini-1.5-flash (latest stable model, gemini-pro is deprecated)
            this.model = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        }
    }

    async generateCareerAdvice(userProfile: any, assessmentResponses: any) {
        if (!this.model) {
            console.log("⚠️ Gemini API key not configured, using fallback recommendations");
            return this.generateFallbackRecommendations(userProfile, assessmentResponses);
        }

        const prompt = `
      You are an expert Career Counselor for Indian students.
      Analyze the following student profile and assessment responses to provide personalized career recommendations.

      **Student Profile:**
      - Education Stage: ${userProfile.currentStage}
      - Interests: ${userProfile.interests?.join(', ')}
      - Career Goal: ${userProfile.careerGoal || 'Undecided'}
      - Strengths (Self-reported): ${userProfile?.strengths || 'Not provided'}
      
      **Assessment Responses:**
      ${JSON.stringify(assessmentResponses)}

      **Task:**
      1. Analyze the student's compatibility with their stated career goal (if any).
      2. Suggest top 3 career paths suitable for them.
      3. For each path, provide a brief description, required exams in India, and key colleges.
      4. Provide a "Match Score" (0-100%) based on their profile.
      
      **Output Format:**
      Return strictly a JSON object with this structure:
      {
        "analysis": "Brief analysis of the student's profile...",
        "recommendations": [
            {
                "career": "Career Name",
                "description": "Why this is a good fit...",
                "exams": ["Exam 1", "Exam 2"],
                "colleges": ["College 1", "College 2"],
                "matchScore": 85
            }
        ]
      }
      Do not include markdown formatting like \`\`\`json. Just the raw JSON string.
    `;

        try {
            console.log('Calling Gemini API with prompt...');
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            let text = response.text();
            console.log('Gemini API raw response:', text);

            // Clean cleanup if model adds markdown blocks
            text = text.replace(/```json/g, '').replace(/```/g, '').trim();

            return JSON.parse(text);
        } catch (error) {
            console.error("AI Generation Error:", error.message);
            console.log("⚠️ Gemini API unavailable, using fallback recommendations");

            // Fallback: Generate intelligent recommendations based on user data
            return this.generateFallbackRecommendations(userProfile, assessmentResponses);
        }
    }

    private generateFallbackRecommendations(userProfile: any, assessmentResponses: any) {
        const stage = userProfile.currentStage || assessmentResponses.stage || 'Unknown';
        const interests = userProfile.interests || assessmentResponses.interests || [];
        const goal = userProfile.careerGoal || assessmentResponses.goal || '';

        const recommendations: any[] = [];

        // Determine recommendations based on interests and goals
        if (interests.includes('technology') || interests.includes('engineering') || interests.includes('computers')) {
            recommendations.push({
                career: "Software Engineering / Computer Science",
                description: "Excellent fit based on your interest in technology. High demand career with great salaries, remote work opportunities, and constant innovation.",
                exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE"],
                colleges: ["IIT Bombay", "IIT Delhi", "BITS Pilani", "IIT Kanpur", "IIIT Hyderabad"],
                matchScore: 92
            });
        }

        if (interests.includes('medicine') || interests.includes('science') || interests.includes('biology')) {
            recommendations.push({
                career: "Medical Doctor (MBBS)",
                description: "Strong match with your interest in medicine and healthcare. Prestigious career with high social impact and job security.",
                exams: ["NEET UG", "AIIMS"],
                colleges: ["AIIMS Delhi", "CMC Vellore", "JIPMER Puducherry", "MAMC Delhi", "KEM Mumbai"],
                matchScore: 90
            });
        }

        if (interests.includes('business') || interests.includes('management') || goal.toLowerCase().includes('entrepreneur')) {
            recommendations.push({
                career: "Business Management / MBA",
                description: "Perfect for aspiring entrepreneurs and leaders. Learn business fundamentals, leadership, and strategic thinking.",
                exams: ["CAT", "XAT", "GMAT", "NMAT"],
                colleges: ["IIM Ahmedabad", "IIM Bangalore", "IIM Calcutta", "FMS Delhi", "XLRI Jamshedpur"],
                matchScore: 88
            });
        }

        if (interests.includes('law') || interests.includes('legal')) {
            recommendations.push({
                career: "Law & Legal Services",
                description: "Great choice for those interested in justice, advocacy, and public service. Diverse career options from corporate law to litigation.",
                exams: ["CLAT", "AILET", "LSAT India"],
                colleges: ["NLSIU Bangalore", "NALSAR Hyderabad", "NLU Delhi", "GNLU Gandhinagar"],
                matchScore: 85
            });
        }

        if (goal.toLowerCase().includes('government') || goal.toLowerCase().includes('civil') || interests.includes('administration')) {
            recommendations.push({
                career: "Civil Services (IAS/IPS/IFS)",
                description: "Prestigious government career with high social impact, job security, and authority to make policy decisions.",
                exams: ["UPSC CSE", "State PCS"],
                colleges: ["Any Graduate Degree + UPSC Coaching"],
                matchScore: 87
            });
        }

        if (interests.includes('data') || interests.includes('analytics') || interests.includes('AI')) {
            recommendations.push({
                career: "Data Science & Analytics",
                description: "Emerging field combining statistics, programming, and business analytics. High demand with excellent salary prospects.",
                exams: ["JEE Main", "GATE", "University Entrance Exams"],
                colleges: ["IIT Madras", "ISI Kolkata", "IIIT Bangalore", "IIT Delhi"],
                matchScore: 89
            });
        }

        // Default recommendations if interests don't match above
        if (recommendations.length === 0) {
            recommendations.push(
                {
                    career: "Engineering (General)",
                    description: "Versatile career option with multiple specializations and strong job prospects in various sectors.",
                    exams: ["JEE Main", "State Engineering Exams"],
                    colleges: ["NIT Trichy", "NIT Surathkal", "IIIT Hyderabad", "DTU Delhi"],
                    matchScore: 80
                },
                {
                    career: "Commerce & Chartered Accountancy",
                    description: "Excellent for analytical minds interested in finance, taxation, and business advisory services.",
                    exams: ["CA Foundation", "CS", "CMA"],
                    colleges: ["Any Commerce College + Professional Course"],
                    matchScore: 78
                },
                {
                    career: "Science Research & Academia",
                    description: "For those passionate about discovery and innovation in scientific fields.",
                    exams: ["GATE", "NET/JRF", "University Entrance"],
                    colleges: ["IISc Bangalore", "TIFR Mumbai", "IISERs"],
                    matchScore: 76
                }
            );
        }

        // Ensure we have exactly 3 recommendations
        const finalRecommendations = recommendations.slice(0, 3);

        // Add more if needed
        while (finalRecommendations.length < 3) {
            finalRecommendations.push({
                career: "Design & Creative Arts",
                description: "Perfect for creative minds interested in visual design, UX/UI, or product design.",
                exams: ["NID Entrance", "NIFT", "UCEED"],
                colleges: ["NID Ahmedabad", "NIFT Delhi", "IIT Bombay (IDC)"],
                matchScore: 75
            });
        }

        const interestList = interests.length > 0 ? interests.join(', ') : 'various fields';

        return {
            analysis: `Based on your profile (${stage} stage, interests in ${interestList}), here are personalized career recommendations. These suggestions are tailored to match your strengths and goals, considering the Indian education system and job market.`,
            recommendations: finalRecommendations
        };
    }
}
