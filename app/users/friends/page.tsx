const makePostRequest = async () => {
  try {
    const res = await fetch("/api/hello", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: "Varun" }), // data sent to the server is your name
    });

    // Wait for the response to be parsed as JSON
    const result = await res.json();
    console.log(result);  // Log the result

    return {result}; // Return the parsed result
  } catch (err) {
    console.error(err);  // Handle any errors
    return null; // Return null in case of error
  }
};
const FriendsPage = async () => {
    const data_name = await makePostRequest();

  return (
    <div></div>
    // <div>Heyy Yall! {data_name.message}</div>
  )
}

export default FriendsPage
