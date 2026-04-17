export const mockTournamentDetails = {
  id: 1,
  title: "Tournament Name",
  cover: "/tournament-cover.svg",
  description: "Lorem ipsum dolor sit amet...",
  startDate: "24.08.2025",
  startTime: "15:00",
  endDate: "26.06.2026",
  endTime: "15:00",
  status: "finished",
  languages: [
    { key: "js", label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { key: "python", label: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { key: "cpp", label: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
    { key: "java", label: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { key: "php", label: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
  ],
  sprints: [],
  jury: [
    { id: 1, name: "UserName", avatar: "/avatar.svg", bio: "Lorem ipsum dolor sit amet." },
    { id: 2, name: "UserName", avatar: "/avatar.svg", bio: "Lorem ipsum..." },
    { id: 3, name: "UserName", avatar: "/avatar.svg", bio: "Lorem ipsum..." },
  ],
  teamsCount: 19,
  teamsMax: 30,
  sponsors: ["SponsorCompany", "Sponsor...", "SponsorCompany"],
};

export const mockLeaderboard = [
  {
    id: 1,
    name: "Team 1",
    description: "Команда повного стеку, що спеціалізується на мікросервісній архітектурі.",
    scores: { Frontend: 28, Backend: 35, QA: 22, "UX/UI": 15 },
  },
  {
    id: 2,
    name: "Team 2",
    description: "Орієнтована на якість команда з потужним фокусом на автоматизованому тестуванні.",
    scores: { Frontend: 20, Backend: 30, QA: 38, "UX/UI": 10 },
  },
  {
    id: 3,
    name: "Team 3",
    description: "Дизайн-орієнтована команда, що виробляє чудові інтерфейси.",
    scores: { Frontend: 30, Backend: 15, QA: 10, "UX/UI": 40 },
  },
  {
    id: 4,
    name: "Team 4",
    description: "Бекенд-спеціалісти з глибокою експертизою у базах даних.",
    scores: { Frontend: 10, Backend: 60, QA: 14, "UX/UI": 10 },
  },
  {
    id: 5,
    name: "Team 5",
    description: "Збалансована команда зі стабільними результатами.",
    scores: { Frontend: 22, Backend: 25, QA: 23, "UX/UI": 20 },
  },
  {
    id: 6,
    name: "Team 6",
    description: "Команда з досвідом у хмарних технологіях.",
    scores: { Frontend: 25, Backend: 28, QA: 20, "UX/UI": 25 },
  },
];

export const mockTeamUsers = [
  { id: 1, username: "Bogdan", bio: "Frontend dev" },
  { id: 2, username: "Alex", bio: "Backend dev" },
  { id: 3, username: "Marta", bio: "Designer" },
  { id: 4, username: "Ivan", bio: "Python dev" },
];

export const mockTournaments = [
  {
    id: 1,
    title: "Python Championship",
    description: "Турнір з програмування для Python розробників. Рішення задач різного рівня складності.",
    image: "/tournament-cover.svg",
    status: "finished",
    teamsCount: 25,
    teamsMax: 40,
    startDate: "24.08.2025",
    startTime: "15:00",
    endDate: "26.06.2026",
    endTime: "15:00",
    languages: [
      { key: "python", label: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    ],
    sprints: [],
    jury: [{ id: 1, name: "UserName", avatar: "/avatar.svg", bio: "Lorem ipsum dolor sit amet." }],
    sponsors: ["SponsorCompany"],
  },
  {
    id: 2,
    title: "Frontend Masters",
    description: "Змагання з frontend розробки. React, Vue, Angular та сучасні технології.",
    image: "/tournament-cover.svg",
    status: "running",
    teamsCount: 18,
    teamsMax: 30,
    startDate: "17.04.2026",
    startTime: "10:00",
    endDate: "19.04.2026",
    endTime: "18:00",
    languages: [
      { key: "js", label: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { key: "react", label: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    ],
    sprints: [{ id: 1, title: "Sprint 1" }],
    jury: [{ id: 1, name: "UserName", avatar: "/avatar.svg", bio: "Frontend dev" }],
    sponsors: ["SponsorCompany"],
  },
  {
    id: 3,
    title: "Backend",
    description: "Змагання з beckend розробки. Django, FastApi та сучасні технології.",
    image: "/tournament-cover.svg",
    status: "registration",
    teamsCount: 5,
    teamsMax: 40,
    startDate: "20.04.2026",
    startTime: "09:00",
    endDate: "22.04.2026",
    endTime: "20:00",
    languages: [
      { key: "python", label: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { key: "django", label: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-original.svg" },
    ],
    sprints: [],
    jury: [],
    sponsors: ["SponsorCompany"],
  },
];

export const mockUsers = [
  { id: 1, username: "Bogdan", bio: "Frontend dev" },
  { id: 2, username: "Alex", bio: "Backend dev" },
  { id: 3, username: "Marta", bio: "Designer" },
  { id: 4, username: "Ivan", bio: "Python dev" },
];

export const mockProfile = {
  id: 1,
  name: "User Name",
  avatar: "/avatar.svg",
  cover: "/cover.svg",
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vulputate, ipsum et ultrices tincidunt, purus ipsum elementum dolor, sed",
  skills: ["Python", "Django", "JavaScript"],
  tournaments: {
    asAdmin:       [{ id: 1, title: "Python Championship" }],
    asJury:        [{ id: 2, title: "Frontend Masters" }],
    asParticipant: [{ id: 3, title: "Backend" }],
    myTeam:        [],
  },
};