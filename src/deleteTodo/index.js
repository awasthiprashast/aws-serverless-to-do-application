const AWS = require('aws-sdk');
const ddb = new AWS.DynamoDB.DocumentClient();
const TABLE = process.env.TABLE_NAME;

exports.handler = async (event) => {
  const id = event.pathParameters && event.pathParameters.id;
  if(!id) return { statusCode: 400, body: JSON.stringify({ message: 'id required' }) };
  try {
    await ddb.delete({ TableName: TABLE, Key: { id } }).promise();
    return { statusCode: 204, body: '' };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal error' }) };
  }
};
