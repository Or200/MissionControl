class Operative {

  static operativeUniqId = 1

  constructor(codeName, role, clearanceLevel, active) {
    this.id = `op-${Operative.operativeId}`
    this.codeName = codeName
    this.role = role
    this.clearanceLevel = clearanceLevel
    this.active = active
    Operative.operativeId++
  }
}

// const a1 = new Operative("yair", "intel", 3, true)
// console.log(a1);
// const a2 = new Operative("yair", "intel", 3, true)
// console.log(a2);

