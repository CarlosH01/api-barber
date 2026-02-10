const pool = require("../database/connection");

const UserModel = {

    create: async (data) => {
        const { name, nick, email, password, role } = data;

        const [result] = await pool.query(
            `INSERT INTO users (name, nick, email, password, role)
             VALUES (?, ?, ?, ?, ?)`,
            [name, nick, email, password, role || 'role_cliente']
        );

        return result.insertId;
    },

    findByEmail: async (email) => {
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );
        return rows[0];
    },

    findByNick: async (nick) => {
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE nick = ?",
            [nick]
        );
        return rows[0];
    }

};

module.exports = UserModel;