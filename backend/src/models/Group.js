class Group {
  constructor({
    _id,
    name,
    description,
    ownerId,
    members = [],
    createdAt = new Date(),
    updatedAt = new Date()
  }) {
    this._id = _id;
    this.name = name;
    this.description = description;
    this.ownerId = ownerId;
    this.members = members; 
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
module.exports = Group;