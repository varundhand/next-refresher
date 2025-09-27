// this is a layout file for the dynamic userId route under users
// this layout will be shared across all the userId pages
// for example if we have userId 1 and userId 2 then both the pages will share the same layout
const UserLayout = ({children}: {children: React.ReactNode}) => {
  return (
    <div>
      <h1 style={{color: "red"}}>This is a part of the User Layout</h1>
      {children}
    </div>
  )
}

export default UserLayout