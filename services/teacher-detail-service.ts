import { TeacherDetail } from "@/types/teacher/TeacherDetail";
import { fetchJson } from "@/lib/fetchJson";
import { mapApiToTeacherDetail } from "@/lib/mappers/TeacherDetailMapper";
import { getAssetPath } from "@/lib/assets";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/*const MOCK_API_RESPONSE = {
  id: 1,
  name: "Ahmet Yılmaz",
  slug: "ahmet-ylmaz",
  thumbnail: getAssetPath("img", "teacher-3.jpg"),
  specialization: "Backend Development & Cloud Architecture",
  experience: 8,

  position: "Senior Backend Engineer",
  phone_number: "+90 555 000 0000",
  bio_hardskill:
    "Python, Django, REST API, PostgreSQL, Docker, AWS konularında 8 yıllık deneyim.",
  bio_softskill:
    "Takım yönetimi, mentorluk ve proje planlama konularında güçlü iletişim becerileri.",
  facebook: null,
  instagram: null,
  linkedin: "https://linkedin.com/in/ahmetyilmaz",
  twitter: null,
  skills: [
    {
      skill: "Python",
      percentage: 95,
    },
    {
      skill: "Django",
      percentage: 90,
    },
    {
      skill: "PostgreSQL",
      percentage: 85,
    },
    {
      skill: "Docker",
      percentage: 80,
    },
    {
      skill: "AWS",
      percentage: 75,
    },
    {
      skill: "REST API",
      percentage: 92,
    },
  ],
};
*/
/**
 * Fetches teacher detail by slug.
 * Currently uses mock data with an adapter for future API compatibility.
 *
 * @param slug The teacher's unique slug
 * @returns Promise<TeacherDetail>
 */
export async function getTeacherDetail(slug: string): Promise<TeacherDetail> {
  try {
    const data = await fetchJson<any>(
      `${API_BASE_URL}/api/v1/instructors/${slug}/`,
    );
    return mapApiToTeacherDetail(data);
  } catch (error) {
    console.error("[getTeacherDetail]", error);
    throw error;
  }
}
