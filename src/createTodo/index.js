const AWS = require('aws-sdk');
// remove require('uuid') at top-level; we'll import it dynamically inside the handler
const ddb = new AWS.DynamoDB.DocumentClient();
const TABLE = process.env.TABLE_NAME;

exports.handler = async (event) => {
  try {
    // dynamic import to support ESM-only uuid versions
    const { v4: uuidv4 } = await import('uuid');

    const body = (() => {
      try { return JSON.parse(event.body || '{}'); }
      catch(e) { return null; }
    })();

    if (!body || !body.text) {
      return { statusCode: 400, body: JSON.stringify({ message: 'text is required' }) };
    }

    const item = { id: uuidv4(), text: body.text, createdAt: new Date().toISOString() };
    await ddb.put({ TableName: TABLE, Item: item }).promise();
    return { statusCode: 201, body: JSON.stringify(item) };
  } catch (err) {
    console.error('handler error', err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal error', error: String(err) }) };
  }
};
