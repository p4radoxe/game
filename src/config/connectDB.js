const mysql = require('mysql2/promise');

const connection = mysql.createPool({
    host: '37.27.60.109',
    user: 'jixcfznf_new',
    password: '729288@Rishu$',
    database: 'jixcfznf_new',
});

export default connection;
