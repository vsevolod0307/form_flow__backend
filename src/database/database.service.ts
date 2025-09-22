import { Injectable } from '@nestjs/common';
import betterSQLite3 from 'better-sqlite3';

@Injectable()
export class DatabaseService {
    private db: betterSQLite3;

    constructor() {
        this.db = betterSQLite3('database.db');

        this.createTable();
    }

    createTable() {
        const sql = `
          CREATE TABLE IF NOT EXISTS fields (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            surname TEXT,
            last_name TEXT,
            login TEXT,
            dob TEXT,
            email TEXT,
            inn TEXT,
            phone TEXT
          )
        `;
        this.db.prepare(sql).run();
    }

    addFieldA(name: string, email: string, inn: string, phone: string) {
        const stmt = this.db.prepare('INSERT INTO fields (name, email, inn, phone) VALUES (?, ?, ?, ?)');
        return stmt.run(name, email, inn, phone);
    }

    addFieldB(name: string, surname: string, last_name: string, dob: string, login: string, email: string) {
        const stmt = this.db.prepare('INSERT INTO fields (name, surname, last_name, dob, login, email) VALUES (?, ?, ?, ?, ?, ?)');
        return stmt.run(name, surname, last_name, dob, login, email);
    }

    getFields() {
        const stmt = this.db.prepare('SELECT * FROM fields');
        return stmt.all();
    }
}
