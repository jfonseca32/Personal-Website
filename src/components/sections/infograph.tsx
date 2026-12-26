import ExperienceCard from "../experienceCard";
import Button from "../button";

export default function Infograph() {
  return (
    <div className="z-10 flex min-h-[100dvh] flex-col pb-10 md:basis-1/2 md:pt-20">
      {/* About Me */}
      <section>
        <h1 className="top-0 z-50 rounded py-4 text-base font-bold uppercase tracking-widest text-slate-200">
          About Me
        </h1>
        <div className="mb-8">
          <AboutMe />
        </div>
      </section>

      {/* Experiences */}
      <section>
        <h1 className="top-0 z-50 mb-4 rounded py-4 text-base font-bold uppercase tracking-widest text-slate-200">
          Experiences
        </h1>
        <div className="mb-8">
          <Experience />
        </div>
      </section>

      {/* Resume button pinned to bottom */}
      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
        <Button
          text="Mechanical Engineering Resume"
          xlink="/JPF-ME-RESUME-DEC26.pdf"
        />
        <Button
          text="Computer Science Resume"
          xlink="/JPF-CS-RESUME-DEC26.pdf"
        />
      </div>
    </div>
  );
}

/* prettier-ignore */
function AboutMe() {
  return (
    <>
      <p>
        Hey, glad you’re here! My name is Joao Pedro and I am a Senior at&nbsp;
        <a
          className="font-medium text-slate-200 hover:text-yellow-500 focus-visible:text-yellow-700"
          rel="noopener noreferrer"
          target="_blank"
          href="https://www.gatech.edu/"
        >
          Georgia Tech&nbsp;
        </a>
        studying Mechanical Engineering and Computer Science. Broadly speaking,
        I am interested in product design, robotics, machine learning, and sustainable
        tech. I am currently seeking Engineering and/or Programming roles where I can apply my skills to solve complex, real-world problems.
      </p>
    </>
  );
}

function Experience() {
  return (
    <>
      <ExperienceCard
        title="Vehicle Dynamics Engineering Intern"
        company="Tesla, Inc."
        tags={[
          "Mechanical Engineering",
          "Vehicle Dynamics",
          "NVH",
          "Data Analysis",
          "Simulation",
          "Multi-Body Dynamics",
          "Python",
          "Modelica",
          "C/C++",
          "Test Procedures",
          "PID",
        ]}
        dates="Jan 2026 - Jun 2026"
        description="Developed the Data Analysis Toolbox (DAT) to analyze vehicle dynamics and simulation data."
        image="logos/tesla_logo.png"
        xlink="https://www.tesla.com"
      />
      <ExperienceCard
        title="Undergraduate Researcher"
        company="The Bhamla Lab"
        tags={[
          "Research",
          "Fluid Mechanics",
          "Simulations",
          "Artificial Intelligence",
          "Design and Manufacturing",
        ]}
        dates="May 2025 - Present"
        description="Researching squid-inspired soft nozzle for propellers to improve underwater vehicle efficiency (η > 80%) funded by DARPA."
        image="logos/bhamla_lab_logo.png"
        xlink="https://drive.google.com/file/d/1bPt0SQOMAN0USxPDNaUjPf6T768vCbhc/view?usp=sharing"
      />
      <ExperienceCard
        title="Equipment Engineering Intern (2 Rotations)"
        company="The Coca-Cola Company"
        tags={[
          "Mechanical Engineering",
          "Quality Assurance",
          "Prototyping",
          "Experiment Design",
          "Thermodynamics",
          "Global Impact",
        ]}
        dates="May 2023 - Aug 2023, Jan 2024 - May 2024"
        description="Improved and validated emerging vending and dispensing technologies, optimizing functionality and deployment methods."
        image="logos/coca_cola_logo.png"
        xlink="https://www.cokesolutions.com/equipment/"
      />
      <ExperienceCard
        title="Aerodynamics + Chassis Engineer"
        company="FSAE HyTech Racing"
        tags={[
          "CATIA/SolidWorks",
          "Ansys Simulation",
          "Wind Tunnels",
          "Aerodynamics Design",
          "Chassis Design",
          "FEA",
        ]}
        dates="Sep 2022 - May 2025"
        description="Design and validate aerodynamic and chassis components, contributing to performance and manufacturability of car."
        image="logos/hytech_logo.png"
        xlink="https://hytechracing.gatech.edu/"
      />
      <ExperienceCard
        title="Production Engineering Intern"
        company="Sorvetes Rochinha"
        tags={[
          "Industrial Engineering",
          "Process Mapping and Automation",
          "Quality Assurance",
          "People Management",
          "3D-Modeling",
        ]}
        dates="May 2022 - Aug 2022"
        description="Implemented production line optimization and quality control (ISO9000) for Brazil’s leading ice cream brand."
        image="logos/rochinha_logo.png"
        xlink="https://sorvetesrochinha.com.br/"
      />
    </>
  );
}
