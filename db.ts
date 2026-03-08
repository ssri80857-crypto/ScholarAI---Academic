
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.resolve(process.cwd(), 'db.json');

interface User {
  id: string;
  email: string;
  passwordHash: string;
}

interface SavedItem {
  id: string;
  userId: string;
  title: string;
  subject: string;
  type: string;
  content: string;
  level: string;
  createdAt: number;
  isLocked: boolean;
}

interface DB {
  users: User[];
  items: SavedItem[];
}

async function readDB(): Promise<DB> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    const parsed = JSON.parse(data);
    return {
      users: parsed.users || [],
      items: parsed.items || []
    };
  } catch (e) {
    return { users: [], items: [] };
  }
}

async function writeDB(db: DB) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

export const db = {
  async getUsers() {
    return (await readDB()).users;
  },
  async addUser(user: User) {
    const data = await readDB();
    data.users.push(user);
    await writeDB(data);
  },
  async getItems(userId: string) {
    const data = await readDB();
    return data.items.filter(item => item.userId === userId);
  },
  async addItem(item: SavedItem) {
    const data = await readDB();
    data.items.push(item);
    await writeDB(data);
  },
  async deleteItem(id: string, userId: string) {
    const data = await readDB();
    data.items = data.items.filter(item => !(item.id === id && item.userId === userId));
    await writeDB(data);
  },
  async updateItem(id: string, userId: string, updates: Partial<SavedItem>) {
    const data = await readDB();
    data.items = data.items.map(item => {
      if (item.id === id && item.userId === userId) {
        return { ...item, ...updates };
      }
      return item;
    });
    await writeDB(data);
  }
};
