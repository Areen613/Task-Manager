
export class TaskDB {
  constructor() {
    /** @type {Array<{id:string,title:string,done:boolean,createdAt:string,updatedAt:string}>} */
    this.tasks = [];
  }
  all() {
    return this.tasks;
  }
  create(task) {
    this.tasks.push(task);
    return task;
  }
  find(id) {
    return this.tasks.find(t => t.id === id);
  }
  update(id, patch) {
    const t = this.find(id);
    if (!t) return null;
    Object.assign(t, patch, { updatedAt: new Date().toISOString() });
    return t;
  }
  remove(id) {
    const idx = this.tasks.findIndex(t => t.id === id);
    if (idx === -1) return false;
    this.tasks.splice(idx, 1);
    return true;
  }
}
