class Mission {
  static missionUniqId = 101;

  constructor(title, zone, priority, status, team, stages) {
    this.missionId = `ms-${Mission.missionId}`;
    this.title = title;
    this.zone = zone;
    this.priority = priority;
    this.status = status;
    this.team = team;
    this.stages = stages;
    this.createdAt = new Date().toISOString()
    Mission.missionId++;
  }
}
