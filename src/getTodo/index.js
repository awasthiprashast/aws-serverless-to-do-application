const AWS = require('aws-sdk');
const ddb = new AWS.DynamoDB.DocumentClient();
const TABLE = process.env.TABLE_NAME;

exports.handler = async (event) => {
  const id = event.pathParameters && event.pathParameters.id;
  if(!id) return { statusCode: 400, body: JSON.stringify({ message: 'id required' }) };
  try {
    const res = await ddb.get({ TableName: TABLE, Key: { id } }).promise();
    if (!res.Item) return { statusCode: 404, body: JSON.stringify({ message: 'Not found' }) };
    return { statusCode: 200, body: JSON.stringify(res.Item) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal error' }) };
  }
};
