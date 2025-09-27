// export const dynamic = "force-dynamic";

const Users = async () => {

    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        // cache: "no-store" // to disable caching and fetch data on every request
    });
    const data = await res.json();

    console.log("Users rendered: ", data);
    return (
        <div>
            <h1>Users</h1>
            {data.map((user: { id: number; name: string , email: string }) => (
                <div className="userContainer" key={user.id}>
                    <div>{user.name}</div>
                    <div>{user.email}</div>
                </div>
            ))}
        </div>
    );
}


export default Users