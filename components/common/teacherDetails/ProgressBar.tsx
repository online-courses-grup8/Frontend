import { Skill } from "@/types/teacher/TeacherDetail";

/**
 * SkillBar Component
 * Renders a list of animated progress bars based on skill data.
 */
const ProgressBar = ({ skills = [] }: { skills: Skill[] }) => {
  if (!skills.length) return null;

  return (
    <div className="space-y-[38px] w-full max-w-[50%] sm:max-w-full">
      {skills.map((skill, index) => (
        <div key={index}>
          {/* Skill Name */}
          <h6 className="mb-[6px] font-medium">{skill.name}</h6>

          {/* Progress Bar Container */}
          <div className="bg-[#F3F7FB] w-full h-[10px] relative">
            {/* Animated Fill */}
            <div
              className="bg-edpurple duration-[400ms] h-full relative"
              style={{ width: `${skill.percentage}%` }}
            >
              {/* Tooltip Label */}
              <div
                className="absolute bg-edpurple text-white text-[12px] font-medium px-[8px] pt-[4px] pb-[10px] bottom-[calc(100%+6px)] right-0"
                style={{
                  clipPath:
                    "polygon( 100% 0%,0% 0%,0% 80%,80% 80%,100% 100%,100% 80%,100% 0% )",
                }}
              >
                {skill.percentage}%
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressBar;
