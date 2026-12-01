exports.handler = async (event) => {
  const shareId = event.queryStringParameters?.shareId || "default";

  // TODO: look up the saved reflections for this shareId here.
  // For now it just returns an empty list so you can test.

  const entries = [];

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ shareId, entries }),
  };
};
