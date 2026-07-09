const AWS = require('aws-sdk');
const ddb = new AWS.DynamoDB.DocumentClient();
const TABLE = process.env.TABLE_NAME;

exports.handler = async () => {
  try {
    const res = await ddb.scan({ TableName: TABLE }).promise();
    return { statusCode: 200, body: JSON.stringify(res.Items) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal error' }) };
  }
};
