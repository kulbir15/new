import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
         Join our intensive fitness bootcamps that combine strength, endurance, and motivation in a group environment. These programs are designed to challenge your body and help you achieve faster results.
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
            Focus on weight training, resistance workouts, and progressive overload techniques to build muscle and increase strength.
          </p>
        <div className="bootcamps">
          <div>
            <h4>Fat Burn & HIIT Bootcamp</h4>
            <p>
             High-intensity interval training designed to burn maximum calories, improve endurance, and accelerate fat loss.
            </p>
          </div>
          <div>
            <h4>Core & Functional Training</h4>
            <p>
              Improve balance, stability, and mobility with functional exercises that strengthen your core and enhance daily movement.
            </p>
          </div>
          <div>
            <h4>Endurance & Cardio Challenge</h4>
            <p>
              Boost your stamina with dynamic cardio sessions including treadmill runs, cycling drills, and full-body conditioning.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;