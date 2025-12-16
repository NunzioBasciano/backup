export function manageError(e) {
  if (typeof e === "undefined") {
    console.log("manageError undefined", e);
    return false;
  }

  const fire = String.fromCodePoint(0x1f525);
  const tag = `${fire} API`;

  let data = {
    status: 500,
    error: true,
    statusText: e.message,
    data: e,
  };

  if (e.response) {
    data = {
      status: e.response.status,
      error: true,
      statusText: e.response.statusText,
      data: e,
    };

    if (typeof e.response.data.errorMessage != "undefined") {
      data.message = e.response.data.errorMessage;
      return data;
    }

    let message = [];
    for (const key in e.response.data) {
      if (typeof e.response.data[key] == "string") {
        message.push(e.response.data[key]);
      } else {
        for (let index = 0; index < e.response.data[key].length; index++) {
          message.push(e.response.data[key][index]);
        }
      }
    }

    data.message = message.join(", ");
  }

  return data;
}
