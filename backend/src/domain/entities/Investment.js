export class Investment {
  constructor({ id, name, type, createdAt, entries = [] }) {
    this.id = id
    this.name = name
    this.type = type
    this.createdAt = createdAt
    this.entries = entries
  }
}
