const fs = require('fs');
const { parse } = require('csv-parse');

const parseCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];

    fs.createReadStream(filePath)
      .pipe(parse({
        columns: true,
        skip_empty_lines: true,
        trim: true
      }))
      .on('data', (row) => {
        results.push({
          first_name: row.first_name || row['First Name'] || row['firstname'] || '',
          last_name:  row.last_name  || row['Last Name']  || row['lastname']  || '',
          email:      row.email      || row['Email']       || row['EMAIL']     || ''
        });
      })
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
};

module.exports = { parseCSV };