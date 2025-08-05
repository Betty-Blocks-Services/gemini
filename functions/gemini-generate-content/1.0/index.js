const geminiGenerateContent = async ({
  geminiModel,
  apiKey,
  systemInstructions,
  context,
  generationConfig,
}) => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${apiKey}`;

  const body = {
    system_instruction: {
      parts: { text: systemInstructions },
    },
    contents: [{ parts: [{ text: context }] }],
    generationConfig: generationConfig.reduce((config, { key, value }) => {
      return { [key]: value };
    }, {}),
  };

  const request = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  };

  const response = await fetch(url, request);

  const responseJson = response.json();

  return {
    as: responseJson,
  };
};

export default geminiGenerateContent;
