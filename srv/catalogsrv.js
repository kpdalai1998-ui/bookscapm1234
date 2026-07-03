
// READ : SELECT 
// CREATE : INSERT
// UPDATE : UPDATE
// DELETE : DELETE
    /*
    // READ
    srv.on('READ','BooksSet', async (req, resp)=>{
        results = [];
        
        results = await db.run([
            SELECT.from(Books)//.where({ID: req.data.ID})
        ])
        return results;
    });
*/
const cds = require('@sap/cds');
const { Books } = cds.entities;

module.exports = srv => {
  const db = cds.db;

  // CREATE
  srv.before('CREATE', 'BooksSet', req => {
    if (req.data.price < 0) 
      req.error(400, 'Price cannot be negative');
    
  });

  srv.on('CREATE', 'BooksSet', async req => {
    try {
      const result = await db.run(
        INSERT.into(Books).entries(req.data)
      );
      if (result) return req.data;
      req.error(400, 'Failed to Create');
    } catch (err) {
      req.error(500, 'Server down, Try again: ' + err.toString());
    }
  });

  // UPDATE
  srv.on('UPDATE', 'BooksSet', async req => {
    try {
      const result = await db.run(
        UPDATE(Books).set(req.data).where({ ID: req.data.ID })
      );
      if (result) return req.data;
      req.error(400, 'Failed to Update');
    } catch (err) {
      req.error(500, 'Server down, Try again: ' + err.toString());
    }
  });

  srv.after('UPDATE', 'BooksSet', (data, req) => {
    console.log(`Books Update: ${data.ID}`);
  });

  // DELETE
  srv.on('DELETE', 'BooksSet', async req => {
    try {
      const result = await db.run(
        DELETE.from(Books).where({ ID: req.data.ID })
      );
      if (result) return { message: 'Deleted successfully' };
      req.error(404, 'Book not found');
    } catch (err) {
      req.error(500, 'Server down, Try again: ' + err.toString());
    }
  });
};
