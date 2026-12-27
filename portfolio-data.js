// Edit this file to update the portfolio. To add a new artifact, append an entry
// in artifacts and add its images or video to the repository root.
window.PORTFOLIO = {
  student: {
    fullName: "Vanderlianne Bernales",
    studentNumber: "2026190832",
    year: "YL 1",
    university: "Mapúa University Makati",
    email: "vgbernales@mymail.mapua.edu.ph",
    submitted: "Not yet provided",
    photo: "ID picture" // e.g. "professional-photo.jpg"
  },
  artifacts: [
    {
      id: "homeostasis",
      number: "1",
      label: "Lab Session 1",
      title: "Finding balance.",
      subtitle: "Homeostasis, feedback mechanisms & cellular physiology",
      theme: "light",
      topics: ["Homeostasis and feedback","Cell organelles","The internal environment"],
      description: "This activity demonstrates our group's understanding of homeostasis, feedback mechanisms, and cellular physiology through flowcharts and a short play creatively illustrating negative feedback. As one of the group representatives, I also drew and explained the functions of the Golgi apparatus and lysosome. These activities reflect creativity, teamwork, and active engagement in learning fundamental physiological concepts.",
      galleries: [
        {heading: "From concept to illustration", note: "Drawing it out helped us understand it.", images:[
          {id:"feedback-loop",file:"feedback-loop.jpg",caption:"Our group's flowchart illustrating the negative feedback loop."},
          {id:"negative-feedback",file:"negative-feedback.jpg",caption:"Our group's explanation of the negative feedback mechanism."},
          {id:"homeostasis",file:"homeostasis.jpg",caption:"A flowchart organizing the concept of homeostasis."},
          {id:"cell-organelles",file:"cell-organelles.jpg",caption:"Our cell illustration; I drew and explained the Golgi apparatus and lysosome."}
        ]},
        {heading: "Behind the scenes", note:"Collaborative learning in our lab session.", images:[
          {id:"team-photo-1",file:"team-photo-1.jpg",caption:"Our group during Lab Session 1."},
          {id:"team-photo-2",file:"team-photo-2.jpg",caption:"Another moment with the group."},
          {id:"team-planning",file:"team-planning.jpg",caption:"Working together and preparing our creative output."}
        ]}
      ],
      video: {title:"Negative feedback: the play", caption:"Our group used a short performance to demonstrate how negative feedback helps restore balance in the internal environment.", file:"negative-feedback-play.mp4",poster:"play-poster.jpg"}
    },
    {
      id:"respiratory",
      number:"2",
      label:"Respiratory Physiology",
      title:"Breathing life into concepts.",
      subtitle:"Clinical case analysis & respiratory physiology",
      theme:"dark",
      topics:["Chest radiograph positioning","Spirometry","Restrictive lung disease"],
      description:"This laboratory activity demonstrates the application of respiratory physiology through chest imaging and clinical case analysis. As a group representative, I presented the positioning of a chest radiograph and explained why a restrictive pattern reduces forced vital capacity (FVC) while preserving or increasing the FEV₁/FVC ratio. These experiences strengthened my clinical reasoning, communication, and collaborative learning skills.",
      galleries:[{heading:"Presenting our clinical reasoning",note:"Connecting physiology to clinical findings.",images:[
        {id:"radiograph",file:"radiograph.jpg",caption:"Presenting the position of the chest radiograph in our case."},
        {id:"case-presentation-1",file:"case-presentation-1.jpg",caption:"Explaining why the spirometry findings indicate a restrictive pattern."},
        {id:"case-presentation-2",file:"case-presentation-2.jpg",caption:"Sharing our group's reasoning with classmates during the case discussion."}
      ]}]
    }
  ],
  ched:[
    {label:"PO 1",title:"Demonstrate clinical competence",description:"The respiratory case discussion helped me connect basic physiological processes to chest imaging and spirometry, laying a foundation for clinical reasoning."},
    {label:"PO 5",title:"Collaborate within interprofessional teams",description:"Group discussions, flowcharts, and our play helped me practice collaboration, listening to others, and explaining concepts clearly as a foundation for future teamwork."},
    {label:"PO 7",title:"Engage in continuing personal and professional development",description:"Presenting and explaining concepts made me more aware of what I understand and what I need to improve, encouraging me to take responsibility for continual learning."}
  ],
  discover:[
    {label:"I",title:"Innovation",description:"Using creative diagrams and a short play made complex mechanisms more meaningful and engaging."},
    {label:"O",title:"Ownership",description:"Taking responsibility as a group representative and actively working through difficult concepts strengthened my involvement in my own learning."},
    {label:"S",title:"Sustainability",description:"These experiences encourage me to develop lasting learning habits and to use knowledge and healthcare resources responsibly in my future practice."}
  ],
  reflection:[
    "Throughout my learning experiences in Human Physiology, I have come to appreciate the importance of understanding physiological mechanisms rather than simply memorizing concepts. Through flowcharts, illustrations, group discussions, our negative feedback play, and clinical case analyses, I was able to visualize complex processes and connect theoretical knowledge with clinical applications. Our previous activities in cardiovascular physiology, including the cardiac cycle and electrocardiography, further helped me appreciate the relationship between different physiological processes.",
    "These experiences also strengthened my confidence in presenting concepts, collaborating with my peers, and taking responsibility for my own learning. Despite the challenges I encounter in understanding and retaining complex information, I recognize the importance of continuously improving my learning strategies and remaining open to creative ways of learning.",
    "As a future physician, I hope to carry forward these values by embracing innovative learning methods, practicing lifelong learning, and using healthcare knowledge and resources responsibly to contribute to effective and sustainable patient care."
  ]
};
