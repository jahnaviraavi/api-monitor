const { createClient } = require("@supabase/supabase-js");

exports.handler = async (event) => {
  try {
    const { apiName, url, method, body, threshold } = JSON.parse(event.body);

    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const start = Date.now();

    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: method === "POST" ? JSON.stringify(body) : undefined,
    });

    const end = Date.now();
    const time = end - start;

    const text = await response.text();
    const isSlow = time > threshold;

    await supabase.from("api_tests").insert([
      {
        api_name: apiName,
        url,
        method,
        request_body: JSON.stringify(body),
        response_status: response.status,
        response_time_ms: time,
        response_preview: text.substring(0, 200),
        is_slow: isSlow,
        threshold_ms: threshold,
      },
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({
        status: response.status,
        responseTime: time,
        responseData: text.substring(0, 200),
        isSlow,
      }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};