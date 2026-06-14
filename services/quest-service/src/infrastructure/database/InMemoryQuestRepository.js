const IQuestRepository = require('../../domain/repositories/IQuestRepository');
const Quest = require('../../domain/entities/Quest');

class InMemoryQuestRepository extends IQuestRepository {
  constructor() {
    super();
    this.quests = new Map();
    this._seed();
  }

  _seed() {
    const defaultQuests = [
      { title: 'Slime Hunter', description: 'Defeat 10 slimes in the Starting Plains', type: 'KILL', difficulty: 1 },
      { title: 'Explore the Lost Ruins', description: 'Discover all rooms in the Lost Ruins dungeon', type: 'EXPLORE', difficulty: 3 },
      { title: 'Master Blacksmith', description: 'Craft a legendary sword at the forge', type: 'CRAFT', difficulty: 5 },
      { title: 'The Dragon\'s Secret', description: 'Uncover the ancient dragon\'s story', type: 'STORY', difficulty: 7 },
      { title: 'Goblin Ambush', description: 'Defeat 30 goblins before sundown', type: 'KILL', difficulty: 4 },
      { title: 'Potion Alchemist', description: 'Craft 5 superior potions', type: 'CRAFT', difficulty: 3 },
    ];
    defaultQuests.forEach(q => {
      const quest = new Quest(q);
      this.quests.set(quest.id, quest);
    });
  }

  async findById(id) { return this.quests.get(id) || null; }
  async findAll() { return Array.from(this.quests.values()); }
  async findActive() { return Array.from(this.quests.values()).filter(q => q.isActive); }
  async save(quest) { this.quests.set(quest.id, quest); return quest; }
}
module.exports = InMemoryQuestRepository;
