import Image from 'next/image';
import SKILLS from 'constants/skills';

export default function Skills() {
  return (
    <div className="mt-16">
      <h4 className="text-[1.3rem] opacity-70 mt-12 mb-0">Specialties:</h4>
      <div className="flex">
        {SKILLS.specialties.map((skill) => (
          <div
            key={skill.name}
            className="text-center mt-2 mr-12 max-[960px]:mr-8 max-[600px]:mr-4 max-[400px]:mr-2 max-[400px]:mb-4"
          >
            <Image
              src={skill.imagePath}
              alt={skill.name}
              width={48}
              height={48}
              className="h-12 w-auto mx-auto"
            />
            <div className="mt-4">{skill.name}</div>
          </div>
        ))}
      </div>
      <h4 className="text-[1.3rem] opacity-70 mt-12 mb-0">Other Skills:</h4>
      <ul className="mt-[0.2rem] pl-0 list-none">
        {SKILLS.otherSkills.map((category) => (
          <li
            key={category.name}
            className="text-[1.1rem] mb-2 leading-[1.8rem]"
          >
            <span className="font-sans text-inherit opacity-70">
              {category.name}:
            </span>
            <span>
              &nbsp;
              {category.skills.map((techName, index) => (
                <span key={techName}>
                  {techName}
                  {index < category.skills.length - 2 && ', '}
                  {index === category.skills.length - 2 && ', and '}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
