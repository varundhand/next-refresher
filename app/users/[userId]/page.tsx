// dynamic routing in app directory
// to create a dynamic route we need to use square brackets in the file name
// for example if we want to create a dynamic route for user id then we need to create a file named folder called [userId] and inside that folder we need to create a file named page.tsx

const fetchUser = async (id : string) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

    if (!res.ok) {
        throw new Error("Failed to fetch user");
    }

    const user = await res.json();
    return user;
}


// this is a server component by default and we need to make api call here so we need to make it async
const UserPage = async ({params} : {params: Promise<{userId : string}>}) => {
    
    // the prop paramas is always a promise so we need to await it
    const {userId} = await params;
    const user = await fetchUser(userId);
    return (
        <div>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
        </div>
    )
}

export default UserPage